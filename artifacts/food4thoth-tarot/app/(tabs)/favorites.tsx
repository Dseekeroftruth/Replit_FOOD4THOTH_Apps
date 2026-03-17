import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import * as Haptics from "expo-haptics";
import React, { useMemo } from "react";
import {
  FlatList,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { CardPlaceholder } from "@/components/CardPlaceholder";
import { SacredGeometry } from "@/components/SacredGeometry";
import { useTarot } from "@/context/TarotContext";
import Colors from "@/constants/colors";
import { ALL_CARDS, SUIT_COLORS, SUIT_LABELS, TarotCard } from "@/constants/tarotData";

const CARD_WIDTH = 96;
const CARD_HEIGHT = 152;

function FavCard({ card, onRemove }: { card: TarotCard; onRemove: () => void }) {
  return (
    <View style={styles.favCardContainer}>
      <Pressable
        onPress={() => {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
          router.push({ pathname: "/card/[id]", params: { id: String(card.id) } });
        }}
        style={({ pressed }) => [
          styles.cardPressable,
          pressed && { opacity: 0.75, transform: [{ scale: 0.96 }] },
        ]}
      >
        <CardPlaceholder card={card} width={CARD_WIDTH} height={CARD_HEIGHT} />
      </Pressable>
      <Pressable
        onPress={onRemove}
        style={styles.removeButton}
      >
        <Ionicons name="heart" size={16} color="#E63946" />
      </Pressable>
      <Text style={styles.favCardName} numberOfLines={2}>
        {card.name.replace(" of ", "\nof ")}
      </Text>
    </View>
  );
}

export default function FavoritesScreen() {
  const insets = useSafeAreaInsets();
  const { favorites, toggleFavorite } = useTarot();

  const favoriteCards = useMemo(
    () => ALL_CARDS.filter((c) => favorites.includes(c.id)),
    [favorites]
  );

  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 34 + 84 : insets.bottom + 84;

  return (
    <View style={[styles.container, { paddingTop: topPad }]}>
      {/* Background */}
      <View style={[styles.bgGeometry, { pointerEvents: "none" }]}>
        <SacredGeometry size={300} color="#E63946" opacity={0.04} />
      </View>

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Saved Cards</Text>
        <Text style={styles.headerSubtitle}>
          {favoriteCards.length} {favoriteCards.length === 1 ? "card" : "cards"} saved
        </Text>
      </View>

      {favoriteCards.length === 0 ? (
        <View style={styles.empty}>
          <SacredGeometry size={180} color={Colors.gold} opacity={0.1} />
          <Text style={styles.emptyTitle}>No Saved Cards</Text>
          <Text style={styles.emptyText}>
            Tap the heart on any card to save it here for easy reference.
          </Text>
          <Pressable
            onPress={() => router.push("/")}
            style={styles.browseButton}
          >
            <Text style={styles.browseButtonText}>Browse the Deck</Text>
          </Pressable>
        </View>
      ) : (
        <FlatList
          data={favoriteCards}
          keyExtractor={(item) => String(item.id)}
          numColumns={3}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[
            styles.grid,
            { paddingBottom: bottomPad },
          ]}
          renderItem={({ item }) => (
            <FavCard
              card={item}
              onRemove={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                toggleFavorite(item.id);
              }}
            />
          )}
        />
      )}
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
    top: 80,
    alignSelf: "center",
    zIndex: 0,
  },
  header: {
    paddingHorizontal: 20,
    paddingBottom: 20,
    alignItems: "center",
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
  },
  grid: {
    paddingHorizontal: 12,
    paddingTop: 4,
    alignItems: "center",
  },
  favCardContainer: {
    margin: 6,
    alignItems: "center",
    width: CARD_WIDTH,
  },
  cardPressable: {
    borderRadius: 8,
    overflow: "hidden",
  },
  removeButton: {
    position: "absolute",
    top: 6,
    right: 6,
    backgroundColor: Colors.midnight + "cc",
    borderRadius: 12,
    padding: 4,
  },
  favCardName: {
    fontFamily: "Inter_400Regular",
    fontSize: 10,
    color: Colors.text.secondary,
    textAlign: "center",
    marginTop: 6,
    lineHeight: 14,
  },
  empty: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 40,
    gap: 16,
  },
  emptyTitle: {
    fontFamily: "Cinzel_700Bold",
    fontSize: 20,
    color: Colors.text.primary,
    letterSpacing: 1,
  },
  emptyText: {
    fontFamily: "Inter_400Regular",
    fontSize: 14,
    color: Colors.text.dim,
    textAlign: "center",
    lineHeight: 22,
  },
  browseButton: {
    marginTop: 8,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: Colors.gold + "66",
  },
  browseButtonText: {
    fontFamily: "Cinzel_400Regular",
    fontSize: 13,
    color: Colors.gold,
    letterSpacing: 1,
  },
});
