import React from "react";
import { StyleSheet, View } from "react-native";
import Svg, { Circle, Defs, Line, LinearGradient, Polygon, Rect, Stop, Text as SvgText } from "react-native-svg";

import Colors from "@/constants/colors";
import { SUIT_COLORS, TarotCard } from "@/constants/tarotData";

interface CardPlaceholderProps {
  card: TarotCard;
  width: number;
  height: number;
  reversed?: boolean;
  showBack?: boolean;
}

export function CardPlaceholder({
  card,
  width,
  height,
  reversed = false,
  showBack = false,
}: CardPlaceholderProps) {
  const accentColor = SUIT_COLORS[card.suit];
  const cx = width / 2;
  const cy = height / 2;
  const r = Math.min(width, height) * 0.3;

  const star1 = Array.from({ length: 3 }, (_, i) => {
    const angle = (i * 2 * Math.PI) / 3 - Math.PI / 2;
    return `${cx + r * Math.cos(angle)},${cy + r * Math.sin(angle)}`;
  }).join(" ");

  const star2 = Array.from({ length: 3 }, (_, i) => {
    const angle = (i * 2 * Math.PI) / 3 + Math.PI / 6;
    return `${cx + r * Math.cos(angle)},${cy + r * Math.sin(angle)}`;
  }).join(" ");

  const petals = Array.from({ length: 6 }, (_, i) => {
    const angle = (i * Math.PI) / 3;
    const pr = r * 0.5;
    return { cx: cx + pr * Math.cos(angle), cy: cy + pr * Math.sin(angle) };
  });

  if (showBack) {
    return (
      <View style={[styles.cardContainer, { width, height }]}>
        <Svg width={width} height={height}>
          <Defs>
            <LinearGradient id="bg_grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <Stop offset="0%" stopColor="#120A2E" stopOpacity="1" />
              <Stop offset="100%" stopColor="#0A0814" stopOpacity="1" />
            </LinearGradient>
          </Defs>
          <Rect x={0} y={0} width={width} height={height} fill="url(#bg_grad)" rx={8} />
          <Rect x={4} y={4} width={width - 8} height={height - 8} stroke={Colors.gold} strokeWidth="0.8" fill="none" rx={6} />
          {petals.map((p, i) => (
            <Circle key={i} cx={p.cx} cy={p.cy} r={r * 0.5} stroke={Colors.gold} strokeWidth="0.6" fill="none" opacity={0.4} />
          ))}
          <Circle cx={cx} cy={cy} r={r * 0.5} stroke={Colors.gold} strokeWidth="0.6" fill="none" opacity={0.4} />
          <Circle cx={cx} cy={cy} r={r} stroke={Colors.gold} strokeWidth="0.8" fill="none" opacity={0.3} />
          <Polygon points={star1} stroke={Colors.gold} strokeWidth="0.8" fill="none" opacity={0.5} />
          <Polygon points={star2} stroke={Colors.gold} strokeWidth="0.8" fill="none" opacity={0.5} />
          <Circle cx={cx} cy={cy} r={4} fill={Colors.gold} opacity={0.7} />
        </Svg>
      </View>
    );
  }

  const displayName = card.name.length > 16
    ? card.name.split(" of ")[0]
    : card.name;

  return (
    <View
      style={[
        styles.cardContainer,
        { width, height },
        reversed && { transform: [{ rotate: "180deg" }] },
      ]}
    >
      <Svg width={width} height={height}>
        <Defs>
          <LinearGradient id={`card_bg_${card.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <Stop offset="0%" stopColor="#120A2E" stopOpacity="1" />
            <Stop offset="50%" stopColor="#1A0F3C" stopOpacity="1" />
            <Stop offset="100%" stopColor="#0A0814" stopOpacity="1" />
          </LinearGradient>
        </Defs>
        <Rect x={0} y={0} width={width} height={height} fill={`url(#card_bg_${card.id})`} rx={8} />
        <Rect x={3} y={3} width={width - 6} height={height - 6} stroke={accentColor} strokeWidth="0.8" fill="none" rx={6} opacity={0.6} />

        {/* Sacred geometry */}
        {petals.map((p, i) => (
          <Circle key={i} cx={p.cx} cy={p.cy} r={r * 0.5} stroke={accentColor} strokeWidth="0.5" fill="none" opacity={0.25} />
        ))}
        <Circle cx={cx} cy={cy} r={r * 0.5} stroke={accentColor} strokeWidth="0.5" fill="none" opacity={0.25} />
        <Circle cx={cx} cy={cy} r={r * 0.9} stroke={accentColor} strokeWidth="0.7" fill="none" opacity={0.2} />
        <Polygon points={star1} stroke={accentColor} strokeWidth="0.7" fill="none" opacity={0.35} />
        <Polygon points={star2} stroke={accentColor} strokeWidth="0.7" fill="none" opacity={0.35} />

        {/* Radial lines */}
        {Array.from({ length: 8 }, (_, i) => {
          const angle = (i * Math.PI * 2) / 8;
          return (
            <Line
              key={i}
              x1={cx + r * 0.5 * Math.cos(angle)}
              y1={cy + r * 0.5 * Math.sin(angle)}
              x2={cx + r * 0.9 * Math.cos(angle)}
              y2={cy + r * 0.9 * Math.sin(angle)}
              stroke={accentColor}
              strokeWidth="0.5"
              opacity={0.2}
            />
          );
        })}

        <Circle cx={cx} cy={cy} r={5} fill={accentColor} opacity={0.8} />

        {/* Number */}
        <SvgText
          x={cx}
          y={height * 0.15}
          textAnchor="middle"
          fill={accentColor}
          fontSize={width * 0.1}
          fontWeight="bold"
          opacity={0.7}
        >
          {card.number}
        </SvgText>

        {/* Card name at bottom */}
        <SvgText
          x={cx}
          y={height - height * 0.09}
          textAnchor="middle"
          fill={Colors.cream}
          fontSize={Math.min(width * 0.08, 11)}
          opacity={0.9}
        >
          {displayName}
        </SvgText>

        {/* Suit indicator */}
        <SvgText
          x={cx}
          y={height - height * 0.03}
          textAnchor="middle"
          fill={accentColor}
          fontSize={Math.min(width * 0.065, 9)}
          opacity={0.6}
        >
          {card.suit.toUpperCase()}
        </SvgText>
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  cardContainer: {
    borderRadius: 8,
    overflow: "hidden",
  },
});
