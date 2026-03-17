import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import * as Haptics from "expo-haptics";
import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  Easing,
  Modal,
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
import { SPREAD_BY_ID, SpreadPosition } from "@/constants/spreads";
import { ALL_CARDS, CARD_BY_ID, SUIT_COLORS, SUIT_LABELS, TarotCard } from "@/constants/tarotData";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

interface DrawnCard {
  card: TarotCard;
  reversed: boolean;
  position: SpreadPosition;
}

function getLayoutScale(spreadWidth: number) {
  const padding = 32;
  return (SCREEN_WIDTH - padding * 2) / spreadWidth;
}

const CARD_W_IN_LAYOUT = 46;
const CARD_H_IN_LAYOUT = 74;

function PlaceholderCard({ size }: { size: { w: number; h: number } }) {
  const pulseAnim = useRef(new Animated.Value(0.4)).current;
  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 0.7, duration: 900, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 0.4, duration: 900, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
      ])
    ).start();
  }, []);
  return (
    <Animated.View style={[styles.placeholder, { width: size.w, height: size.h, opacity: pulseAnim }]}>
      <SacredGeometry size={size.w * 0.7} opacity={0.6} animated={false} />
    </Animated.View>
  );
}

function PositionCard({
  drawn,
  size,
  onPress,
  revealed,
}: {
  drawn: DrawnCard | null;
  size: { w: number; h: number };
  onPress: () => void;
  revealed: boolean;
}) {
  if (!drawn || !revealed) {
    return <PlaceholderCard size={size} />;
  }
  const accentColor = SUIT_COLORS[drawn.card.suit];
  return (
    <Pressable onPress={onPress} style={[styles.revealedCardWrapper, { width: size.w, height: size.h }]}>
      <CardImage card={drawn.card} width={size.w} height={size.h} reversed={drawn.reversed} />
      {drawn.reversed && (
        <View style={[styles.reversedBadge, { borderColor: "#E6394680" }]}>
          <Text style={styles.reversedBadgeText}>R</Text>
        </View>
      )}
      <View style={[styles.posLabelOverlay, { backgroundColor: accentColor + "CC" }]}>
        <Text style={styles.posLabelText} numberOfLines={1}>{drawn.position.label}</Text>
      </View>
    </Pressable>
  );
}

function CardDetailModal({
  drawn,
  visible,
  onClose,
}: {
  drawn: DrawnCard | null;
  visible: boolean;
  onClose: () => void;
}) {
  const [fullDesc, setFullDesc] = useState<string | null>(null);
  const [loadingDesc, setLoadingDesc] = useState(false);

  useEffect(() => {
    if (!drawn || !visible) return;
    setFullDesc(null);
    setLoadingDesc(true);
    fetch(drawn.card.descriptionUrl)
      .then((r) => r.text())
      .then((t) => { setFullDesc(t); setLoadingDesc(false); })
      .catch(() => setLoadingDesc(false));
  }, [drawn?.card.id, visible]);

  if (!drawn) return null;

  const accentColor = SUIT_COLORS[drawn.card.suit];
  const isReversed = drawn.reversed;

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <View style={styles.modalOverlay}>
        <View style={styles.modalSheet}>
          <View style={[styles.modalHandle, { backgroundColor: Colors.border }]} />

          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.modalContent}>
            <View style={styles.modalHeader}>
              <View style={[styles.modalPosTag, { borderColor: accentColor + "66", backgroundColor: accentColor + "15" }]}>
                <Text style={[styles.modalPosTagText, { color: accentColor }]}>
                  {drawn.position.id}. {drawn.position.label}
                </Text>
              </View>
              <Pressable onPress={onClose} hitSlop={12} style={styles.modalClose}>
                <Ionicons name="close" size={24} color={Colors.text.dim} />
              </Pressable>
            </View>

            <View style={styles.modalCardRow}>
              <View style={[styles.modalCardGlow, { shadowColor: accentColor }]}>
                <CardImage card={drawn.card} width={100} height={160} reversed={isReversed} />
              </View>
              <View style={styles.modalCardInfo}>
                <Text style={[styles.modalSuit, { color: accentColor }]}>{SUIT_LABELS[drawn.card.suit]}</Text>
                <Text style={styles.modalCardName}>{drawn.card.name}</Text>
                {isReversed && <Text style={styles.modalReversedLabel}>↓ Reversed</Text>}
                <View style={styles.modalKwRow}>
                  {drawn.card.keywords.slice(0, 3).map((k) => (
                    <View key={k} style={[styles.kwChip, { borderColor: accentColor + "55" }]}>
                      <Text style={[styles.kwText, { color: accentColor }]}>{k}</Text>
                    </View>
                  ))}
                </View>
              </View>
            </View>

            <View style={[styles.posDescBox, { borderColor: accentColor + "44", backgroundColor: accentColor + "0C" }]}>
              <Text style={[styles.posDescLabel, { color: accentColor }]}>Position Meaning</Text>
              <Text style={styles.posDescText}>{drawn.position.description}</Text>
            </View>

            <View style={[styles.interpretationBox, isReversed
              ? { borderColor: "#E6394650", backgroundColor: "#E6394610" }
              : { borderColor: accentColor + "35", backgroundColor: accentColor + "0D" }]}>
              <Text style={[styles.interpretationLabel, isReversed ? { color: "#E63946" } : { color: accentColor }]}>
                {isReversed ? "↓ Reversed Reading" : "↑ Upright Reading"}
              </Text>
              <Text style={styles.interpretationText}>
                {isReversed ? drawn.card.reversedDescription : drawn.card.description}
              </Text>
            </View>

            <View style={[styles.divider, { backgroundColor: accentColor + "30" }]} />

            <Text style={[styles.fullInterpHeader, { color: accentColor }]}>Full Sacred Interpretation</Text>

            {loadingDesc ? (
              <Text style={styles.loadingText}>Loading…</Text>
            ) : fullDesc ? (
              <MarkdownText text={fullDesc} accentColor={accentColor} />
            ) : null}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

