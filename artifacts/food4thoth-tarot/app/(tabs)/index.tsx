import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import * as Haptics from "expo-haptics";
import React, { useCallback, useMemo, useState } from "react";
import {
  Dimensions,
  FlatList,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { CardImage } from "@/components/CardImage";
import { SacredGeometry } from "@/components/SacredGeometry";
import Colors from "@/constants/colors";
import {
  ALL_CARDS,
  SUIT_COLORS,
  SUIT_LABELS,
  TarotCard,
  TarotSuit,
} from "@/constants/tarotData";

const SUITS: { key: TarotSuit | "all"; label: string }[] = [
  { key: "all", label: "All" },
  { key: "major", label: "Major" },
  { key: "wands", label: "Wands" },
  { key: "cups", label: "Cups" },
  { key: "swords", label: "Swords" },
  { key: "pentacles", label: "Pentacles" },
];

const NUM_COLS = 2;
const CARD_GAP = 12;
const CARD_WIDTH = Math.floor((Dimensions.get("window").width - 40 - CARD_GAP) / NUM_COLS);
const CARD_HEIGHT = Math.floor(CARD_WIDTH * 1.6);

function CardItem({ card }: { card: TarotCard }) {
  const handlePress = useCallback(() => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.push({ pathname: "/card/[id]", params: { id: String(card.id) } });
  }, [card.id]);

  return (
    <Pressable
      onPress={handlePress}
      style={({ pressed }) => [
        styles.cardWrapper,
        pressed && { opacity: 0.75, transform: [{ scale: 0.96 }] },
      ]}
    >
      <CardImage card={card} width={CARD_WIDTH} height={CARD_HEIGHT} />
    </Pressable>
  );
}

export default function DeckScreen() {
  const insets = useSafeAreaInsets();
  const [search, setSearch] = useState("");
  const [selectedSuit, setSelectedSuit] = useState<TarotSuit | "all">("all");

  const filtered = useMemo(() => {
    return ALL_CARDS.filter((card) => {
      const matchSuit = selectedSuit === "all" || card.suit === selectedSuit;
      const matchSearch =
        !search ||
        card.name.toLowerCase().includes(search.toLowerCase()) ||
        card.keywords.some((k) => k.toLowerCase().includes(search.toLowerCase()));
      return matchSuit && matchSearch;
    });
  }, [search, selectedSuit]);

  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 34 : 0;

  return (
    <View style={[styles.container, { paddingTop: topPad }]}>
      {/* Background geometry */}
      <View style={[styles.bgGeometry, { pointerEvents: "none" }]}>
        <SacredGeometry size={340} opacity={0.05} />
      </View>

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>FOOD4THOTH</Text>
        <Text style={styles.headerSubtitle}>Sacred Geometry Tarot</Text>
        <Text style={styles.cardCount}>{filtered.length} of {ALL_CARDS.length} cards</Text>
      </View>

      {/* Search */}
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={16} color={Colors.text.dim} style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search cards or keywords..."
          placeholderTextColor={Colors.text.dim}
          value={search}
          onChangeText={setSearch}
          returnKeyType="search"
          autoCorrect={false}
        />
        {search.length > 0 && (
          <Pressable onPress={() => setSearch("")}>
            <Ionicons name="close-circle" size={16} color={Colors.text.dim} />
          </Pressable>
        )}
      </View>

      {/* Suit filter */}
      <View style={styles.filterRow}>
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={SUITS}
          keyExtractor={(item) => item.key}
          contentContainerStyle={styles.filterContent}
          renderItem={({ item }) => {
            const isActive = selectedSuit === item.key;
            const color =
              item.key === "all"
                ? Colors.gold
                : SUIT_COLORS[item.key as TarotSuit];
            return (
              <Pressable
                onPress={() => {
                  Haptics.selectionAsync();
                  setSelectedSuit(item.key as TarotSuit | "all");
                }}
                style={[
                  styles.filterChip,
                  isActive && {
                    backgroundColor: color + "22",
                    borderColor: color,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.filterChipText,
                    isActive && { color },
                  ]}
                >
                  {item.label}
                </Text>
              </Pressable>
            );
          }}
        />
      </View>

      {/* Card grid */}
      <FlatList
        data={filtered}
        keyExtractor={(item) => String(item.id)}
        numColumns={NUM_COLS}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.grid,
          { paddingBottom: bottomPad + 100 },
        ]}
        renderItem={({ item }) => <CardItem card={item} />}
        ListEmptyComponent={
          <View style={styles.empty}>
            <SacredGeometry size={100} opacity={0.1} animated={false} />
            <Text style={styles.emptyText}>No cards found</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.midnight,
  },
  bgGeometry: {
    position: "absolute",
    top: 0,
    right: -60,
    zIndex: 0,
    pointerEvents: "none",
  },
  header: {
    paddingHorizontal: 20,
    paddingBottom: 16,
    alignItems: "center",
  },
  headerTitle: {
    fontFamily: "Cinzel_700Bold",
    fontSize: 22,
    color: Colors.gold,
    letterSpacing: 4,
    textShadowColor: Colors.gold + "44",
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10,
  },
  headerSubtitle: {
    fontFamily: "Cinzel_400Regular",
    fontSize: 11,
    color: Colors.text.secondary,
    letterSpacing: 2.5,
    marginTop: 2,
  },
  cardCount: {
    fontFamily: "Inter_400Regular",
    fontSize: 11,
    color: Colors.text.dim,
    marginTop: 6,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 16,
    marginBottom: 10,
    backgroundColor: Colors.surface + "88",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.border + "66",
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontFamily: "Inter_400Regular",
    fontSize: 14,
    color: Colors.text.primary,
  },
  filterRow: {
    marginBottom: 10,
  },
  filterContent: {
    paddingHorizontal: 16,
    gap: 8,
  },
  filterChip: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: Colors.border + "55",
    backgroundColor: "transparent",
  },
  filterChipText: {
    fontFamily: "Inter_500Medium",
    fontSize: 12,
    color: Colors.text.dim,
    letterSpacing: 0.5,
  },
  grid: {
    paddingHorizontal: 14,
    paddingTop: 4,
    alignItems: "center",
  },
  cardWrapper: {
    margin: CARD_GAP / 2,
  },
  empty: {
    alignItems: "center",
    justifyContent: "center",
    paddingTop: 80,
    gap: 16,
  },
  emptyText: {
    fontFamily: "Cinzel_400Regular",
    fontSize: 14,
    color: Colors.text.dim,
    letterSpacing: 1,
  },
});
