import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  Animated,
  Image,
  StyleSheet,
  useColorScheme,
} from "react-native";
import Colors from "@/constants/colors";

const BASE =
  "https://cdn.jsdelivr.net/gh/Dseekeroftruth/Food4Thoth@main/IchingPhoto/images/";

const FRAME_NAMES = [
  "Untitled.PNG",
  "Untitled2.PNG",
  "Untitled3.PNG",
  "Untitled4.PNG",
  "Untitled5.PNG",
  "Untitled6.PNG",
  "Untitled7.PNG",
  "Untitled8.PNG",
  "Untitled9.PNG",
  "Untitled10.PNG",
  "Untitled11.PNG",
  "Untitled12.PNG",
  "Untitled13.PNG",
  "Untitled14.PNG",
  "Untitled15.PNG",
  "Untitled16.PNG",
  "Untitled17.PNG",
  "Untitled18.PNG",
  "Untitled24.PNG",
];

const FRAMES = FRAME_NAMES.map((f) => ({ uri: BASE + f }));
const FRAME_COUNT = FRAMES.length;
const FRAME_DURATION = 320;
const MIN_LOADED_TO_START = 4;

interface AnimatedSpriteProps {
  visible: boolean;
  animKey: number;
  onComplete?: () => void;
}

export function AnimatedSprite({ visible, animKey, onComplete }: AnimatedSpriteProps) {
  const scheme = useColorScheme();
  const C = Colors[scheme ?? "dark"];

  const [frameIndex, setFrameIndex] = useState(0);
  const containerOpacity = useRef(new Animated.Value(0)).current;
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const isActiveRef = useRef(false);
  const animStartedRef = useRef(false);
  const loadedCountRef = useRef(0);
  const loadedFlagsRef = useRef<boolean[]>(new Array(FRAME_COUNT).fill(false));
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const stopInterval = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const beginPlayback = useCallback(() => {
    if (animStartedRef.current) return;
    animStartedRef.current = true;
    setFrameIndex(0);

    Animated.timing(containerOpacity, {
      toValue: 1,
      duration: 200,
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
            duration: 400,
            useNativeDriver: true,
          }).start(() => {
            onCompleteRef.current?.();
          });
        } else {
          setFrameIndex(frame);
        }
      }, FRAME_DURATION);
    });
  }, [stopInterval]);

  const handleFrameLoad = useCallback(
    (index: number) => {
      if (loadedFlagsRef.current[index]) return;
      loadedFlagsRef.current[index] = true;
      loadedCountRef.current += 1;
      if (isActiveRef.current && loadedCountRef.current >= MIN_LOADED_TO_START) {
        beginPlayback();
      }
    },
    [beginPlayback]
  );

  useEffect(() => {
    if (!visible) {
      isActiveRef.current = false;
      animStartedRef.current = false;
      stopInterval();
      Animated.timing(containerOpacity, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start();
      return;
    }

    isActiveRef.current = true;
    animStartedRef.current = false;
    setFrameIndex(0);

    if (loadedCountRef.current >= MIN_LOADED_TO_START) {
      beginPlayback();
    }

    return () => {
      isActiveRef.current = false;
      stopInterval();
    };
  }, [visible, animKey]);

  return (
    <Animated.View
      style={[
        styles.container,
        { opacity: containerOpacity, backgroundColor: C.background },
      ]}
      pointerEvents="none"
    >
      {FRAMES.map((src, i) => (
        <Image
          key={i}
          source={src}
          style={[styles.frame, { opacity: i === frameIndex ? 1 : 0 }]}
          resizeMode="contain"
          onLoad={() => handleFrameLoad(i)}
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
