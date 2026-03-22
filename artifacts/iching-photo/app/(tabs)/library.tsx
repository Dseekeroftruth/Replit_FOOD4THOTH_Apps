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
import { useTypography } from "@/context/TypographyContext";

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
  const { T } = useTypography();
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
          <Text style={[styles.name, { color: C.text }, T.hexagramName]}>{entry.name}</Text>
          <Text style={[styles.desc, { color: C.textSecondary }, T.bodySmall]} numberOfLines={2}>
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
              <Text style={[styles.sectionTitle, { color: C.accent }, T.sectionLabel]}>Judgement</Text>
              <Text style={[styles.classicText, { color: C.textSecondary }, T.oracleText]}>
                {entry.judgement}
              </Text>
            </View>
          ) : null}

          {entry.image ? (
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: C.accent }, T.sectionLabel]}>The Image</Text>
              <Text style={[styles.classicText, { color: C.textSecondary }, T.oracleText]}>
                {entry.image}
              </Text>
            </View>
          ) : null}

          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: C.accent }, T.sectionLabel]}>The Lines</Text>
            {[1, 2, 3, 4, 5, 6].map((ln) => (
              <View key={ln} style={styles.lineItem}>
                <View style={[styles.lineBadge, { backgroundColor: C.accent + "22" }]}>
                  <Text style={[styles.lineBadgeText, { color: C.accent }]}>{ln}</Text>
                </View>
                <Text style={[styles.lineText, { color: C.textSecondary }, T.changingLineMeaning]}>
                  {lines[String(ln)] ?? ""}
                </Text>
              </View>
            ))}
          </View>

          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: C.accent }, T.sectionLabel]}>Changing Lines</Text>
            {[1, 2, 3, 4, 5, 6].map((ln) => (
              <View key={ln} style={styles.lineItem}>
                <View style={[styles.lineBadge, { backgroundColor: C.accentLight + "22" }]}>
                  <Text style={[styles.lineBadgeText, { color: C.accentLight }]}>{ln}</Text>
                </View>
                <Text style={[styles.lineText, { color: C.textSecondary }, T.changingLineMeaning]}>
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
  const { T } = useTypography();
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
      <Text style={[styles.title, { color: C.accent }, T.pageTitle]}>Hexagram Library</Text>
      <Text style={[styles.subtitle, { color: C.textMuted }, T.pageSubtitle]}>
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
    fontSize: 30,
    fontWeight: "700",
    fontFamily: "Inter_700Bold",
    letterSpacing: -0.5,
    textAlign: "center",
  },
  subtitle: {
    fontFamily: "Inter_400Regular",
    fontSize: 14,
    textAlign: "center",
    marginTop: -4,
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
    fontSize: 22,
    lineHeight: 26,
    fontFamily: "Inter_400Regular",
  },
  num: {
    fontSize: 10,
    fontFamily: "Inter_500Medium",
  },
  rowInfo: {
    flex: 1,
    gap: 3,
  },
  name: {
    fontFamily: "Inter_700Bold",
    fontSize: 15,
  },
  desc: {
    fontFamily: "Inter_400Regular",
    fontSize: 13,
    lineHeight: 18,
  },
  body: {
    borderTopWidth: 1,
    padding: 16,
    gap: 16,
  },
  section: {
    gap: 8,
  },
  sectionTitle: {
    fontFamily: "Inter_700Bold",
    fontSize: 12,
    textTransform: "uppercase",
    letterSpacing: 0.9,
  },
  classicText: {
    fontFamily: "Inter_400Regular",
    fontSize: 14,
    lineHeight: 22,
    fontStyle: "italic",
  },
  lineItem: {
    flexDirection: "row",
    gap: 10,
    alignItems: "flex-start",
    paddingVertical: 3,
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
    fontSize: 11,
    fontFamily: "Inter_700Bold",
  },
  lineText: {
    flex: 1,
    fontFamily: "Inter_400Regular",
    fontSize: 13,
    lineHeight: 19,
  },
});
