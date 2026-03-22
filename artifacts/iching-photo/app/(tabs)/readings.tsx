import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React, { useMemo, useState } from "react";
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
import { BackgroundArt } from "@/components/BackgroundArt";
import { ReadingCard } from "@/components/ReadingCard";
import { PatternInsights } from "@/components/PatternInsights";
import { PDFExportButton } from "@/components/PDFExportButton";
import { Reading, useIChing } from "@/context/IChingContext";
import { useTypography } from "@/context/TypographyContext";

const METHOD_FILTERS = [
  { key: "all", label: "All" },
  { key: "coin", label: "Coin" },
  { key: "manual", label: "Manual" },
  { key: "fractal", label: "Fractal" },
  { key: "photo", label: "Photo" },
] as const;

type FilterKey = (typeof METHOD_FILTERS)[number]["key"];

type ListItem =
  | { type: "stats" }
  | { type: "header"; title: string; count: number }
  | { type: "reading"; reading: Reading };

function getDateGroup(dateStr: string): string {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const yesterday = new Date(today.getTime() - 86400000);
  const weekAgo = new Date(today.getTime() - 6 * 86400000);
  const monthAgo = new Date(today.getTime() - 29 * 86400000);

  const d = new Date(dateStr);
  const rd = new Date(d.getFullYear(), d.getMonth(), d.getDate());

  if (rd >= today) return "Today";
  if (rd >= yesterday) return "Yesterday";
  if (rd >= weekAgo) return "This Week";
  if (rd >= monthAgo) return "This Month";
  return "Earlier";
}

const GROUP_ORDER = ["Today", "Yesterday", "This Week", "This Month", "Earlier"];

function buildListItems(
  readings: Reading[],
  hasStatsCard: boolean
): ListItem[] {
  const items: ListItem[] = [];
  if (hasStatsCard) items.push({ type: "stats" });

  const groups: Record<string, Reading[]> = {};
  for (const r of readings) {
    const g = getDateGroup(r.date);
    if (!groups[g]) groups[g] = [];
    groups[g].push(r);
  }

  for (const g of GROUP_ORDER) {
    if (!groups[g] || groups[g].length === 0) continue;
    items.push({ type: "header", title: g, count: groups[g].length });
    for (const r of groups[g]) {
      items.push({ type: "reading", reading: r });
    }
  }

  return items;
}

function computeStats(readings: Reading[]) {
  const total = readings.length;

  const freqMap: Record<string, { name: string; count: number }> = {};
  for (const r of readings) {
    const k = String(r.primaryHexagram.number);
    if (!freqMap[k]) freqMap[k] = { name: r.primaryHexagram.name, count: 0 };
    freqMap[k].count++;
  }
  const sortedFreq = Object.values(freqMap).sort((a, b) => b.count - a.count);
  const topHex = sortedFreq[0] ?? null;
  const uniqueHexagrams = sortedFreq.length;

  const days = new Set(
    readings.map((r) => {
      const d = new Date(r.date);
      return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
    })
  );

  const methodCounts: Record<string, number> = {};
  for (const r of readings) {
    methodCounts[r.method] = (methodCounts[r.method] ?? 0) + 1;
  }
  const topMethod = Object.entries(methodCounts).sort((a, b) => b[1] - a[1])[0] ?? null;

  return { total, topHex, uniqueHexagrams, totalDays: days.size, topMethod };
}

interface StatsCardProps {
  readings: Reading[];
}

function StatsCard({ readings }: StatsCardProps) {
  const scheme = useColorScheme();
  const C = Colors[scheme ?? "dark"];
  const stats = useMemo(() => computeStats(readings), [readings]);

  if (stats.total === 0) return null;

  return (
    <View style={[statsStyles.card, { backgroundColor: C.surface, borderColor: C.border }]}>
      <Text style={[statsStyles.cardTitle, { color: C.accent }]}>Journal Overview</Text>
      <View style={statsStyles.grid}>
        <View style={[statsStyles.cell, { borderColor: C.border }]}>
          <Text style={[statsStyles.cellValue, { color: C.text }]}>{stats.total}</Text>
          <Text style={[statsStyles.cellLabel, { color: C.textMuted }]}>Total Readings</Text>
        </View>
        <View style={[statsStyles.cell, { borderColor: C.border }]}>
          <Text style={[statsStyles.cellValue, { color: C.text }]}>{stats.uniqueHexagrams}</Text>
          <Text style={[statsStyles.cellLabel, { color: C.textMuted }]}>Unique Hexagrams</Text>
        </View>
        <View style={[statsStyles.cell, { borderColor: C.border }]}>
          <Text style={[statsStyles.cellValue, { color: C.text }]}>{stats.totalDays}</Text>
          <Text style={[statsStyles.cellLabel, { color: C.textMuted }]}>Days Consulted</Text>
        </View>
        <View style={[statsStyles.cell, { borderColor: C.border, borderRightWidth: 0 }]}>
          <Text style={[statsStyles.cellValue, { color: C.text }]}>
            {stats.topHex ? `${stats.topHex.count}×` : "—"}
          </Text>
          <Text style={[statsStyles.cellLabel, { color: C.textMuted }]} numberOfLines={1}>
            {stats.topHex ? stats.topHex.name : "Most Frequent"}
          </Text>
        </View>
      </View>
      {stats.topHex && stats.topHex.count > 1 && (
        <View style={[statsStyles.insight, { backgroundColor: C.accent + "14" }]}>
          <Feather name="trending-up" size={13} color={C.accent} />
          <Text style={[statsStyles.insightText, { color: C.textSecondary }]}>
            Hexagram {stats.topHex.name} has appeared{" "}
            <Text style={{ color: C.accent, fontFamily: "Inter_700Bold" }}>
              {stats.topHex.count} times
            </Text>{" "}
            — it may carry significance for you right now.
          </Text>
        </View>
      )}
    </View>
  );
}

