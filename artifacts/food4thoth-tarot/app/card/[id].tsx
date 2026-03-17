import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import * as Haptics from "expo-haptics";
import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Animated,
  Dimensions,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { CardImage } from "@/components/CardImage";
import { MarkdownText } from "@/components/MarkdownText";
import { SacredGeometry } from "@/components/SacredGeometry";
import Colors from "@/constants/colors";
import { CARD_BY_ID, SUIT_COLORS, SUIT_LABELS } from "@/constants/tarotData";
import { useTarot } from "@/context/TarotContext";

const { width: SCREEN_WIDTH } = Dimensions.get("window");
const CARD_WIDTH = Math.min(SCREEN_WIDTH * 0.78, 310);
const CARD_HEIGHT = CARD_WIDTH * 1.6;

export default function CardDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const { favorites, toggleFavorite } = useTarot();

  const cardId = parseInt(id ?? "1", 10);
  const card = CARD_BY_ID[cardId];

  const [description, setDescription] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const glowOpacity = useRef(new Animated.Value(0)).current;
  const fadeIn = useRef(new Animated.Value(0)).current;
  const slideUp = useRef(new Animated.Value(40)).current;

  const isFav = favorites.includes(cardId);
  const accentColor = card ? SUIT_COLORS[card.suit] : Colors.gold;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(glowOpacity, {
        toValue: 0.15,
        duration: 1200,
        useNativeDriver: true,
      }),
      Animated.timing(fadeIn, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.timing(slideUp, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  useEffect(() => {
    if (!card) return;
    setLoading(true);
    setError(false);
    fetch(card.descriptionUrl)
      .then((r) => r.text())
      .then((text) => {
        setDescription(text);
        setLoading(false);
      })
      .catch(() => {
        setError(true);
        setLoading(false);
      });
  }, [card?.descriptionUrl]);

  const handleFav = useCallback(() => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    toggleFavorite(cardId);
  }, [cardId, toggleFavorite]);

  const handleBack = useCallback(() => {
    router.back();
  }, []);

  if (!card) {
    return (
      <View style={styles.root}>
        <View style={styles.center}>
          <Text style={styles.errorText}>Card not found</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.root}>
      {/* Background glow */}
      <Animated.View
        style={[
          styles.bgGlow,
          { backgroundColor: accentColor, opacity: glowOpacity },
        ]}
      />

      {/* Background sacred geometry */}
      <View style={[styles.bgGeometry, { pointerEvents: "none" } as any]}>
        <SacredGeometry size={400} color={accentColor} opacity={0.06} animate />
      </View>

      {/* Header bar */}
      <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
        <Pressable
          onPress={handleBack}
          style={({ pressed }) => [styles.headerBtn, pressed && { opacity: 0.6 }]}
          hitSlop={12}
        >
          <Ionicons name="chevron-back" size={24} color={Colors.cream} />
          <Text style={styles.headerBtnText}>Back</Text>
        </Pressable>

        <Pressable
          onPress={handleFav}
          style={({ pressed }) => [styles.headerBtn, pressed && { opacity: 0.6 }]}
          hitSlop={12}
        >
          <Ionicons
            name={isFav ? "heart" : "heart-outline"}
            size={24}
            color={isFav ? "#FF6B9D" : Colors.cream}
          />
        </Pressable>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: insets.bottom + 32 }]}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View style={{ opacity: fadeIn, transform: [{ translateY: slideUp }] }}>
          {/* Card image */}
          <View style={styles.cardWrapper}>
            <View style={[styles.cardGlow, { shadowColor: accentColor }]}>
              <CardImage card={card} width={CARD_WIDTH} height={CARD_HEIGHT} />
            </View>
          </View>

          {/* Card title */}
          <View style={styles.titleBlock}>
            <Text style={[styles.cardNumber, { color: accentColor }]}>
              {card.number}
            </Text>
            <Text style={styles.cardName}>{card.name}</Text>
            <View style={[styles.suitBadge, { borderColor: accentColor }]}>
              <Text style={[styles.suitText, { color: accentColor }]}>
                {SUIT_LABELS[card.suit]}
              </Text>
            </View>

            {/* Attributes row */}
            <View style={styles.attrsRow}>
              {card.element && (
                <View style={styles.attrChip}>
                  <Text style={styles.attrLabel}>Element</Text>
                  <Text style={[styles.attrValue, { color: accentColor }]}>{card.element}</Text>
                </View>
              )}
              {card.planet && (
                <View style={styles.attrChip}>
                  <Text style={styles.attrLabel}>Planet</Text>
                  <Text style={[styles.attrValue, { color: accentColor }]}>{card.planet}</Text>
                </View>
              )}
              {card.zodiac && (
                <View style={styles.attrChip}>
                  <Text style={styles.attrLabel}>Zodiac</Text>
                  <Text style={[styles.attrValue, { color: accentColor }]}>{card.zodiac}</Text>
                </View>
              )}
            </View>

            {/* Keywords */}
            <View style={styles.keywordsRow}>
              {card.keywords.map((kw) => (
                <View key={kw} style={[styles.kwChip, { borderColor: accentColor + "60" }]}>
                  <Text style={[styles.kwText, { color: accentColor }]}>{kw}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Short description — Upright */}
          <View style={[styles.shortDescBox, { borderColor: accentColor + "35", backgroundColor: accentColor + "0D" }]}>
            <Text style={[styles.shortDescLabel, { color: accentColor }]}>↑ Upright</Text>
            <Text style={styles.shortDesc}>{card.description}</Text>
          </View>

          {/* Short description — Reversed */}
          <View style={[styles.shortDescBox, { borderColor: "#E6394650", backgroundColor: "#E6394610", marginTop: 10 }]}>
            <Text style={[styles.shortDescLabel, { color: "#E63946" }]}>↓ Reversed</Text>
            <Text style={styles.shortDesc}>{card.reversedDescription}</Text>
          </View>

          {/* Divider */}
          <View style={[styles.divider, { backgroundColor: accentColor + "40" }]} />

          {/* Full description header */}
          <Text style={[styles.fullDescHeader, { color: accentColor }]}>Full Sacred Interpretation</Text>

          {/* Full description */}
          <View style={styles.descBlock}>
            {loading ? (
              <View style={styles.loadingBlock}>
                <ActivityIndicator size="large" color={accentColor} />
                <Text style={styles.loadingText}>Loading description…</Text>
              </View>
            ) : error ? (
              <Text style={styles.errorText}>
                Unable to load the full description. Check your connection.
              </Text>
            ) : description ? (
              <MarkdownText text={description} accentColor={accentColor} />
            ) : null}
          </View>
        </Animated.View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  bgGlow: {
    position: "absolute",
    top: -100,
    left: "50%",
    marginLeft: -200,
    width: 400,
    height: 400,
    borderRadius: 200,
    zIndex: 0,
  },
  bgGeometry: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 0,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingBottom: 8,
    zIndex: 10,
  },
  headerBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingVertical: 8,
    paddingHorizontal: 4,
  },
  headerBtnText: {
    color: Colors.cream,
    fontSize: 16,
  },
  scroll: {
    flex: 1,
    zIndex: 5,
  },
  scrollContent: {
    paddingHorizontal: 20,
  },
  cardWrapper: {
    alignItems: "center",
    marginVertical: 20,
  },
  cardGlow: {
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 24,
    elevation: 12,
    borderRadius: 10,
  },
  titleBlock: {
    alignItems: "center",
    gap: 10,
    marginBottom: 16,
  },
  cardNumber: {
    fontFamily: "Cinzel_700Bold",
    fontSize: 15,
    letterSpacing: 3,
    opacity: 0.8,
  },
  cardName: {
    fontFamily: "Cinzel_700Bold",
    fontSize: 28,
    color: Colors.cream,
    textAlign: "center",
    letterSpacing: 1,
  },
  suitBadge: {
    borderWidth: 1,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 4,
  },
  suitText: {
    fontFamily: "Cinzel_700Bold",
    fontSize: 12,
    letterSpacing: 2,
  },
  attrsRow: {
    flexDirection: "row",
    gap: 12,
    flexWrap: "wrap",
    justifyContent: "center",
    marginTop: 4,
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
  keywordsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
    justifyContent: "center",
    marginTop: 4,
  },
  kwChip: {
    borderWidth: 1,
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  kwText: {
    fontSize: 11,
    fontWeight: "600",
    letterSpacing: 0.5,
  },
  divider: {
    height: 1,
    marginVertical: 20,
    borderRadius: 1,
  },
  shortDescBox: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 14,
    marginBottom: 4,
    gap: 6,
  },
  shortDescLabel: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 11,
    letterSpacing: 1.5,
    textAlign: "center",
    textTransform: "uppercase",
  },
  shortDesc: {
    fontSize: 15,
    color: Colors.cream,
    lineHeight: 24,
    fontStyle: "italic",
    textAlign: "center",
    opacity: 0.9,
  },
  fullDescHeader: {
    fontFamily: "Cinzel_700Bold",
    fontSize: 13,
    letterSpacing: 2,
    textAlign: "center",
    marginBottom: 8,
    opacity: 0.85,
  },
  descBlock: {
    gap: 4,
  },
  loadingBlock: {
    alignItems: "center",
    gap: 12,
    paddingVertical: 32,
  },
  loadingText: {
    color: Colors.muted,
    fontSize: 14,
    fontStyle: "italic",
  },
  errorText: {
    color: Colors.muted,
    fontSize: 14,
    textAlign: "center",
    fontStyle: "italic",
    lineHeight: 22,
  },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
