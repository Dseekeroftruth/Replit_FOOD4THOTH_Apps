import React, { useEffect, useRef } from "react";
import { Animated, Easing, StyleSheet, View } from "react-native";
import Svg, {
  Circle,
  Defs,
  Line,
  LinearGradient,
  Polygon,
  Stop,
} from "react-native-svg";

interface SacredGeometryProps {
  size?: number;
  color?: string;
  animated?: boolean;
  opacity?: number;
}

export function SacredGeometry({
  size = 200,
  color = "#D4AF37",
  animated: isAnimated = true,
  opacity = 0.15,
}: SacredGeometryProps) {
  const rotation = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!isAnimated) return;
    Animated.loop(
      Animated.timing(rotation, {
        toValue: 1,
        duration: 30000,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    ).start();
  }, [isAnimated, rotation]);

  const spin = rotation.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });

  const r = size / 2;
  const cx = r;
  const cy = r;
  const petal = r * 0.5;

  // Flower of Life circles (6 petals around center)
  const petals = Array.from({ length: 6 }, (_, i) => {
    const angle = (i * Math.PI) / 3;
    return {
      cx: cx + petal * Math.cos(angle),
      cy: cy + petal * Math.sin(angle),
    };
  });

  // Star of David points
  const star1 = Array.from({ length: 3 }, (_, i) => {
    const angle = (i * 2 * Math.PI) / 3 - Math.PI / 2;
    return `${cx + r * 0.55 * Math.cos(angle)},${cy + r * 0.55 * Math.sin(angle)}`;
  }).join(" ");

  const star2 = Array.from({ length: 3 }, (_, i) => {
    const angle = (i * 2 * Math.PI) / 3 + Math.PI / 6;
    return `${cx + r * 0.55 * Math.cos(angle)},${cy + r * 0.55 * Math.sin(angle)}`;
  }).join(" ");

  return (
    <Animated.View
      style={[
        styles.container,
        {
          width: size,
          height: size,
          opacity,
          transform: isAnimated ? [{ rotate: spin }] : [],
        },
      ]}
    >
      <Svg width={size} height={size}>
        <Defs>
          <LinearGradient id="sg_grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <Stop offset="0%" stopColor={color} stopOpacity="1" />
            <Stop offset="100%" stopColor={color} stopOpacity="0.3" />
          </LinearGradient>
        </Defs>

        {/* Outer circle */}
        <Circle
          cx={cx}
          cy={cy}
          r={r * 0.95}
          stroke={color}
          strokeWidth="0.8"
          fill="none"
        />

        {/* Inner circle */}
        <Circle
          cx={cx}
          cy={cy}
          r={r * 0.5}
          stroke={color}
          strokeWidth="0.6"
          fill="none"
        />

        {/* Flower of Life petals */}
        {petals.map((p, i) => (
          <Circle
            key={i}
            cx={p.cx}
            cy={p.cy}
            r={petal}
            stroke={color}
            strokeWidth="0.6"
            fill="none"
          />
        ))}

        {/* Center circle */}
        <Circle
          cx={cx}
          cy={cy}
          r={petal}
          stroke={color}
          strokeWidth="0.6"
          fill="none"
        />

        {/* Star of David */}
        <Polygon
          points={star1}
          stroke={color}
          strokeWidth="0.8"
          fill="none"
        />
        <Polygon
          points={star2}
          stroke={color}
          strokeWidth="0.8"
          fill="none"
        />

        {/* Radial lines */}
        {Array.from({ length: 12 }, (_, i) => {
          const angle = (i * Math.PI * 2) / 12;
          return (
            <Line
              key={i}
              x1={cx + r * 0.5 * Math.cos(angle)}
              y1={cy + r * 0.5 * Math.sin(angle)}
              x2={cx + r * 0.95 * Math.cos(angle)}
              y2={cy + r * 0.95 * Math.sin(angle)}
              stroke={color}
              strokeWidth="0.5"
            />
          );
        })}

        {/* Center dot */}
        <Circle cx={cx} cy={cy} r={3} fill={color} />
      </Svg>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
  },
});
