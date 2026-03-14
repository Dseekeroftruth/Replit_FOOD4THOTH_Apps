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
  "#ff4545",
  "#ff9000",
  "#ffff00",
  "#00ff99",
  "#006aff",
  "#9b00ff",
  "#ff0095",
  "#ff4545",
];

type Props = {
  children: React.ReactNode;
  style?: ViewStyle | ViewStyle[];
  borderRadius?: number;
};

/**
 * Wraps children with a single rotating rainbow LinearGradient as the background.
 * Children should be positioned on top (with padding/margin) to reveal the gradient
 * as a seamless, connected border and button-gap fill.
 */
export function RainbowBody({ children, style, borderRadius = 16 }: Props) {
  const rotation = useSharedValue(0);

  useEffect(() => {
    rotation.value = withRepeat(
      withTiming(360, { duration: 4000, easing: Easing.linear }),
      -1,
      false
    );
  }, []);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotation.value}deg` }],
  }));

  return (
    <View
      style={[
        {
          borderRadius,
          overflow: "hidden",
        },
        style,
      ]}
    >
      {/* Rotating gradient — sized larger than the view so rotation looks smooth */}
      <Animated.View
        style={[
          StyleSheet.absoluteFill,
          {
            top: -100,
            left: -100,
            right: -100,
            bottom: -100,
          },
          animStyle,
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
