import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React, { useState } from "react";
import {
  Alert,
  FlatList,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  useColorScheme,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Colors from "@/constants/colors";
import { ReadingCard } from "@/components/ReadingCard";
import { Reading, useIChing } from "@/context/IChingContext";

const METHOD_FILTERS = [
  { key: "all", label: "All" },
  { key: "coin", label: "Coin" },
  { key: "manual", label: "Manual" },
  { key: "fractal", label: "Fractal" },
  { key: "photo", label: "Photo" },
] as const;

type FilterKey = (typeof METHOD_FILTERS)[number]["key"];

export default function ReadingsScreen() {
  const insets = useSafeAreaInsets();
  const scheme = useColorScheme();
  const C = Colors[scheme ?? "dark"];
  const { savedReadings, deleteReading, clearAllReadings } = useIChing();

  const [filter, setFilter] = useState<FilterKey>("all");
  const [search, setSearch] = useState("");

  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const botPad = Platform.OS === "web" ? 34 : insets.bottom;

  const filtered = savedReadings.filter((r) => {
    if (filter !== "all" && r.method !== filter) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        r.primaryHexagram.name.toLowerCase().includes(q) ||
        r.primaryHexagram.description.toLowerCase().includes(q) ||
        String(r.primaryHexagram.number).includes(q)
      );
    }
    return true;
  });

  const handleClearAll = () => {
    Alert.alert(
      "Clear All Readings",
      "This will permanently remove all saved readings. This cannot be undone.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Clear All",
          style: "destructive",
          onPress: async () => {
            await clearAllReadings();
            if (Platform.OS !== "web") {
              Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
            }
          },
        },
      ]
    );
  };

  const renderHeader = () => (
    <View style={[styles.headerContainer, { paddingTop: topPad + 16 }]}>
      <View style={styles.titleRow}>
        <Text style={[styles.title, { color: C.accent }]}>Saved Readings</Text>
        {savedReadings.length > 0 && (
          <Pressable
            style={[styles.clearBtn, { borderColor: C.border }]}
            onPress={handleClearAll}
          >
            <Feather name="trash-2" size={14} color={C.danger} />
          </Pressable>
        )}
      </View>
      <Text style={[styles.count, { color: C.textMuted }]}>
        {savedReadings.length} reading{savedReadings.length !== 1 ? "s" : ""} saved
      </Text>

      <View
        style={[styles.searchBox, { backgroundColor: C.surface, borderColor: C.border }]}
      >
        <Feather name="search" size={16} color={C.textMuted} />
        <TextInput
          placeholder="Search by name or number..."
          placeholderTextColor={C.textMuted}
          value={search}
          onChangeText={setSearch}
          style={[styles.searchInput, { color: C.text }]}
        />
        {search.length > 0 && (
          <Pressable onPress={() => setSearch("")}>
            <Feather name="x" size={14} color={C.textMuted} />
          </Pressable>
        )}
      </View>

      <View style={styles.filterRow}>
        {METHOD_FILTERS.map((f) => (
          <Pressable
            key={f.key}
            style={[
              styles.filterPill,
              {
                borderColor: filter === f.key ? C.accent : C.border,
                backgroundColor: filter === f.key ? C.accent + "22" : C.surface,
              },
            ]}
            onPress={() => setFilter(f.key)}
          >
            <Text
              style={[
                styles.filterText,
                { color: filter === f.key ? C.accent : C.textMuted },
              ]}
            >
              {f.label}
            </Text>
          </Pressable>
        ))}
      </View>
    </View>
  );

  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <View style={[styles.emptyIcon, { backgroundColor: C.surface }]}>
        <Feather name="book-open" size={40} color={C.border} />
      </View>
      <Text style={[styles.emptyTitle, { color: C.text }]}>
        {search || filter !== "all" ? "No Matching Readings" : "No Saved Readings"}
      </Text>
      <Text style={[styles.emptyText, { color: C.textMuted }]}>
        {search || filter !== "all"
          ? "Try adjusting your search or filter"
          : "Complete a divination and tap Save Reading to store it here"}
      </Text>
    </View>
  );

  return (
    <FlatList
      style={[styles.root, { backgroundColor: C.background }]}
      contentContainerStyle={[
        styles.content,
        { paddingBottom: botPad + 100 },
      ]}
      data={filtered}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <ReadingCard reading={item} onDelete={deleteReading} />
      )}
      ListHeaderComponent={renderHeader}
      ListEmptyComponent={renderEmpty}
      showsVerticalScrollIndicator={false}
    />
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  content: { paddingHorizontal: 20 },
  headerContainer: {
    gap: 12,
    paddingBottom: 20,
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  title: {
    fontSize: 30,
    fontWeight: "700",
    fontFamily: "Inter_700Bold",
    letterSpacing: -0.5,
  },
  count: {
    fontFamily: "Inter_400Regular",
    fontSize: 14,
    marginTop: -4,
  },
  clearBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  searchInput: {
    flex: 1,
    fontFamily: "Inter_400Regular",
    fontSize: 15,
  },
  filterRow: {
    flexDirection: "row",
    gap: 8,
    flexWrap: "wrap",
  },
  filterPill: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1,
  },
  filterText: {
    fontFamily: "Inter_500Medium",
    fontSize: 13,
  },
  emptyContainer: {
    alignItems: "center",
    paddingTop: 60,
    gap: 14,
    paddingHorizontal: 20,
  },
  emptyIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 4,
  },
  emptyTitle: {
    fontFamily: "Inter_700Bold",
    fontSize: 20,
    textAlign: "center",
  },
  emptyText: {
    fontFamily: "Inter_400Regular",
    fontSize: 15,
    textAlign: "center",
    lineHeight: 22,
  },
});
