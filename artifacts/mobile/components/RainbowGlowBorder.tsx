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
  "#ff6600",
  "#ffee00",
  "#00ff00",
  "#00ffff",
  "#0055ff",
  "#cc00ff",
  "#ff00aa",
  "#ff0000",
];

/**
 * A square Animated.View centered on the parent, large enough so that
 * when rotating, no corner of the parent is ever uncovered.
 *
 * Required size: any square whose half-edge >= parent's half-diagonal.
 * We use a fixed 1200px square which covers any element on screen.
 */
const GRADIENT_SQ = 1200;

type RainbowBorderProps = {
  children: React.ReactNode;
  style?: ViewStyle | ViewStyle[];
  innerStyle?: ViewStyle | ViewStyle[];
  borderWidth?: number;
  borderRadius?: number;
  duration?: number;
};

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
    <View style={[{ borderRadius, overflow: "hidden" }, style]}>
      {/* Centered square gradient — large enough to cover all corners at any rotation */}
      <Animated.View
        style={[
          {
            position: "absolute",
            width: GRADIENT_SQ,
            height: GRADIENT_SQ,
            left: "50%",
            top: "50%",
            marginLeft: -GRADIENT_SQ / 2,
            marginTop: -GRADIENT_SQ / 2,
          },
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

      {/* Inner view — offset by borderWidth to reveal the gradient ring */}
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
 * Full rainbow gradient fill — the entire interior is the rotating rainbow.
 * Uses the same centered-square approach for seamless rotation.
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
          {
            position: "absolute",
            width: GRADIENT_SQ,
            height: GRADIENT_SQ,
            left: "50%",
            top: "50%",
            marginLeft: -GRADIENT_SQ / 2,
            marginTop: -GRADIENT_SQ / 2,
          },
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
