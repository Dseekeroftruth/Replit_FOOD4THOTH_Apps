import { Feather } from "@expo/vector-icons";
import React, { useMemo, useState } from "react";
import {
  FlatList,
  LayoutAnimation,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  UIManager,
  View,
  useColorScheme,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Colors from "@/constants/colors";
import { BackgroundArt } from "@/components/BackgroundArt";
import { HexagramEntry, useIChing } from "@/context/IChingContext";

if (Platform.OS === "android" && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

function hexSymbol(n: number): string {
  return String.fromCodePoint(0x4dbf + n);
}

interface HexRowProps {
  entry: HexagramEntry;
}

function HexRow({ entry }: HexRowProps) {
  const scheme = useColorScheme();
  const C = Colors[scheme ?? "dark"];
  const [expanded, setExpanded] = useState(false);

  const toggle = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpanded((v) => !v);
  };

  const lines = entry.lines as Record<string, string>;
  const changingLines = entry.changingLines as Record<string, string>;

  return (
    <View style={[styles.card, { backgroundColor: C.surface, borderColor: C.border }]}>
      <Pressable style={styles.row} onPress={toggle}>
        <View style={[styles.symbolWrap, { backgroundColor: C.accent + "18" }]}>
          <Text style={[styles.symbol, { color: C.accent }]}>{hexSymbol(entry.number)}</Text>
          <Text style={[styles.num, { color: C.textMuted }]}>{entry.number}</Text>
        </View>
        <View style={styles.rowInfo}>
          <Text style={[styles.name, { color: C.text }]}>{entry.name}</Text>
          <Text style={[styles.desc, { color: C.textSecondary }]} numberOfLines={2}>
            {entry.description}
          </Text>
        </View>
        <Feather
          name={expanded ? "chevron-up" : "chevron-down"}
          size={18}
          color={C.textMuted}
        />
      </Pressable>

      {expanded && (
        <View style={[styles.body, { borderTopColor: C.border }]}>
          {entry.judgement ? (
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: C.accent }]}>Judgement</Text>
              <Text style={[styles.classicText, { color: C.textSecondary }]}>
                {entry.judgement}
              </Text>
            </View>
          ) : null}

          {entry.image ? (
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: C.accent }]}>The Image</Text>
              <Text style={[styles.classicText, { color: C.textSecondary }]}>
                {entry.image}
              </Text>
            </View>
          ) : null}

          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: C.accent }]}>The Lines</Text>
            {[1, 2, 3, 4, 5, 6].map((ln) => (
              <View key={ln} style={styles.lineItem}>
                <View style={[styles.lineBadge, { backgroundColor: C.accent + "22" }]}>
                  <Text style={[styles.lineBadgeText, { color: C.accent }]}>{ln}</Text>
                </View>
                <Text style={[styles.lineText, { color: C.textSecondary }]}>
                  {lines[String(ln)] ?? ""}
                </Text>
              </View>
            ))}
          </View>

          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: C.accent }]}>Changing Lines</Text>
            {[1, 2, 3, 4, 5, 6].map((ln) => (
              <View key={ln} style={styles.lineItem}>
                <View style={[styles.lineBadge, { backgroundColor: C.accentLight + "22" }]}>
                  <Text style={[styles.lineBadgeText, { color: C.accentLight }]}>{ln}</Text>
                </View>
                <Text style={[styles.lineText, { color: C.textSecondary }]}>
                  {changingLines[String(ln)] ?? ""}
                </Text>
              </View>
            ))}
          </View>
        </View>
      )}
    </View>
  );
}

