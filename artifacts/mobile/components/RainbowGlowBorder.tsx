import React, { useEffect } from "react";
import { StyleSheet, View, ViewStyle } from "react-native";
import Animated, {
  Easing,
  interpolateColor,
  useAnimatedStyle,
  useDerivedValue,
  useSharedValue,
  withRepeat,
  withTiming,
} from "react-native-reanimated";

const RAINBOW = [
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
  innerStyle?: ViewStyle | ViewStyle[];
  borderWidth?: number;
  borderRadius?: number;
  animate?: boolean;
};

export function RainbowGlowBorder({
  children,
  style,
  innerStyle,
  borderWidth = 2,
  borderRadius = 12,
  animate = false,
}: Props) {
  const progress = useSharedValue(0);

  useEffect(() => {
    if (animate) {
      progress.value = withRepeat(
        withTiming(1, { duration: 4000, easing: Easing.linear }),
        -1,
        false
      );
    } else {
      progress.value = 0;
    }
  }, [animate]);

  const segments = RAINBOW.length - 1;

  const borderColor = useDerivedValue(() => {
    const scaled = progress.value * segments;
    const index = Math.floor(scaled) % segments;
    const local = scaled - Math.floor(scaled);

    return interpolateColor(
      local,
      [0, 1],
      [RAINBOW[index], RAINBOW[index + 1]]
    );
  });

  const animBorderStyle = useAnimatedStyle(() => ({
    borderColor: animate ? borderColor.value : "#333",
    boxShadow: animate
      ? `0px 0px 14px 2px ${borderColor.value}`
      : "none",
  }));

  return (
    <Animated.View
      style={[
        {
          borderWidth,
          borderRadius,
          overflow: "visible",
        },
        animBorderStyle,
        style,
      ]}
    >
      <View
        style={[
          {
            borderRadius: borderRadius - borderWidth,
            overflow: "hidden",
            flex: 1,
          },
          innerStyle,
        ]}
      >
        {children}
      </View>
    </Animated.View>
  );
}
