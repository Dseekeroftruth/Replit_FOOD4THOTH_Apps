import React, { useEffect, useRef } from "react";
import {
  Animated,
  StyleSheet,
  Text,
  View,
  useColorScheme,
} from "react-native";
import Colors from "@/constants/colors";
import { LineValue } from "@/context/IChingContext";

interface HexagramDisplayProps {
  lines: LineValue[];
  changedLines?: LineValue[];
  size?: "sm" | "md" | "lg";
}

export function HexagramDisplay({
  lines,
  changedLines,
  size = "md",
}: HexagramDisplayProps) {
  const scheme = useColorScheme();
  const C = Colors[scheme ?? "dark"];
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    fadeAnim.setValue(0);
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, [lines]);

  const lineHeight = size === "sm" ? 6 : size === "lg" ? 14 : 10;
  const lineWidth = size === "sm" ? 60 : size === "lg" ? 140 : 100;
  const gapWidth = size === "sm" ? 10 : size === "lg" ? 22 : 16;
  const marginBottom = size === "sm" ? 4 : size === "lg" ? 10 : 6;

  const renderLine = (lineVal: LineValue, idx: number) => {
    const isChanging =
      changedLines && changedLines[idx] !== lineVal;
    const color = isChanging ? C.lineChanging : C.lineOpen;

    if (lineVal === "open") {
      return (
        <View key={idx} style={[styles.lineRow, { marginBottom }]}>
          <View
            style={[
              styles.lineSegment,
              { width: (lineWidth - gapWidth) / 2, height: lineHeight, backgroundColor: color },
            ]}
          />
          <View style={{ width: gapWidth }} />
          <View
            style={[
              styles.lineSegment,
              { width: (lineWidth - gapWidth) / 2, height: lineHeight, backgroundColor: color },
            ]}
          />
        </View>
      );
    }

    return (
      <View key={idx} style={[styles.lineRow, { marginBottom }]}>
        <View
          style={[
            styles.lineSegment,
            { width: lineWidth, height: lineHeight, backgroundColor: color },
          ]}
        />
      </View>
    );
  };

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
      {lines.map((line, idx) => renderLine(line, idx))}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    flexDirection: "column-reverse",
  },
  lineRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  lineSegment: {
    borderRadius: 2,
  },
});