export default function ReadingsScreen() {
  const insets = useSafeAreaInsets();
  const scheme = useColorScheme();
  const C = Colors[scheme ?? "dark"];
  const { savedReadings, deleteReading, clearAllReadings } = useIChing();
  const { T } = useTypography();

  const [filter, setFilter] = useState<FilterKey>("all");
  const [search, setSearch] = useState("");

  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const botPad = Platform.OS === "web" ? 34 : insets.bottom;

  const filtered = useMemo(
    () =>
      savedReadings.filter((r) => {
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
      }),
    [savedReadings, filter, search]
  );

  const listData = useMemo(
    () => buildListItems(filtered, filtered.length > 0),
    [filtered]
  );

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
        <Text style={[styles.title, { color: C.accent }, T.pageTitle]}>Saved Readings</Text>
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
      {savedReadings.length > 0 && (
        <PDFExportButton readings={savedReadings} label="Export Journal PDF" />
      )}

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
                T.pill,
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
      <Text style={[styles.emptyTitle, { color: C.text }, T.hexagramName]}>
        {search || filter !== "all" ? "No Matching Readings" : "No Saved Readings"}
      </Text>
      <Text style={[styles.emptyText, { color: C.textMuted }, T.emptyState]}>
        {search || filter !== "all"
          ? "Try adjusting your search or filter"
          : "Complete a divination and tap Save Reading to store it here"}
      </Text>
    </View>
  );

  const renderItem = ({ item }: { item: ListItem }) => {
    if (item.type === "stats") {
      return (
        <>
          <StatsCard readings={savedReadings} />
          <PatternInsights readings={savedReadings} />
        </>
      );
    }
    if (item.type === "header") {
      return (
        <View style={[styles.sectionHeader, { borderBottomColor: C.border }]}>
          <Text style={[styles.sectionTitle, { color: C.accent }, T.sectionLabel]}>{item.title}</Text>
          <View style={[styles.sectionBadge, { backgroundColor: C.accent + "22" }]}>
            <Text style={[styles.sectionBadgeText, { color: C.accent }]}>{item.count}</Text>
          </View>
        </View>
      );
    }
    return <ReadingCard reading={item.reading} onDelete={deleteReading} />;
  };

  return (
    <View style={[styles.root, { backgroundColor: C.background }]}>
      <BackgroundArt />
      <FlatList
        style={{ flex: 1 }}
        contentContainerStyle={[
          styles.content,
          { paddingBottom: botPad + 100 },
          filtered.length === 0 ? { flex: 1 } : undefined,
        ]}
        data={listData}
        keyExtractor={(item, i) =>
          item.type === "reading"
            ? item.reading.id
            : item.type === "header"
            ? `header-${item.title}`
            : `stats-${i}`
        }
        renderItem={renderItem}
        ListHeaderComponent={renderHeader}
        ListEmptyComponent={renderEmpty}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const statsStyles = StyleSheet.create({
  card: {
    borderRadius: 16,
    borderWidth: 1,
    overflow: "hidden",
    marginBottom: 16,
  },
  cardTitle: {
    fontFamily: "Inter_700Bold",
    fontSize: 13,
    textTransform: "uppercase",
    letterSpacing: 0.8,
    padding: 14,
    paddingBottom: 0,
  },
  grid: {
    flexDirection: "row",
    padding: 14,
    gap: 0,
  },
  cell: {
    flex: 1,
    alignItems: "center",
    borderRightWidth: 1,
    paddingHorizontal: 4,
    gap: 3,
  },
  cellValue: {
    fontFamily: "Inter_700Bold",
    fontSize: 20,
  },
  cellLabel: {
    fontFamily: "Inter_400Regular",
    fontSize: 10,
    textAlign: "center",
    lineHeight: 13,
  },
  insight: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 8,
    padding: 12,
    paddingTop: 10,
    marginHorizontal: 12,
    marginBottom: 12,
    borderRadius: 10,
  },
  insightText: {
    flex: 1,
    fontFamily: "Inter_400Regular",
    fontSize: 13,
    lineHeight: 18,
  },
});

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
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingVertical: 10,
    paddingHorizontal: 4,
    marginTop: 8,
    borderBottomWidth: 1,
    marginBottom: 8,
  },
  sectionTitle: {
    fontFamily: "Inter_700Bold",
    fontSize: 13,
    textTransform: "uppercase",
    letterSpacing: 0.6,
  },
  sectionBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  sectionBadgeText: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 11,
  },
  emptyContainer: {
    alignItems: "center",
    paddingTop: 60,
    gap: 14,
    paddingHorizontal: 20,
    flex: 1,
    justifyContent: "center",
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
