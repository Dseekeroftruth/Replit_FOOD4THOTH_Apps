import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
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

import { CardPlaceholder } from "@/components/CardPlaceholder";
import { SacredGeometry } from "@/components/SacredGeometry";
import { useTarot } from "@/context/TarotContext";
import Colors from "@/constants/colors";
import { getCardById, SUIT_COLORS, SUIT_LABELS } from "@/constants/tarotData";

const CARD_WIDTH = 160;
const CARD_HEIGHT = 252;

export default function CardDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const { isFavorite, toggleFavorite, markViewed } = useTarot();
  const [isReversed, setIsReversed] = useState(false);

  const card = getCardById(parseInt(id ?? "0"));

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(40)).current;
  const glowAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (card) markViewed(card.id);

    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 500,
        easing: Easing.out(Easing.back(1.5)),
        useNativeDriver: true,
      }),
    ]).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(glowAnim, {
          toValue: 1,
          duration: 3000,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: false,
        }),
        Animated.timing(glowAnim, {
          toValue: 0,
          duration: 3000,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: false,
        }),
      ])
    ).start();
  }, []);

  if (!card) {
    return (
      <View style={styles.notFound}>
        <Text style={styles.notFoundText}>Card not found</Text>
        <Pressable onPress={() => router.back()}>
          <Text style={styles.backLink}>Go back</Text>
        </Pressable>
      </View>
    );
  }

  const accentColor = SUIT_COLORS[card.suit];
  const favorite = isFavorite(card.id);

  const topPad = Platform.OS === "web" ? 67 : insets.top + 12;
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom + 20;

  const glowOpacity = glowAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.05, 0.25],
  });

  return (
    <View style={styles.root}>
      {/* Animated background glow */}
      <Animated.View
        style={[
          styles.bgGlow,
          { backgroundColor: accentColor, opacity: glowOpacity, pointerEvents: "none" },
        ]}
      />

      {/* Background geometry */}
      <View style={[styles.bgGeometry, { pointerEvents: "none" }]}>
        <SacredGeometry
          size={400}
          color={accentColor}
          opacity={0.06}
          animated
        />
      </View>

      {/* Top bar */}
      <View style={[styles.topBar, { paddingTop: topPad }]}>
        <Pressable
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            router.back();
          }}
          style={styles.backButton}
        >
          <Ionicons name="chevron-down" size={24} color={Colors.text.primary} />
        </Pressable>
        <Text style={styles.suitLabel}>{SUIT_LABELS[card.suit]}</Text>
        <Pressable
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
            toggleFavorite(card.id);
          }}
          style={styles.favoriteButton}
        >
          <Ionicons
            name={favorite ? "heart" : "heart-outline"}
            size={24}
            color={favorite ? "#E63946" : Colors.text.secondary}
          />
        </Pressable>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: bottomPad }}
      >
        <Animated.View
          style={{
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
          }}
        >
          {/* Card display */}
          <View style={styles.cardSection}>
            <View style={styles.cardShadowWrapper}>
              <View
                style={[
                  styles.cardGlow,
                  { shadowColor: accentColor },
                ]}
              >
                <CardPlaceholder
                  card={card}
                  width={CARD_WIDTH}
                  height={CARD_HEIGHT}
                  reversed={isReversed}
                />
              </View>
            </View>

            {/* Reverse toggle */}
            <Pressable
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                setIsReversed((p) => !p);
              }}
              style={[
                styles.reverseButton,
                isReversed && {
                  backgroundColor: accentColor + "22",
                  borderColor: accentColor,
                },
              ]}
            >
              <Ionicons
                name="swap-vertical"
                size={14}
                color={isReversed ? accentColor : Colors.text.dim}
              />
              <Text
                style={[
                  styles.reverseButtonText,
                  isReversed && { color: accentColor },
                ]}
              >
                {isReversed ? "Reversed" : "Upright"}
              </Text>
            </Pressable>
          </View>

          {/* Card info */}
          <View style={styles.infoSection}>
            {/* Number + Name */}
            <View style={styles.nameRow}>
              <Text style={[styles.cardNumber, { color: accentColor }]}>
                {card.number}
              </Text>
              <Text style={styles.cardName}>{card.name}</Text>
            </View>

            {/* Meta */}
            <View style={styles.metaRow}>
              {card.element && (
                <View style={[styles.metaChip, { borderColor: accentColor + "44" }]}>
                  <Text style={[styles.metaLabel, { color: accentColor }]}>
                    {card.element}
                  </Text>
                </View>
              )}
              {card.planet && (
                <View style={[styles.metaChip, { borderColor: accentColor + "44" }]}>
                  <Text style={[styles.metaLabel, { color: accentColor }]}>
                    {card.planet}
                  </Text>
                </View>
              )}
              {card.zodiac && (
                <View style={[styles.metaChip, { borderColor: accentColor + "44" }]}>
                  <Text style={[styles.metaLabel, { color: accentColor }]}>
                    {card.zodiac}
                  </Text>
                </View>
              )}
            </View>

            {/* Keywords */}
            <View style={styles.keywordsRow}>
              {card.keywords.map((kw) => (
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

            {/* Divider */}
            <View style={[styles.divider, { backgroundColor: accentColor + "33" }]} />

            {/* Upright / Reversed meaning */}
            <View style={styles.meaningContainer}>
              <View style={[styles.meaningBox, isReversed && styles.dimBox]}>
                <Text style={styles.meaningTitle}>Upright</Text>
                <Text style={styles.meaningText}>{card.upright}</Text>
              </View>
              <View style={[styles.meaningBox, !isReversed && styles.dimBox]}>
                <Text style={[styles.meaningTitle, { color: "#B06070" }]}>
                  Reversed
                </Text>
                <Text style={styles.meaningText}>{card.reversed}</Text>
              </View>
            </View>

            {/* Divider */}
            <View style={[styles.divider, { backgroundColor: accentColor + "33" }]} />

            {/* Sacred Geometry description */}
            <View style={styles.descriptionSection}>
              <View style={styles.descriptionHeader}>
                <SacredGeometry
                  size={30}
                  color={accentColor}
                  opacity={0.5}
                  animated={false}
                />
                <Text style={[styles.sectionTitle, { color: accentColor }]}>
                  Sacred Reading
                </Text>
              </View>
              <Text style={styles.descriptionText}>{card.description}</Text>
            </View>
          </View>
        </Animated.View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Colors.midnight,
  },
  bgGlow: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 300,
    borderBottomLeftRadius: 200,
    borderBottomRightRadius: 200,
  },
  bgGeometry: {
    position: "absolute",
    top: 40,
    alignSelf: "center",
  },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingBottom: 8,
    zIndex: 10,
  },
  backButton: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 20,
    backgroundColor: Colors.surface + "88",
  },
  suitLabel: {
    fontFamily: "Cinzel_400Regular",
    fontSize: 12,
    color: Colors.text.dim,
    letterSpacing: 2,
    textTransform: "uppercase",
  },
  favoriteButton: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  cardSection: {
    alignItems: "center",
    paddingVertical: 24,
    gap: 16,
  },
  cardShadowWrapper: {
    alignItems: "center",
    justifyContent: "center",
  },
  cardGlow: {
    shadowOpacity: 0.5,
    shadowRadius: 30,
    shadowOffset: { width: 0, height: 8 },
    elevation: 15,
    borderRadius: 8,
  },
  reverseButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: Colors.border + "55",
  },
  reverseButtonText: {
    fontFamily: "Inter_500Medium",
    fontSize: 12,
    color: Colors.text.dim,
    letterSpacing: 0.5,
  },
  infoSection: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  nameRow: {
    marginBottom: 12,
  },
  cardNumber: {
    fontFamily: "Cinzel_400Regular",
    fontSize: 13,
    letterSpacing: 2,
    marginBottom: 4,
  },
  cardName: {
    fontFamily: "Cinzel_700Bold",
    fontSize: 28,
    color: Colors.text.primary,
    letterSpacing: 0.5,
  },
  metaRow: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 12,
  },
  metaChip: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
  },
  metaLabel: {
    fontFamily: "Inter_400Regular",
    fontSize: 11,
    letterSpacing: 1,
  },
  keywordsRow: {
    flexDirection: "row",
    gap: 8,
    flexWrap: "wrap",
    marginBottom: 20,
  },
  keyword: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 14,
    borderWidth: 1,
  },
  keywordText: {
    fontFamily: "Inter_400Regular",
    fontSize: 12,
    letterSpacing: 0.3,
  },
  divider: {
    height: 1,
    marginVertical: 20,
  },
  meaningContainer: {
    gap: 12,
  },
  meaningBox: {
    backgroundColor: Colors.surface + "66",
    borderRadius: 12,
    padding: 14,
  },
  dimBox: {
    opacity: 0.45,
  },
  meaningTitle: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 11,
    color: Colors.text.gold,
    letterSpacing: 1.5,
    textTransform: "uppercase",
    marginBottom: 8,
  },
  meaningText: {
    fontFamily: "Inter_400Regular",
    fontSize: 14,
    color: Colors.text.secondary,
    lineHeight: 22,
  },
  descriptionSection: {
    gap: 12,
  },
  descriptionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  sectionTitle: {
    fontFamily: "Cinzel_700Bold",
    fontSize: 16,
    letterSpacing: 1.5,
  },
  descriptionText: {
    fontFamily: "Inter_400Regular",
    fontSize: 15,
    color: Colors.text.secondary,
    lineHeight: 26,
  },
  notFound: {
    flex: 1,
    backgroundColor: Colors.midnight,
    alignItems: "center",
    justifyContent: "center",
    gap: 16,
  },
  notFoundText: {
    fontFamily: "Cinzel_400Regular",
    color: Colors.text.primary,
    fontSize: 18,
  },
  backLink: {
    fontFamily: "Inter_400Regular",
    color: Colors.gold,
    fontSize: 14,
  },
});