function ReadingPositionCard({ drawn, index }: { drawn: DrawnCard; index: number }) {
  const accentColor = SUIT_COLORS[drawn.card.suit];
  return (
    <View style={styles.readingCard}>
      <View style={styles.readingCardLeft}>
        <View style={[styles.readingPosNum, { backgroundColor: accentColor + "22", borderColor: accentColor + "55" }]}>
          <Text style={[styles.readingPosNumText, { color: accentColor }]}>{drawn.position.id}</Text>
        </View>
        <View style={styles.readingCardImageBox}>
          <CardImage card={drawn.card} width={56} height={90} reversed={drawn.reversed} />
        </View>
      </View>
      <View style={styles.readingCardRight}>
        <Text style={[styles.readingPosLabel, { color: accentColor }]}>{drawn.position.label}</Text>
        <Text style={styles.readingCardName}>
          {drawn.card.name}{drawn.reversed ? " (Reversed)" : ""}
        </Text>
        <Text style={styles.readingPosDesc} numberOfLines={2}>{drawn.position.description}</Text>
        <Text style={styles.readingCardDesc}>
          {drawn.reversed ? drawn.card.reversedDescription : drawn.card.description}
        </Text>
      </View>
    </View>
  );
}

export default function SpreadReadingScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const spread = id ? SPREAD_BY_ID[id] : null;

  const [drawnCards, setDrawnCards] = useState<DrawnCard[]>([]);
  const [revealedCount, setRevealedCount] = useState(0);
  const [isDrawing, setIsDrawing] = useState(false);
  const [selectedDrawn, setSelectedDrawn] = useState<DrawnCard | null>(null);
  const [modalVisible, setModalVisible] = useState(false);

  const glowAnim = useRef(new Animated.Value(0)).current;

  const scale = spread ? getLayoutScale(spread.containerWidth) : 1;
  const cardSize = { w: CARD_W_IN_LAYOUT * scale, h: CARD_H_IN_LAYOUT * scale };

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(glowAnim, { toValue: 1, duration: 3000, easing: Easing.inOut(Easing.sin), useNativeDriver: false }),
        Animated.timing(glowAnim, { toValue: 0, duration: 3000, easing: Easing.inOut(Easing.sin), useNativeDriver: false }),
      ])
    ).start();
  }, []);

  const drawReading = useCallback(async () => {
    if (!spread || isDrawing) return;
    setIsDrawing(true);
    setRevealedCount(0);
    await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

    const usedIds = new Set<number>();
    const drawn: DrawnCard[] = spread.positions.map((pos) => {
      let card: TarotCard;
      do {
        card = ALL_CARDS[Math.floor(Math.random() * ALL_CARDS.length)];
      } while (usedIds.has(card.id));
      usedIds.add(card.id);
      return { card, reversed: Math.random() > 0.6, position: pos };
    });

    setDrawnCards(drawn);
    setIsDrawing(false);

    for (let i = 1; i <= drawn.length; i++) {
      await new Promise((r) => setTimeout(r, 350));
      setRevealedCount(i);
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
  }, [spread, isDrawing]);

  const handleCardPress = useCallback((drawn: DrawnCard) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setSelectedDrawn(drawn);
    setModalVisible(true);
  }, []);

  if (!spread) {
    return (
      <View style={[styles.root, { paddingTop: insets.top }]}>
        <Text style={styles.errorText}>Spread not found</Text>
      </View>
    );
  }

  const isComplete = revealedCount === spread.cardCount;
  const layoutW = spread.containerWidth * scale;
  const layoutH = spread.containerHeight * scale;
  const topPad = Platform.OS === "web" ? 67 : insets.top;

  const glowColor = glowAnim.interpolate({ inputRange: [0, 1], outputRange: [Colors.gold + "00", Colors.gold + "22"] });

  return (
    <View style={styles.root}>
      <Animated.View style={[styles.bgGlow, { backgroundColor: glowColor }]} />
      <View style={[styles.bgGeometry, { pointerEvents: "none" } as any]}>
        <SacredGeometry size={380} color={Colors.gold} opacity={0.05} animate />
      </View>

      <View style={[styles.header, { paddingTop: topPad + 8 }]}>
        <Pressable
          onPress={() => router.back()}
          style={({ pressed }) => [styles.backBtn, pressed && { opacity: 0.6 }]}
          hitSlop={12}
        >
          <Ionicons name="chevron-back" size={24} color={Colors.cream} />
          <Text style={styles.backBtnText}>Spreads</Text>
        </Pressable>
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>{spread.name}</Text>
        </View>
        <View style={{ width: 72 }} />
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: insets.bottom + 40 }]}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.subtitle}>{spread.subtitle}</Text>
        <Text style={styles.cardCountLabel}>{spread.cardCount} cards</Text>

        <View style={[styles.layoutContainer, { width: layoutW, height: layoutH }]}>
          {spread.positions.map((pos, idx) => {
            const drawn = drawnCards[idx] ?? null;
            const revealed = idx < revealedCount;
            const cx = pos.x * scale;
            const cy = pos.y * scale;
            return (
              <View
                key={pos.id}
                style={[
                  styles.positionAbsolute,
                  {
                    left: cx - cardSize.w / 2,
                    top: cy - cardSize.h / 2,
                    width: cardSize.w,
                    height: cardSize.h,
                  },
                ]}
              >
                <PositionCard
                  drawn={drawn}
                  size={cardSize}
                  onPress={() => drawn && revealed && handleCardPress(drawn)}
                  revealed={revealed}
                />
                {drawnCards.length === 0 && (
                  <View style={styles.posNumLabel}>
                    <Text style={styles.posNumText}>{pos.id}</Text>
                  </View>
                )}
              </View>
            );
          })}
        </View>

        {drawnCards.length === 0 && (
          <View style={styles.positionLegend}>
            {spread.positions.map((pos) => (
              <View key={pos.id} style={styles.legendRow}>
                <View style={styles.legendNum}>
                  <Text style={styles.legendNumText}>{pos.id}</Text>
                </View>
                <Text style={styles.legendLabel}>{pos.label}</Text>
                <Text style={styles.legendDesc} numberOfLines={1}>{pos.description}</Text>
              </View>
            ))}
          </View>
        )}

        <Pressable
          onPress={drawReading}
          disabled={isDrawing}
          style={({ pressed }) => [
            styles.drawBtn,
            drawnCards.length > 0 && styles.drawBtnSecondary,
            pressed && { opacity: 0.8, transform: [{ scale: 0.97 }] },
          ]}
        >
          <Ionicons
            name={drawnCards.length === 0 ? "sparkles" : "refresh"}
            size={18}
            color={drawnCards.length === 0 ? Colors.midnight : Colors.gold}
            style={{ marginRight: 8 }}
          />
          <Text style={[styles.drawBtnText, drawnCards.length > 0 && styles.drawBtnTextSecondary]}>
            {drawnCards.length === 0 ? "Begin Reading" : "New Reading"}
          </Text>
        </Pressable>

        {isComplete && drawnCards.length > 0 && (
          <View style={styles.readingSection}>
            <View style={styles.readingSectionHeader}>
              <View style={[styles.dividerLine, { backgroundColor: Colors.gold + "44" }]} />
              <Text style={styles.readingSectionTitle}>Your Reading</Text>
              <View style={[styles.dividerLine, { backgroundColor: Colors.gold + "44" }]} />
            </View>
            <Text style={styles.readingHint}>Tap any card above for its full sacred interpretation</Text>
            {drawnCards.map((drawn, i) => (
              <Pressable key={drawn.position.id} onPress={() => handleCardPress(drawn)}>
                <ReadingPositionCard drawn={drawn} index={i} />
              </Pressable>
            ))}
          </View>
        )}
      </ScrollView>

      <CardDetailModal
        drawn={selectedDrawn}
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
      />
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
    top: -60,
    left: 0,
    right: 0,
    height: 300,
    zIndex: 0,
  },
  bgGeometry: {
    position: "absolute",
    top: 100,
    alignSelf: "center",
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
  backBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingVertical: 8,
    paddingHorizontal: 4,
    width: 72,
  },
  backBtnText: { color: Colors.cream, fontSize: 16 },
  headerCenter: { flex: 1, alignItems: "center" },
  headerTitle: {
    fontFamily: "Cinzel_700Bold",
    fontSize: 16,
    color: Colors.gold,
    letterSpacing: 2,
    textAlign: "center",
  },
  scroll: { flex: 1, zIndex: 5 },
  scrollContent: {
    paddingHorizontal: 16,
    alignItems: "center",
  },
  subtitle: {
    fontFamily: "Cinzel_400Regular",
    fontSize: 12,
    color: Colors.text.dim,
    letterSpacing: 1.5,
    marginBottom: 4,
    textAlign: "center",
  },
  cardCountLabel: {
    fontFamily: "Inter_400Regular",
    fontSize: 11,
    color: Colors.text.dim,
    marginBottom: 20,
    opacity: 0.6,
  },
  layoutContainer: {
    position: "relative",
    marginBottom: 24,
    alignSelf: "center",
  },
  positionAbsolute: {
    position: "absolute",
  },
  placeholder: {
    borderRadius: 6,
    borderWidth: 1,
    borderColor: Colors.gold + "44",
    backgroundColor: Colors.surface + "55",
    alignItems: "center",
    justifyContent: "center",
    borderStyle: "dashed",
  },
  revealedCardWrapper: {
    borderRadius: 6,
    overflow: "hidden",
    position: "relative",
  },
  reversedBadge: {
    position: "absolute",
    top: 2,
    right: 2,
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 1,
    backgroundColor: "#E6394422",
    alignItems: "center",
    justifyContent: "center",
  },
  reversedBadgeText: {
    fontSize: 7,
    color: "#E63946",
    fontWeight: "bold",
  },
  posLabelOverlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    paddingVertical: 2,
    paddingHorizontal: 3,
    alignItems: "center",
  },
  posLabelText: {
    fontSize: 7,
    color: Colors.midnight,
    fontWeight: "700",
    letterSpacing: 0.3,
  },
  posNumLabel: {
    position: "absolute",
    top: -8,
    left: -8,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: Colors.gold + "33",
    borderWidth: 1,
    borderColor: Colors.gold + "66",
    alignItems: "center",
    justifyContent: "center",
  },
  posNumText: {
    fontSize: 8,
    color: Colors.gold,
    fontWeight: "700",
  },
  positionLegend: {
    alignSelf: "stretch",
    marginBottom: 20,
    gap: 6,
  },
  legendRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingVertical: 4,
  },
  legendNum: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: Colors.gold + "22",
    borderWidth: 1,
    borderColor: Colors.gold + "55",
    alignItems: "center",
    justifyContent: "center",
  },
  legendNumText: {
    fontSize: 9,
    color: Colors.gold,
    fontWeight: "700",
  },
  legendLabel: {
    fontFamily: "Cinzel_700Bold",
    fontSize: 11,
    color: Colors.cream,
    width: 90,
  },
  legendDesc: {
    fontFamily: "Inter_400Regular",
    fontSize: 10,
    color: Colors.text.dim,
    flex: 1,
  },
  drawBtn: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "center",
    backgroundColor: Colors.gold,
    paddingHorizontal: 32,
    paddingVertical: 14,
    borderRadius: 30,
    marginBottom: 24,
    shadowColor: Colors.gold,
    shadowOpacity: 0.4,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 4 },
  },
  drawBtnSecondary: {
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: Colors.gold + "66",
    shadowOpacity: 0,
  },
  drawBtnText: {
    fontFamily: "Cinzel_700Bold",
    fontSize: 15,
    color: Colors.midnight,
    letterSpacing: 1.5,
  },
  drawBtnTextSecondary: {
    color: Colors.gold,
  },
  readingSection: {
    alignSelf: "stretch",
    gap: 12,
    marginBottom: 20,
  },
  readingSectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 4,
  },
  dividerLine: { flex: 1, height: 1 },
  readingSectionTitle: {
    fontFamily: "Cinzel_700Bold",
    fontSize: 13,
    color: Colors.gold,
    letterSpacing: 2.5,
  },
  readingHint: {
    fontFamily: "Inter_400Regular",
    fontSize: 11,
    color: Colors.text.dim,
    textAlign: "center",
    fontStyle: "italic",
    marginBottom: 8,
  },
  readingCard: {
    flexDirection: "row",
    gap: 12,
    backgroundColor: Colors.cardBg + "BB",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.border + "55",
    padding: 14,
  },
  readingCardLeft: {
    alignItems: "center",
    gap: 8,
  },
  readingPosNum: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  readingPosNumText: {
    fontSize: 11,
    fontWeight: "700",
  },
  readingCardImageBox: {
    borderRadius: 6,
    overflow: "hidden",
    shadowColor: Colors.gold,
    shadowOpacity: 0.25,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 6,
  },
  readingCardRight: {
    flex: 1,
    gap: 4,
  },
  readingPosLabel: {
    fontFamily: "Cinzel_700Bold",
    fontSize: 11,
    letterSpacing: 1.5,
    textTransform: "uppercase",
  },
  readingCardName: {
    fontFamily: "Cinzel_700Bold",
    fontSize: 16,
    color: Colors.cream,
    letterSpacing: 0.3,
  },
  readingPosDesc: {
    fontFamily: "Inter_400Regular",
    fontSize: 11,
    color: Colors.text.dim,
    fontStyle: "italic",
    lineHeight: 16,
  },
  readingCardDesc: {
    fontFamily: "Inter_400Regular",
    fontSize: 12,
    color: Colors.text.secondary,
    lineHeight: 18,
    marginTop: 4,
  },
  errorText: {
    color: Colors.muted,
    textAlign: "center",
    fontFamily: "Cinzel_400Regular",
    marginTop: 40,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.7)",
    justifyContent: "flex-end",
  },
  modalSheet: {
    backgroundColor: Colors.cardBg,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: "88%",
    borderTopWidth: 1,
    borderColor: Colors.border + "55",
  },
  modalHandle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    alignSelf: "center",
    marginTop: 10,
    marginBottom: 4,
  },
  modalContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
    gap: 14,
  },
  modalHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: 8,
  },
  modalPosTag: {
    borderWidth: 1,
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 5,
  },
  modalPosTagText: {
    fontFamily: "Cinzel_700Bold",
    fontSize: 12,
    letterSpacing: 1,
  },
  modalClose: {
    padding: 4,
  },
  modalCardRow: {
    flexDirection: "row",
    gap: 16,
    alignItems: "flex-start",
  },
  modalCardGlow: {
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 16,
    elevation: 10,
    borderRadius: 8,
    overflow: "hidden",
  },
  modalCardInfo: {
    flex: 1,
    gap: 6,
    paddingTop: 4,
  },
  modalSuit: {
    fontFamily: "Inter_500Medium",
    fontSize: 11,
    letterSpacing: 2,
    textTransform: "uppercase",
  },
  modalCardName: {
    fontFamily: "Cinzel_700Bold",
    fontSize: 20,
    color: Colors.cream,
    letterSpacing: 0.3,
  },
  modalReversedLabel: {
    fontFamily: "Inter_400Regular",
    fontSize: 11,
    color: "#E63946",
    letterSpacing: 1,
  },
  modalKwRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
    marginTop: 4,
  },
  kwChip: {
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  kwText: {
    fontSize: 10,
    fontWeight: "600",
    letterSpacing: 0.3,
  },
  posDescBox: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    gap: 4,
  },
  posDescLabel: {
    fontFamily: "Cinzel_700Bold",
    fontSize: 10,
    letterSpacing: 2,
    textTransform: "uppercase",
  },
  posDescText: {
    fontFamily: "Inter_400Regular",
    fontSize: 13,
    color: Colors.cream,
    lineHeight: 20,
    opacity: 0.85,
  },
  interpretationBox: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    gap: 6,
  },
  interpretationLabel: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 11,
    letterSpacing: 1.5,
    textTransform: "uppercase",
  },
  interpretationText: {
    fontFamily: "Inter_400Regular",
    fontSize: 13,
    color: Colors.cream,
    lineHeight: 20,
    fontStyle: "italic",
    opacity: 0.9,
  },
  divider: {
    height: 1,
    borderRadius: 1,
  },
  fullInterpHeader: {
    fontFamily: "Cinzel_700Bold",
    fontSize: 12,
    letterSpacing: 2,
    textAlign: "center",
    opacity: 0.85,
  },
  loadingText: {
    color: Colors.muted,
    textAlign: "center",
    fontStyle: "italic",
    fontSize: 13,
    paddingVertical: 12,
  },
});
