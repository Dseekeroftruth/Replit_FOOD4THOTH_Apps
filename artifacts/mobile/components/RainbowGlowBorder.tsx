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

/** Build a gradient color array with `cycles` full rainbow loops (seamlessly repeating). */
function buildRainbowStops(cycles: number): [string, ...string[]] {
  const stops: string[] = [];
  for (let i = 0; i < cycles; i++) {
    stops.push(...BASE_RAINBOW);
  }
  stops.push(BASE_RAINBOW[0]); // close the loop
  return stops as [string, ...string[]];
}

/**
 * Compute the minimum square gradient size needed to cover all corners of a
 * w×h element at any rotation angle, with a 30% safety margin.
 * The minimum is the element's diagonal × 1.3.
 *
 * WHY THIS MATTERS FOR COLOR RICHNESS:
 * A 1200px gradient on a 90px button means the border sees only 90/1200 = 7.5%
 * of the color spectrum → mostly one hue.
 * A 140px gradient on a 90px button means the border spans 90/140 = 64%
 * of the spectrum → rich, full-spectrum rainbow visible!
 */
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
  /** Override gradient square size. Defaults to 1200 (safe for any element). */
  gradientSize?: number;
  /**
   * How many full rainbow cycles the gradient contains.
   * More cycles = all spectrum colors visible simultaneously on small elements.
   * Default 1 for large elements (calculator body/border), 3+ for buttons.
   */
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
          rotateStyle,
        ]}
      >
        <LinearGradient
          colors={rainbowColors as [string, string, ...string[]]}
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
          rotateStyle,
        ]}
      >
        <LinearGradient
          colors={rainbowColors as [string, string, ...string[]]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={StyleSheet.absoluteFill}
        />
      </Animated.View>
      {children}
    </View>
  );
}
