import React, { useEffect, useRef } from "react";
import {
  Animated,
  Pressable,
  StyleSheet,
  Text,
  View,
  useColorScheme,
} from "react-native";
import { useTypography } from "@/context/TypographyContext";

export function TypographyToggleButton() {
  const { isOracle, toggle } = useTypography();
  const scheme = useColorScheme();
  const isDark = scheme !== "light";

  const gold   = "#C9A84C";
  const bg     = isDark ? "#1a1610" : "#f5f0e8";
  const border = isDark ? "#3a2e1a" : "#d4c49a";
  const text   = isDark ? "#c9a84c" : "#8b6914";
  const muted  = isDark ? "#5a4e3a" : "#b0a080";

  const slideAnim = useRef(new Animated.Value(isOracle ? 1 : 0)).current;

  useEffect(() => {
    Animated.spring(slideAnim, {
      toValue: isOracle ? 1 : 0,
      friction: 7,
      tension: 80,
      useNativeDriver: true,
    }).start();
  }, [isOracle]);

  const indicatorX = slideAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [2, 130],
  });

  return (
    <View style={styles.wrapper}>
      <Text style={[styles.heading, { color: muted }]}>Typography Style</Text>
      <Pressable
        style={[styles.track, { backgroundColor: bg, borderColor: border }]}
        onPress={toggle}
        accessibilityRole="switch"
        accessibilityState={{ checked: isOracle }}
        accessibilityLabel="Toggle Oracle typography style"
      >
        <Animated.View
          style={[
            styles.indicator,
            {
              backgroundColor: gold + "22",
              borderColor: gold,
              transform: [{ translateX: indicatorX }],
            },
          ]}
        />
        <View style={styles.option}>
          <Text style={[styles.optionText, { color: isOracle ? muted : text }]}>
            Classic
          </Text>
        </View>
        <View style={styles.option}>
          <Text
            style={[
              styles.optionText,
              { color: isOracle ? text : muted },
              isOracle && styles.optionTextOracle,
            ]}
          >
            ◈ Oracle
          </Text>
        </View>
      </Pressable>
      <Text style={[styles.caption, { color: muted }]}>
        {isOracle
          ? "Cormorant · Cinzel · Inter"
          : "Your app's original style"}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    alignItems: "center",
    gap: 8,
    paddingVertical: 4,
  },
  heading: {
    fontSize: 10,
    letterSpacing: 2,
    textTransform: "uppercase",
  },
  track: {
    flexDirection: "row",
    borderRadius: 14,
    borderWidth: 1,
    padding: 2,
    width: 262,
    height: 44,
    overflow: "hidden",
    position: "relative",
  },
  indicator: {
    position: "absolute",
    top: 2,
    width: 128,
    height: 38,
    borderRadius: 11,
    borderWidth: 1,
  },
  option: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1,
  },
  optionText: {
    fontSize: 12,
    letterSpacing: 0.8,
  },
  optionTextOracle: {
    fontFamily: "Cinzel_400Regular",
    letterSpacing: 1.5,
  },
  caption: {
    fontSize: 10,
    letterSpacing: 1,
  },
});
