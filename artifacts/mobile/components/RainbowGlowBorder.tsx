import React, { useEffect } from "react";
import { View, ViewStyle } from "react-native";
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
  "#00ff99",
  "#006aff",
  "#ff0095",
  "#ff4545",
];

type Props = {
  children: React.ReactNode;
  style?: ViewStyle | ViewStyle[];
  innerStyle?: ViewStyle | ViewStyle[];
  borderWidth?: number;
  borderRadius?: number;
};

export function RainbowGlowBorder({
  children,
  style,
  innerStyle,
  borderWidth = 3,
  borderRadius = 12,
}: Props) {
  const rotation = useSharedValue(0);

  useEffect(() => {
    rotation.value = withRepeat(
      withTiming(360, { duration: 4000, easing: Easing.linear }),
      -1,
      false
    );
  }, []);

  const outerStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotation.value}deg` }],
  }));

  return (
    <View
      style={[
        {
          borderRadius,
          overflow: "hidden",
          padding: borderWidth,
        },
        style,
      ]}
    >
      <Animated.View
        style={[
          outerStyle,
          {
            position: "absolute",
            top: -50,
            left: -50,
            right: -50,
            bottom: -50,
          },
        ]}
      >
        <LinearGradient
          colors={RAINBOW_STOPS}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{ flex: 1 }}
        />
      </Animated.View>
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
    </View>
  );
}