export default function LibraryScreen() {
  const insets = useSafeAreaInsets();
  const scheme = useColorScheme();
  const C = Colors[scheme ?? "dark"];
  const { hexagramData } = useIChing();
  const [search, setSearch] = useState("");

  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const botPad = Platform.OS === "web" ? 34 : insets.bottom;

  const sorted = useMemo(
    () => [...hexagramData].sort((a, b) => a.number - b.number),
    [hexagramData]
  );

  const filtered = useMemo(() => {
    if (!search.trim()) return sorted;
    const q = search.toLowerCase();
    return sorted.filter(
      (h) =>
        h.name.toLowerCase().includes(q) ||
        h.description.toLowerCase().includes(q) ||
        String(h.number).includes(q) ||
        (h.judgement?.toLowerCase().includes(q) ?? false)
    );
  }, [sorted, search]);

  const renderHeader = () => (
    <View style={[styles.header, { paddingTop: topPad + 16 }]}>
      <Text style={[styles.title, { color: C.accent }]}>Hexagram Library</Text>
      <Text style={[styles.subtitle, { color: C.textMuted }]}>
        All 64 hexagrams · Full classical texts
      </Text>
      <View style={[styles.searchBox, { backgroundColor: C.surface, borderColor: C.border }]}>
        <Feather name="search" size={16} color={C.textMuted} />
        <TextInput
          placeholder="Search by name, number, or keyword…"
          placeholderTextColor={C.textMuted}
          value={search}
          onChangeText={setSearch}
          style={[styles.searchInput, { color: C.text }]}
        />
        {search.length > 0 && (
          <Pressable onPress={() => setSearch("")} hitSlop={8}>
            <Feather name="x" size={14} color={C.textMuted} />
          </Pressable>
        )}
      </View>
      <Text style={[styles.resultCount, { color: C.textMuted }]}>
        {filtered.length} hexagram{filtered.length !== 1 ? "s" : ""}
        {search ? " matching" : " total"}
      </Text>
    </View>
  );

  return (
    <View style={[styles.root, { backgroundColor: C.background }]}>
      <BackgroundArt />
      <FlatList
        style={{ flex: 1 }}
        contentContainerStyle={[styles.content, { paddingBottom: botPad + 100 }]}
      data={filtered}
      keyExtractor={(item) => String(item.number)}
      renderItem={({ item }) => <HexRow entry={item} />}
      ListHeaderComponent={renderHeader}
      showsVerticalScrollIndicator={false}
      initialNumToRender={12}
      maxToRenderPerBatch={8}
    />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  content: { paddingHorizontal: 16 },
  header: {
    gap: 10,
    paddingBottom: 16,
  },
  title: {
    fontSize: 38,
    fontFamily: "CormorantGaramond_700Bold",
    letterSpacing: 1.5,
    lineHeight: 44,
    textAlign: "center",
  },
  subtitle: {
    fontFamily: "Cinzel_400Regular",
    fontSize: 9,
    textAlign: "center",
    marginTop: -4,
    letterSpacing: 3,
    textTransform: "uppercase",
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
  resultCount: {
    fontFamily: "Inter_400Regular",
    fontSize: 13,
    textAlign: "center",
  },
  card: {
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: 8,
    overflow: "hidden",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    gap: 12,
  },
  symbolWrap: {
    width: 52,
    height: 52,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    gap: 2,
  },
  symbol: {
    fontSize: 24,
    lineHeight: 28,
    fontFamily: "CormorantGaramond_400Regular",
  },
  num: {
    fontSize: 10,
    fontFamily: "Cinzel_400Regular",
    letterSpacing: 0.5,
  },
  rowInfo: {
    flex: 1,
    gap: 4,
  },
  name: {
    fontFamily: "CormorantGaramond_600SemiBold",
    fontSize: 18,
    letterSpacing: 0.3,
  },
  desc: {
    fontFamily: "Inter_400Regular",
    fontSize: 13,
    lineHeight: 19,
  },
  body: {
    borderTopWidth: 1,
    padding: 18,
    gap: 18,
  },
  section: {
    gap: 10,
  },
  sectionTitle: {
    fontFamily: "Cinzel_400Regular",
    fontSize: 9,
    textTransform: "uppercase",
    letterSpacing: 2.5,
  },
  classicText: {
    fontFamily: "CormorantGaramond_400Regular_Italic",
    fontSize: 17,
    lineHeight: 30,
    letterSpacing: 0.2,
  },
  lineItem: {
    flexDirection: "row",
    gap: 10,
    alignItems: "flex-start",
    paddingVertical: 4,
  },
  lineBadge: {
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    marginTop: 1,
  },
  lineBadgeText: {
    fontSize: 10,
    fontFamily: "Cinzel_700Bold",
  },
  lineText: {
    flex: 1,
    fontFamily: "Inter_400Regular",
    fontSize: 13,
    lineHeight: 21,
  },
});
