import React, { useEffect, useRef } from "react";
import { Animated, Easing, StyleSheet, View, ViewStyle } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

const BASE_RAINBOW: string[] = [
  "#ff0000",
  "#ff6600",
  "#ffee00",
  "#00ff00",
  "#00ffff",
  "#0055ff",
  "#cc00ff",
  "#ff00aa",
];

function buildRainbowStops(cycles: number): [string, string, ...string[]] {
  const stops: string[] = [];
  for (let i = 0; i < cycles; i++) {
    stops.push(...BASE_RAINBOW);
  }
  stops.push(BASE_RAINBOW[0]);
  return stops as [string, string, ...string[]];
}

export function computeGradientSize(w: number, h: number): number {
  return Math.ceil(Math.sqrt(w * w + h * h) * 1.3);
}

type RainbowBorderProps = {
  children: React.ReactNode;
  style?: ViewStyle | ViewStyle[];
  innerStyle?: ViewStyle | ViewStyle[];
  borderWidth?: number;
  borderRadius?: number;
  duration?: number;
  gradientSize?: number;
  cycles?: number;
};

export function RainbowGlowBorder({
  children,
  style,
  innerStyle,
  borderWidth = 4,
  borderRadius = 12,
  duration = 3000,
  gradientSize = 1200,
  cycles = 1,
}: RainbowBorderProps) {
  const rotation = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const anim = Animated.loop(
      Animated.timing(rotation, {
        toValue: 1,
        duration,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    );
    anim.start();
    return () => anim.stop();
  }, [duration]);

  const rotate = rotation.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });

  const gs = gradientSize;
  const rainbowColors = buildRainbowStops(cycles);

  return (
    <View style={[{ borderRadius, overflow: "hidden" }, style]}>
      <Animated.View
        style={[
          {
            position: "absolute",
            width: gs,
            height: gs,
            left: "50%",
            top: "50%",
            marginLeft: -gs / 2,
            marginTop: -gs / 2,
          },
          { transform: [{ rotate }] },
        ]}
      >
        <LinearGradient
          colors={rainbowColors}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={StyleSheet.absoluteFill}
        />
      </Animated.View>

      <View
        style={[
          {
            margin: borderWidth,
            borderRadius: Math.max(0, borderRadius - borderWidth),
            overflow: "hidden",
            flex: 1,
          },
          innerStyle,
        ]}
      >
        {children}
      </View>
    </View>
  );
}

type RainbowBodyProps = {
  children: React.ReactNode;
  style?: ViewStyle | ViewStyle[];
  borderRadius?: number;
  duration?: number;
  gradientSize?: number;
  cycles?: number;
};

export function RainbowBody({
  children,
  style,
  borderRadius = 16,
  duration = 4000,
  gradientSize = 1200,
  cycles = 1,
}: RainbowBodyProps) {
  const rotation = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const anim = Animated.loop(
      Animated.timing(rotation, {
        toValue: 1,
        duration,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    );
    anim.start();
    return () => anim.stop();
  }, [duration]);

  const rotate = rotation.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });

  const gs = gradientSize;
  const rainbowColors = buildRainbowStops(cycles);

  return (
    <View style={[{ borderRadius, overflow: "hidden" }, style]}>
      <Animated.View
        style={[
          {
            position: "absolute",
            width: gs,
            height: gs,
            left: "50%",
            top: "50%",
            marginLeft: -gs / 2,
            marginTop: -gs / 2,
          },
          { transform: [{ rotate }] },
        ]}
      >
        <LinearGradient
          colors={rainbowColors}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={StyleSheet.absoluteFill}
        />
      </Animated.View>
      {children}
    </View>
  );
}
