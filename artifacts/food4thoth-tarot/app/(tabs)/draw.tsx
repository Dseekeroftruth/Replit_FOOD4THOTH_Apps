import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import * as Haptics from "expo-haptics";
import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  Easing,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { CardImage } from "@/components/CardImage";
import { SacredGeometry } from "@/components/SacredGeometry";
import { useTarot } from "@/context/TarotContext";
import Colors from "@/constants/colors";
import { SUIT_COLORS, SUIT_LABELS } from "@/constants/tarotData";

const CARD_WIDTH = 240;
const CARD_HEIGHT = 384;

function AnimatedCard({ isRevealed, card, reversed }: { isRevealed: boolean; card: any; reversed: boolean }) {
  const flipAnim = useRef(new Animated.Value(0)).current;
  const [showFront, setShowFront] = useState(false);

  useEffect(() => {
    if (isRevealed) {
      Animated.sequence([
        Animated.delay(300),
        Animated.timing(flipAnim, {
          toValue: 1,
          duration: 800,
          easing: Easing.out(Easing.back(1.1)),
          useNativeDriver: true,
        }),
      ]).start(() => setShowFront(true));
    } else {
      flipAnim.setValue(0);
      setShowFront(false);
    }
  }, [isRevealed]);

  const frontRotate = flipAnim.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: ["0deg", "90deg", "0deg"],
  });

  const scale = flipAnim.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [1, 1.05, 1],
  });

  if (!card) return null;

  return (
    <Animated.View
      style={[
        styles.cardAnimWrapper,
        { transform: [{ rotateY: frontRotate }, { scale }] },
      ]}
    >
      {showFront ? (
        <CardImage
          card={card}
          width={CARD_WIDTH}
          height={CARD_HEIGHT}
          reversed={reversed}
        />
      ) : (
        <CardImage
          card={card}
          width={CARD_WIDTH}
          height={CARD_HEIGHT}
          showBack
        />
      )}
    </Animated.View>
  );
}

