import React, { useEffect } from "react";
import { StyleSheet, View, ViewStyle } from "react-native";
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from "react-native-reanimated";
import { LinearGradient } from "expo-linear-gradient";

const RAINBOW_STOPS: [string, ...string[]] = [
  "#ff0000",
  "#ff8800",
  "#ffff00",
  "#00ff44",
  "#00aaff",
  "#8800ff",
  "#ff00cc",
  "#ff0000",
];

type RainbowBorderProps = {
  children: React.ReactNode;
  style?: ViewStyle | ViewStyle[];
  innerStyle?: ViewStyle | ViewStyle[];
  borderWidth?: number;
  borderRadius?: number;
  duration?: number;
};

/**
 * Wraps children with an animated rotating rainbow ring border.
 * The gradient spins continuously, the inner area clips to show only the border ring.
 */
export function RainbowGlowBorder({
  children,
  style,
  innerStyle,
  borderWidth = 4,
  borderRadius = 12,
  duration = 3000,
}: RainbowBorderProps) {
  const rotation = useSharedValue(0);

  useEffect(() => {
    rotation.value = withRepeat(
      withTiming(360, { duration, easing: Easing.linear }),
      -1,
      false
    );
  }, []);

  const rotateStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotation.value}deg` }],
  }));

  return (
    <View
      style={[{ borderRadius, overflow: "hidden" }, style]}
    >
      {/* Spinning rainbow gradient — oversized so rotation looks smooth */}
      <Animated.View
        style={[
          StyleSheet.absoluteFill,
          { top: -80, left: -80, right: -80, bottom: -80 },
          rotateStyle,
        ]}
      >
        <LinearGradient
          colors={RAINBOW_STOPS}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={StyleSheet.absoluteFill}
        />
      </Animated.View>

      {/* Inner panel — the border ring is what shows between this and the outer edge */}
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
};

/**
 * Full rainbow gradient BACKGROUND — the whole interior is the animated rainbow.
 * No border ring — just the spinning gradient fill.
 */
export function RainbowBody({
  children,
  style,
  borderRadius = 16,
  duration = 4000,
}: RainbowBodyProps) {
  const rotation = useSharedValue(0);

  useEffect(() => {
    rotation.value = withRepeat(
      withTiming(360, { duration, easing: Easing.linear }),
      -1,
      false
    );
  }, []);

  const rotateStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotation.value}deg` }],
  }));

  return (
    <View style={[{ borderRadius, overflow: "hidden" }, style]}>
      <Animated.View
        style={[
          StyleSheet.absoluteFill,
          { top: -120, left: -120, right: -120, bottom: -120 },
          rotateStyle,
        ]}
      >
        <LinearGradient
          colors={RAINBOW_STOPS}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={StyleSheet.absoluteFill}
        />
      </Animated.View>
      {children}
    </View>
  );
}
