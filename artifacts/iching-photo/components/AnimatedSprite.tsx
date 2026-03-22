import React, { useCallback, useEffect, useRef } from "react";
import {
  Animated,
  StyleSheet,
  useColorScheme,
} from "react-native";
import Colors from "@/constants/colors";
import { useIChing } from "@/context/IChingContext";

const FRAMES = [
  require("@/assets/images/yarrow/Untitled.PNG"),
  require("@/assets/images/yarrow/Untitled2.PNG"),
  require("@/assets/images/yarrow/Untitled3.PNG"),
  require("@/assets/images/yarrow/Untitled4.PNG"),
  require("@/assets/images/yarrow/Untitled5.PNG"),
  require("@/assets/images/yarrow/Untitled6.PNG"),
  require("@/assets/images/yarrow/Untitled7.PNG"),
  require("@/assets/images/yarrow/Untitled8.PNG"),
  require("@/assets/images/yarrow/Untitled9.PNG"),
  require("@/assets/images/yarrow/Untitled10.PNG"),
  require("@/assets/images/yarrow/Untitled11.PNG"),
  require("@/assets/images/yarrow/Untitled12.PNG"),
  require("@/assets/images/yarrow/Untitled13.PNG"),
  require("@/assets/images/yarrow/Untitled14.PNG"),
  require("@/assets/images/yarrow/Untitled15.PNG"),
  require("@/assets/images/yarrow/Untitled16.PNG"),
  require("@/assets/images/yarrow/Untitled17.PNG"),
  require("@/assets/images/yarrow/Untitled18.PNG"),
  require("@/assets/images/yarrow/Untitled24.PNG"),
];

const FRAME_COUNT = FRAMES.length;
const FRAME_DURATION = 160;
const CROSSFADE_MS = 50;

interface AnimatedSpriteProps {
  visible: boolean;
  animKey: number;
  onComplete?: () => void;
}

export function AnimatedSprite({ visible, animKey, onComplete }: AnimatedSpriteProps) {
  const scheme = useColorScheme();
  const C = Colors[scheme ?? "dark"];
  const { animationMode } = useIChing();
  const animationsEnabled = animationMode === "yarrow";

  const containerOpacity = useRef(new Animated.Value(0)).current;
  const frameOpacities = useRef(
    FRAMES.map((_, i) => new Animated.Value(i === 0 ? 1 : 0))
  ).current;

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const isActiveRef = useRef(false);
  const animStartedRef = useRef(false);
  const currentFrameRef = useRef(0);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const stopInterval = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const resetFrameOpacities = useCallback(() => {
    frameOpacities.forEach((op, i) => op.setValue(i === 0 ? 1 : 0));
    currentFrameRef.current = 0;
  }, [frameOpacities]);

  const crossFadeTo = useCallback(
    (nextFrame: number) => {
      const prevFrame = currentFrameRef.current;
      currentFrameRef.current = nextFrame;
      Animated.parallel([
        Animated.timing(frameOpacities[prevFrame], {
          toValue: 0,
          duration: CROSSFADE_MS,
          useNativeDriver: true,
        }),
        Animated.timing(frameOpacities[nextFrame], {
          toValue: 1,
          duration: CROSSFADE_MS,
          useNativeDriver: true,
        }),
      ]).start();
    },
    [frameOpacities]
  );

  const beginPlayback = useCallback(() => {
    if (animStartedRef.current) return;
    animStartedRef.current = true;
    resetFrameOpacities();

    Animated.timing(containerOpacity, {
      toValue: 1,
      duration: 150,
      useNativeDriver: true,
    }).start(() => {
      if (!isActiveRef.current) return;
      let frame = 0;
      intervalRef.current = setInterval(() => {
        frame++;
        if (frame >= FRAME_COUNT) {
          stopInterval();
          Animated.timing(containerOpacity, {
            toValue: 0,
            duration: 280,
            useNativeDriver: true,
          }).start(() => {
            if (isActiveRef.current) onCompleteRef.current?.();
          });
        } else {
          crossFadeTo(frame);
        }
      }, FRAME_DURATION);
    });
  }, [containerOpacity, crossFadeTo, resetFrameOpacities, stopInterval]);

  useEffect(() => {
    if (!visible) {
      isActiveRef.current = false;
      animStartedRef.current = false;
      stopInterval();
      containerOpacity.setValue(0);
      resetFrameOpacities();
      return;
    }

    if (!animationsEnabled) {
      onCompleteRef.current?.();
      return;
    }

    isActiveRef.current = true;
    animStartedRef.current = false;
    resetFrameOpacities();
    containerOpacity.setValue(0);
    beginPlayback();

    return () => {
      isActiveRef.current = false;
      stopInterval();
    };
  }, [visible, animKey, animationsEnabled]);

  if (!animationsEnabled) return null;

  return (
    <Animated.View
      style={[
        styles.container,
        { opacity: containerOpacity, backgroundColor: C.background },
      ]}
      pointerEvents="none"
    >
      {FRAMES.map((src, i) => (
        <Animated.Image
          key={i}
          source={src}
          style={[styles.frame, { opacity: frameOpacities[i] }]}
          resizeMode="contain"
          fadeDuration={0}
        />
      ))}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 100,
    alignItems: "center",
    justifyContent: "center",
  },
  frame: {
    ...StyleSheet.absoluteFillObject,
    width: "100%",
    height: "100%",
  },
});
