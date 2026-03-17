import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import * as Haptics from "expo-haptics";
import React, { useState } from "react";
import {
  FlatList,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { SacredGeometry } from "@/components/SacredGeometry";
import Colors from "@/constants/colors";
import { CATEGORIES, SPREADS, Spread } from "@/constants/spreads";

function SpreadIcon({ cardCount, size = 36 }: { cardCount: number; size?: number }) {
  const cardW = size * 0.28;
  const cardH = size * 0.44;
  const gap = size * 0.06;

  const positions: { x: number; y: number }[] = [];

  if (cardCount === 1) {
    positions.push({ x: size / 2 - cardW / 2, y: size / 2 - cardH / 2 });
  } else if (cardCount === 2) {
    const total = cardW * 2 + gap;
    const startX = (size - total) / 2;
    positions.push({ x: startX, y: size / 2 - cardH / 2 });
    positions.push({ x: startX + cardW + gap, y: size / 2 - cardH / 2 });
  } else if (cardCount === 3) {
    const total = cardW * 3 + gap * 2;
    const startX = (size - total) / 2;
    for (let i = 0; i < 3; i++) {
      positions.push({ x: startX + i * (cardW + gap), y: size / 2 - cardH / 2 });
    }
  } else if (cardCount === 5) {
    const total = cardW * 3 + gap * 2;
    const startX = (size - total) / 2;
    positions.push({ x: size / 2 - cardW / 2, y: 0 });
    positions.push({ x: startX, y: (size - cardH) / 2 });
    positions.push({ x: startX + cardW + gap, y: (size - cardH) / 2 });
    positions.push({ x: startX + (cardW + gap) * 2, y: (size - cardH) / 2 });
    positions.push({ x: size / 2 - cardW / 2, y: size - cardH });
  } else if (cardCount === 7) {
    const col = (size - cardW) / 4;
    for (let i = 0; i < 3; i++) {
      positions.push({ x: 0, y: i * ((size - cardH) / 2) });
      positions.push({ x: size - cardW, y: i * ((size - cardH) / 2) });
    }
    positions.push({ x: col * 2 - cardW / 2, y: (size - cardH) / 2 });
  } else {
    const perRow = Math.ceil(Math.sqrt(cardCount));
    const rows = Math.ceil(cardCount / perRow);
    const totalW = perRow * cardW + (perRow - 1) * gap;
    const totalH = rows * cardH + (rows - 1) * gap;
    const sx = (size - totalW) / 2;
    const sy = (size - totalH) / 2;
    for (let i = 0; i < cardCount; i++) {
      const col2 = i % perRow;
      const row = Math.floor(i / perRow);
      positions.push({ x: sx + col2 * (cardW + gap), y: sy + row * (cardH + gap) });
    }
  }

  return (
    <View style={{ width: size, height: size }}>
      {positions.map((pos, idx) => (
        <View
          key={idx}
          style={{
            position: "absolute",
            left: pos.x,
            top: pos.y,
            width: cardW,
            height: cardH,
            borderRadius: 2,
            borderWidth: 1,
            borderColor: Colors.gold + "99",
            backgroundColor: Colors.surface + "66",
          }}
        />
      ))}
    </View>
  );
}

function SpreadRow({ spread }: { spread: Spread }) {
  return (
    <Pressable
      onPress={() => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        router.push({ pathname: "/spread/[id]", params: { id: spread.id } });
      }}
      style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}
    >
      <View style={styles.rowIcon}>
        <SpreadIcon cardCount={spread.cardCount} size={44} />
      </View>
      <View style={styles.rowText}>
        <Text style={styles.rowName}>{spread.name}</Text>
        <Text style={styles.rowSubtitle}>{spread.subtitle}</Text>
      </View>
      <View style={styles.rowBadge}>
        <Text style={styles.rowBadgeText}>{spread.cardCount}</Text>
      </View>
      <Ionicons name="chevron-forward" size={16} color={Colors.text.dim} />
    </Pressable>
  );
}

function SectionHeader({ label }: { label: string }) {
  return (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionHeaderText}>{label}</Text>
    </View>
  );
}