export default function DailyDrawScreen() {
  const insets = useSafeAreaInsets();
  const { dailyCard, dailyCardDate, drawDailyCard, dailyReversed, isFavorite, toggleFavorite } = useTarot();
  const [isRevealed, setIsRevealed] = useState(false);
  const [isDrawing, setIsDrawing] = useState(false);
  const glowAnim = useRef(new Animated.Value(0)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;

  const isToday = dailyCardDate === new Date().toDateString();

  useEffect(() => {
    if (isToday && dailyCard) setIsRevealed(true);
  }, []);

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.05,
          duration: 1800,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1800,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  useEffect(() => {
    if (isRevealed) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(glowAnim, {
            toValue: 1,
            duration: 2500,
            easing: Easing.inOut(Easing.sin),
            useNativeDriver: false,
          }),
          Animated.timing(glowAnim, {
            toValue: 0,
            duration: 2500,
            easing: Easing.inOut(Easing.sin),
            useNativeDriver: false,
          }),
        ])
      ).start();
    }
  }, [isRevealed]);

  const handleDraw = async () => {
    if (isDrawing) return;
    setIsDrawing(true);
    setIsRevealed(false);
    await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    await drawDailyCard();
    setTimeout(() => {
      setIsRevealed(true);
      setIsDrawing(false);
    }, 400);
  };

  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 34 + 84 : insets.bottom + 84;

  const accentColor = dailyCard ? SUIT_COLORS[dailyCard.suit] : Colors.gold;
  const glowOpacity = glowAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.1, 0.35],
  });

  return (
    <ScrollView
      style={[styles.container]}
      contentContainerStyle={{ paddingTop: topPad, paddingBottom: bottomPad }}
      showsVerticalScrollIndicator={false}
    >
      {/* Background geometry */}
      <View style={[styles.bgGeometry, { pointerEvents: "none" } as any]}>
        <SacredGeometry size={400} color={accentColor} opacity={0.06} />
      </View>

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Daily Draw</Text>
        <Text style={styles.headerSubtitle}>
          {new Date().toLocaleDateString("en-US", {
            weekday: "long",
            month: "long",
            day: "numeric",
          })}
        </Text>
      </View>

      {/* Card area */}
      <View style={styles.cardArea}>
        {!dailyCard ? (
          <View style={styles.emptyCard}>
            <Animated.View style={{ transform: [{ scale: pulseAnim }] }}>
              <SacredGeometry size={200} color={Colors.gold} opacity={0.2} />
            </Animated.View>
            <Text style={styles.emptyCardText}>Draw your card for today</Text>
          </View>
        ) : (
          <View style={styles.revealedCard}>
            {isRevealed && (
              <Animated.View
                style={[
                  styles.cardGlow,
                  {
                    shadowColor: accentColor,
                    opacity: glowOpacity,
                    backgroundColor: accentColor,
                  },
                ]}
              />
            )}
            <AnimatedCard
              isRevealed={isRevealed}
              card={dailyCard}
              reversed={dailyReversed}
            />
          </View>
        )}
      </View>

      {/* Draw button */}
      <Pressable
        onPress={handleDraw}
        disabled={isDrawing}
        style={({ pressed }) => [
          styles.drawButton,
          pressed && { opacity: 0.8, transform: [{ scale: 0.97 }] },
        ]}
      >
        <Ionicons name="sparkles" size={18} color={Colors.midnight} style={{ marginRight: 8 }} />
        <Text style={styles.drawButtonText}>
          {isToday && dailyCard ? "Draw Again" : "Draw Card"}
        </Text>
      </Pressable>

      {/* Card info */}
      {dailyCard && isRevealed && (
        <View style={styles.cardInfo}>
          <View style={styles.cardNameRow}>
            <View style={{ flex: 1 }}>
              <Text style={[styles.cardSuit, { color: accentColor }]}>
                {SUIT_LABELS[dailyCard.suit]}
              </Text>
              <Text style={styles.cardName}>{dailyCard.name}</Text>
              {dailyReversed && (
                <Text style={styles.reversedLabel}>Reversed</Text>
              )}
            </View>
            <Pressable
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                toggleFavorite(dailyCard.id);
              }}
              style={styles.favoriteButton}
            >
              <Ionicons
                name={isFavorite(dailyCard.id) ? "heart" : "heart-outline"}
                size={26}
                color={isFavorite(dailyCard.id) ? "#E63946" : Colors.text.dim}
              />
            </Pressable>
          </View>

          {/* Keywords */}
          <View style={styles.keywordsRow}>
            {dailyCard.keywords.slice(0, 4).map((kw) => (
              <View
                key={kw}
                style={[styles.keyword, { borderColor: accentColor + "55" }]}
              >
                <Text style={[styles.keywordText, { color: accentColor }]}>
                  {kw}
                </Text>
              </View>
            ))}
          </View>

          {/* Attributes */}
          {(dailyCard.element || dailyCard.planet || dailyCard.zodiac) && (
            <View style={styles.attrsRow}>
              {dailyCard.element && (
                <View style={styles.attrChip}>
                  <Text style={styles.attrLabel}>Element</Text>
                  <Text style={[styles.attrValue, { color: accentColor }]}>{dailyCard.element}</Text>
                </View>
              )}
              {dailyCard.planet && (
                <View style={styles.attrChip}>
                  <Text style={styles.attrLabel}>Planet</Text>
                  <Text style={[styles.attrValue, { color: accentColor }]}>{dailyCard.planet}</Text>
                </View>
              )}
              {dailyCard.zodiac && (
                <View style={styles.attrChip}>
                  <Text style={styles.attrLabel}>Zodiac</Text>
                  <Text style={[styles.attrValue, { color: accentColor }]}>{dailyCard.zodiac}</Text>
                </View>
              )}
            </View>
          )}

          {/* Short description */}
          <View style={[
            styles.shortDescBox,
            dailyReversed
              ? { borderColor: "#E6394660", backgroundColor: "#E6394610" }
              : { borderColor: accentColor + "35", backgroundColor: accentColor + "0D" },
          ]}>
            {dailyReversed && (
              <Text style={styles.reversedDescLabel}>↓ Reversed Reading</Text>
            )}
            <Text style={styles.shortDesc}>
              {dailyReversed ? dailyCard.reversedDescription : dailyCard.description}
            </Text>
          </View>

          {/* Read full description */}
          <Pressable
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              router.push({ pathname: "/card/[id]", params: { id: String(dailyCard.id) } });
            }}
            style={[styles.readMoreButton, { borderColor: accentColor + "60", backgroundColor: accentColor + "15" }]}
          >
            <Ionicons name="book-outline" size={16} color={accentColor} />
            <Text style={[styles.readMoreText, { color: accentColor }]}>
              Read Full Sacred Interpretation
            </Text>
            <Ionicons name="chevron-forward" size={14} color={accentColor} />
          </Pressable>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.midnight,
  },
  bgGeometry: {
    position: "absolute",
    top: 60,
    alignSelf: "center",
    zIndex: 0,
  },
  header: {
    alignItems: "center",
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  headerTitle: {
    fontFamily: "Cinzel_700Bold",
    fontSize: 24,
    color: Colors.gold,
    letterSpacing: 3,
  },
  headerSubtitle: {
    fontFamily: "Inter_400Regular",
    fontSize: 13,
    color: Colors.text.dim,
    marginTop: 4,
    letterSpacing: 0.5,
  },
  cardArea: {
    alignItems: "center",
    justifyContent: "center",
    minHeight: CARD_HEIGHT + 40,
    marginBottom: 24,
  },
  emptyCard: {
    alignItems: "center",
    gap: 20,
  },
  emptyCardText: {
    fontFamily: "Cinzel_400Regular",
    fontSize: 14,
    color: Colors.text.dim,
    letterSpacing: 1,
  },
  revealedCard: {
    alignItems: "center",
    justifyContent: "center",
  },
  cardGlow: {
    position: "absolute",
    width: CARD_WIDTH * 1.2,
    height: CARD_HEIGHT * 1.2,
    borderRadius: 20,
    shadowOpacity: 1,
    shadowRadius: 40,
    shadowOffset: { width: 0, height: 0 },
  },
  cardAnimWrapper: {
    shadowColor: Colors.gold,
    shadowOpacity: 0.3,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 4 },
    elevation: 10,
  },
  drawButton: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "center",
    backgroundColor: Colors.gold,
    paddingHorizontal: 32,
    paddingVertical: 14,
    borderRadius: 30,
    marginBottom: 28,
    shadowColor: Colors.gold,
    shadowOpacity: 0.4,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 4 },
  },
  drawButtonText: {
    fontFamily: "Cinzel_700Bold",
    fontSize: 15,
    color: Colors.midnight,
    letterSpacing: 1.5,
  },
  cardInfo: {
    marginHorizontal: 20,
    backgroundColor: Colors.cardBg + "cc",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border + "66",
    padding: 20,
    marginBottom: 20,
    gap: 14,
  },
  cardNameRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  cardSuit: {
    fontFamily: "Inter_500Medium",
    fontSize: 11,
    letterSpacing: 2,
    textTransform: "uppercase",
    marginBottom: 4,
  },
  cardName: {
    fontFamily: "Cinzel_700Bold",
    fontSize: 22,
    color: Colors.text.primary,
    letterSpacing: 0.5,
  },
  reversedLabel: {
    fontFamily: "Inter_400Regular",
    fontSize: 11,
    color: "#E63946",
    marginTop: 2,
    letterSpacing: 1,
  },
  favoriteButton: {
    padding: 4,
  },
  keywordsRow: {
    flexDirection: "row",
    gap: 8,
    flexWrap: "wrap",
  },
  keyword: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
  },
  keywordText: {
    fontFamily: "Inter_400Regular",
    fontSize: 11,
    letterSpacing: 0.5,
  },
  attrsRow: {
    flexDirection: "row",
    gap: 10,
    flexWrap: "wrap",
  },
  attrChip: {
    alignItems: "center",
    backgroundColor: "#1A0F3C80",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  attrLabel: {
    fontSize: 10,
    color: Colors.muted,
    letterSpacing: 1,
    textTransform: "uppercase",
  },
  attrValue: {
    fontSize: 13,
    fontWeight: "600",
    marginTop: 2,
  },
  shortDescBox: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    gap: 6,
  },
  reversedDescLabel: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 11,
    color: "#E63946",
    textAlign: "center",
    letterSpacing: 1.5,
    textTransform: "uppercase",
  },
  shortDesc: {
    fontSize: 14,
    color: Colors.cream,
    lineHeight: 22,
    fontStyle: "italic",
    textAlign: "center",
    opacity: 0.9,
  },
  readMoreButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    borderWidth: 1,
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  readMoreText: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 13,
    letterSpacing: 0.5,
    flex: 1,
    textAlign: "center",
  },
});
