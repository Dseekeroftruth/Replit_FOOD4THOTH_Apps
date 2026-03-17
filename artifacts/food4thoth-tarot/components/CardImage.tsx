import React, { useState } from "react";
import { Image, StyleSheet, View } from "react-native";
import Svg, { Circle, Defs, LinearGradient, Polygon, Rect, Stop } from "react-native-svg";

import Colors from "@/constants/colors";
import { SUIT_COLORS, TarotCard } from "@/constants/tarotData";

interface CardImageProps {
  card: TarotCard;
  width: number;
  height: number;
  reversed?: boolean;
  showBack?: boolean;
}

function CardBack({ width, height }: { width: number; height: number }) {
  const cx = width / 2;
  const cy = height / 2;
  const r = Math.min(width, height) * 0.3;
  const petals = Array.from({ length: 6 }, (_, i) => {
    const angle = (i * Math.PI) / 3;
    const pr = r * 0.5;
    return { cx: cx + pr * Math.cos(angle), cy: cy + pr * Math.sin(angle) };
  });
  const star1 = Array.from({ length: 3 }, (_, i) => {
    const angle = (i * 2 * Math.PI) / 3 - Math.PI / 2;
    return `${cx + r * Math.cos(angle)},${cy + r * Math.sin(angle)}`;
  }).join(" ");
  const star2 = Array.from({ length: 3 }, (_, i) => {
    const angle = (i * 2 * Math.PI) / 3 + Math.PI / 6;
    return `${cx + r * Math.cos(angle)},${cy + r * Math.sin(angle)}`;
  }).join(" ");

  return (
    <Svg width={width} height={height}>
      <Defs>
        <LinearGradient id="back_grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <Stop offset="0%" stopColor="#120A2E" stopOpacity="1" />
          <Stop offset="100%" stopColor="#0A0814" stopOpacity="1" />
        </LinearGradient>
      </Defs>
      <Rect x={0} y={0} width={width} height={height} fill="url(#back_grad)" rx={10} />
      <Rect x={4} y={4} width={width - 8} height={height - 8} stroke={Colors.gold} strokeWidth="0.8" fill="none" rx={8} />
      {petals.map((p, i) => (
        <Circle key={i} cx={p.cx} cy={p.cy} r={r * 0.5} stroke={Colors.gold} strokeWidth="0.6" fill="none" opacity={0.35} />
      ))}
      <Circle cx={cx} cy={cy} r={r * 0.5} stroke={Colors.gold} strokeWidth="0.6" fill="none" opacity={0.35} />
      <Circle cx={cx} cy={cy} r={r} stroke={Colors.gold} strokeWidth="0.8" fill="none" opacity={0.25} />
      <Polygon points={star1} stroke={Colors.gold} strokeWidth="0.8" fill="none" opacity={0.5} />
      <Polygon points={star2} stroke={Colors.gold} strokeWidth="0.8" fill="none" opacity={0.5} />
      <Circle cx={cx} cy={cy} r={4} fill={Colors.gold} opacity={0.7} />
    </Svg>
  );
}

function SvgFallback({ card, width, height }: { card: TarotCard; width: number; height: number }) {
  const accentColor = SUIT_COLORS[card.suit];
  const cx = width / 2;
  const cy = height / 2;
  const r = Math.min(width, height) * 0.3;
  const petals = Array.from({ length: 6 }, (_, i) => {
    const angle = (i * Math.PI) / 3;
    const pr = r * 0.5;
    return { cx: cx + pr * Math.cos(angle), cy: cy + pr * Math.sin(angle) };
  });
  const star1 = Array.from({ length: 3 }, (_, i) => {
    const angle = (i * 2 * Math.PI) / 3 - Math.PI / 2;
    return `${cx + r * Math.cos(angle)},${cy + r * Math.sin(angle)}`;
  }).join(" ");
  const star2 = Array.from({ length: 3 }, (_, i) => {
    const angle = (i * 2 * Math.PI) / 3 + Math.PI / 6;
    return `${cx + r * Math.cos(angle)},${cy + r * Math.sin(angle)}`;
  }).join(" ");

  return (
    <Svg width={width} height={height}>
      <Defs>
        <LinearGradient id={`fg_${card.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <Stop offset="0%" stopColor="#120A2E" stopOpacity="1" />
          <Stop offset="50%" stopColor="#1A0F3C" stopOpacity="1" />
          <Stop offset="100%" stopColor="#0A0814" stopOpacity="1" />
        </LinearGradient>
      </Defs>
      <Rect x={0} y={0} width={width} height={height} fill={`url(#fg_${card.id})`} rx={10} />
      <Rect x={3} y={3} width={width - 6} height={height - 6} stroke={accentColor} strokeWidth="0.8" fill="none" rx={8} opacity={0.6} />
      {petals.map((p, i) => (
        <Circle key={i} cx={p.cx} cy={p.cy} r={r * 0.5} stroke={accentColor} strokeWidth="0.5" fill="none" opacity={0.25} />
      ))}
      <Circle cx={cx} cy={cy} r={r * 0.5} stroke={accentColor} strokeWidth="0.5" fill="none" opacity={0.25} />
      <Circle cx={cx} cy={cy} r={r * 0.9} stroke={accentColor} strokeWidth="0.7" fill="none" opacity={0.2} />
      <Polygon points={star1} stroke={accentColor} strokeWidth="0.7" fill="none" opacity={0.35} />
      <Polygon points={star2} stroke={accentColor} strokeWidth="0.7" fill="none" opacity={0.35} />
      <Circle cx={cx} cy={cy} r={5} fill={accentColor} opacity={0.8} />
    </Svg>
  );
}

export function CardImage({ card, width, height, reversed = false, showBack = false }: CardImageProps) {
  const [imgError, setImgError] = useState(false);

  if (showBack) {
    return (
      <View style={[styles.container, { width, height }]}>
        <CardBack width={width} height={height} />
      </View>
    );
  }

  return (
    <View
      style={[
        styles.container,
        { width, height },
        reversed && { transform: [{ rotate: "180deg" }] },
      ]}
    >
      {!imgError ? (
        <Image
          source={{ uri: card.imageUrl }}
          style={styles.image}
          resizeMode="contain"
          onError={() => setImgError(true)}
        />
      ) : (
        <SvgFallback card={card} width={width} height={height} />
      )}
    </View>
  );
}

export { CardBack, SvgFallback };

const styles = StyleSheet.create({
  container: {
    borderRadius: 10,
    overflow: "visible",
    alignItems: "center",
    justifyContent: "center",
  },
  image: {
    width: "100%",
    height: "100%",
    borderRadius: 10,
  },
});
