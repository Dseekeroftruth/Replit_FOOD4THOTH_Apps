import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  Animated,
  Image,
  StyleSheet,
  View,
  useColorScheme,
} from "react-native";
import Colors from "@/constants/colors";

const BASE =
  "https://cdn.jsdelivr.net/gh/Dseekeroftruth/Food4Thoth@main/IchingPhoto/images/";

const FRAMES = [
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
].map((f) => ({ uri: BASE + f }));

const FRAME_DURATION = 320;
const TOTAL_DURATION = FRAMES.length * FRAME_DURATION;

interface AnimatedSpriteProps {
  visible: boolean;
  animKey: number;
  onComplete?: () => void;
}

export function AnimatedSprite({
  visible,
  animKey,
  onComplete,
}: AnimatedSpriteProps) {
  const scheme = useColorScheme();
  const C = Colors[scheme ?? "dark"];
  const [frameIndex, setFrameIndex] = useState(0);
  const [preloaded, setPreloaded] = useState(false);
  const containerOpacity = useRef(new Animated.Value(0)).current;
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    let loaded = 0;
    FRAMES.forEach((src) => {
      Image.prefetch(src.uri)
        .then(() => {
          loaded++;
          if (loaded === FRAMES.length) setPreloaded(true);
        })
        .catch(() => {
          loaded++;
          if (loaded === FRAMES.length) setPreloaded(true);
        });
    });
  }, []);

  const stopAnimation = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    intervalRef.current = null;
    timeoutRef.current = null;
  }, []);

  useEffect(() => {
    if (!visible) {
      stopAnimation();
      Animated.timing(containerOpacity, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start();
      return;
    }

    setFrameIndex(0);

    Animated.timing(containerOpacity, {
      toValue: 1,
      duration: 200,
      useNativeDriver: true,
    }).start();

    let frame = 0;
    intervalRef.current = setInterval(() => {
      frame++;
      if (frame >= FRAMES.length) {
        stopAnimation();
        Animated.timing(containerOpacity, {
          toValue: 0,
          duration: 400,
          useNativeDriver: true,
        }).start(() => {
          onComplete?.();
        });
        return;
      }
      setFrameIndex(frame);
    }, FRAME_DURATION);

    return stopAnimation;
  }, [visible, animKey]);

  if (!visible && containerOpacity._value === 0) return null;

  return (
    <Animated.View
      style={[
        styles.container,
        { opacity: containerOpacity, backgroundColor: C.background },
      ]}
      pointerEvents="none"
    >
      <Image
        source={FRAMES[frameIndex]}
        style={styles.frame}
        resizeMode="contain"
      />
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
    width: "100%",
    height: "100%",
  },
});