export default function SpreadsScreen() {
  const insets = useSafeAreaInsets();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<string>("all");

  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 34 : 0;

  const filtered = SPREADS.filter((s) => {
    const matchCat = category === "all" || s.category === category;
    const q = search.toLowerCase();
    const matchSearch = !q || s.name.toLowerCase().includes(q) || s.subtitle.toLowerCase().includes(q);
    return matchCat && matchSearch;
  });

  type ListItem =
    | { type: "header"; label: string; key: string }
    | { type: "spread"; spread: Spread; key: string };

  const items: ListItem[] = [];
  const groups: Record<string, { label: string; items: Spread[] }> = {
    featured: { label: "Featured Spreads", items: [] },
    sacred: { label: "Sacred Geometry Spreads", items: [] },
    classic: { label: "Classic Spreads", items: [] },
  };

  for (const s of filtered) {
    groups[s.category].items.push(s);
  }

  for (const [key, g] of Object.entries(groups)) {
    if (g.items.length > 0) {
      items.push({ type: "header", label: g.label, key: `header-${key}` });
      for (const s of g.items) {
        items.push({ type: "spread", spread: s, key: s.id });
      }
    }
  }

  return (
    <View style={[styles.container, { paddingTop: topPad }]}>
      <View style={[styles.bgGeometry, { pointerEvents: "none" } as any]}>
        <SacredGeometry size={320} opacity={0.04} />
      </View>

      <View style={styles.header}>
        <Text style={styles.headerTitle}>Tarot Spreads</Text>
        <Text style={styles.headerSubtitle}>Choose your reading layout</Text>
      </View>

      <View style={styles.searchBar}>
        <Ionicons name="search" size={16} color={Colors.text.dim} style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search spreads…"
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

      <View style={styles.filterRow}>
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={CATEGORIES}
          keyExtractor={(item) => item.key}
          contentContainerStyle={styles.filterContent}
          renderItem={({ item }) => {
            const isActive = category === item.key;
            return (
              <Pressable
                onPress={() => {
                  Haptics.selectionAsync();
                  setCategory(item.key);
                }}
                style={[styles.filterChip, isActive && styles.filterChipActive]}
              >
                <Text style={[styles.filterChipText, isActive && styles.filterChipTextActive]}>
                  {item.label}
                </Text>
              </Pressable>
            );
          }}
        />
      </View>

      <FlatList
        data={items}
        keyExtractor={(item) => item.key}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.list, { paddingBottom: bottomPad + 100 }]}
        renderItem={({ item }) => {
          if (item.type === "header") {
            return <SectionHeader label={item.label} />;
          }
          return <SpreadRow spread={item.spread} />;
        }}
        ListEmptyComponent={
          <View style={styles.empty}>
            <SacredGeometry size={80} opacity={0.1} animated={false} />
            <Text style={styles.emptyText}>No spreads found</Text>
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
    top: 60,
    right: -80,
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
  },
  headerSubtitle: {
    fontFamily: "Cinzel_400Regular",
    fontSize: 11,
    color: Colors.text.secondary,
    letterSpacing: 2.5,
    marginTop: 4,
  },
  searchBar: {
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
  searchIcon: { marginRight: 8 },
  searchInput: {
    flex: 1,
    fontFamily: "Inter_400Regular",
    fontSize: 14,
    color: Colors.text.primary,
  },
  filterRow: { marginBottom: 8 },
  filterContent: { paddingHorizontal: 16, gap: 8 },
  filterChip: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: Colors.border + "55",
    backgroundColor: "transparent",
  },
  filterChipActive: {
    backgroundColor: Colors.gold + "22",
    borderColor: Colors.gold,
  },
  filterChipText: {
    fontFamily: "Inter_500Medium",
    fontSize: 12,
    color: Colors.text.dim,
    letterSpacing: 0.5,
  },
  filterChipTextActive: {
    color: Colors.gold,
  },
  list: {
    paddingTop: 4,
  },
  sectionHeader: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    marginTop: 4,
    backgroundColor: Colors.surface + "44",
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: Colors.border + "44",
  },
  sectionHeaderText: {
    fontFamily: "Cinzel_700Bold",
    fontSize: 11,
    color: Colors.gold,
    letterSpacing: 2,
    textTransform: "uppercase",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border + "33",
    gap: 14,
    backgroundColor: "transparent",
  },
  rowPressed: {
    backgroundColor: Colors.surface + "44",
  },
  rowIcon: {
    width: 50,
    alignItems: "center",
    justifyContent: "center",
  },
  rowText: {
    flex: 1,
  },
  rowName: {
    fontFamily: "Cinzel_700Bold",
    fontSize: 15,
    color: Colors.text.primary,
    letterSpacing: 0.3,
  },
  rowSubtitle: {
    fontFamily: "Inter_400Regular",
    fontSize: 12,
    color: Colors.text.dim,
    marginTop: 2,
    letterSpacing: 0.2,
  },
  rowBadge: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: Colors.gold + "22",
    borderWidth: 1,
    borderColor: Colors.gold + "55",
    alignItems: "center",
    justifyContent: "center",
  },
  rowBadgeText: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 11,
    color: Colors.gold,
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
