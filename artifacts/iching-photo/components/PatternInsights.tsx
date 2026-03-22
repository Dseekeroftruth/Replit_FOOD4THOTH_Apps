import React, { useMemo } from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { useColorScheme } from "react-native";
import Colors from "@/constants/colors";
import { Reading } from "@/context/IChingContext";
import { Feather } from "@expo/vector-icons";

interface PatternInsightsProps {
  readings: Reading[];
}

interface HexCount {
  number: number;
  name: string;
  count: number;
}

interface SeasonCount {
  season: string;
  emoji: string;
  count: number;
}

interface MoonCount {
  phase: string;
  emoji: string;
  count: number;
}

function getWeekLabel(date: Date): string {
  const now = new Date();
  const startOfWeek = new Date(now);
  startOfWeek.setDate(now.getDate() - now.getDay());
  startOfWeek.setHours(0, 0, 0, 0);
  const startOfLastWeek = new Date(startOfWeek);
  startOfLastWeek.setDate(startOfWeek.getDate() - 7);

  if (date >= startOfWeek) return "This Week";
  if (date >= startOfLastWeek) return "Last Week";
  return null as unknown as string;
}

export function PatternInsights({ readings }: PatternInsightsProps) {
  const scheme = useColorScheme();
  const C = Colors[scheme ?? "dark"];

  const insights = useMemo(() => {
    if (readings.length === 0) return null;

    const now = new Date();
    const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
    const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

    const recentReadings = readings.filter(
      (r) => new Date(r.date) >= thirtyDaysAgo
    );
    const thisWeek = readings.filter((r) => new Date(r.date) >= sevenDaysAgo);

    const hexCounts: Record<number, HexCount> = {};
    for (const r of readings) {
      const n = r.primaryHexagram.number;
      if (!hexCounts[n]) {
        hexCounts[n] = { number: n, name: r.primaryHexagram.name, count: 0 };
      }
      hexCounts[n].count++;
    }
    const topHexagrams = Object.values(hexCounts)
      .sort((a, b) => b.count - a.count)
      .slice(0, 3);

    const seasonCounts: Record<string, SeasonCount> = {};
    for (const r of readings) {
      if (!r.season) continue;
      if (!seasonCounts[r.season]) {
        seasonCounts[r.season] = {
          season: r.season,
          emoji: r.seasonEmoji ?? "🌿",
          count: 0,
        };
      }
      seasonCounts[r.season].count++;
    }
    const topSeason = Object.values(seasonCounts).sort(
      (a, b) => b.count - a.count
    )[0];

    const moonCounts: Record<string, MoonCount> = {};
    for (const r of readings) {
      if (!r.moonPhase) continue;
      if (!moonCounts[r.moonPhase]) {
        moonCounts[r.moonPhase] = {
          phase: r.moonPhase,
          emoji: r.moonEmoji ?? "🌙",
          count: 0,
        };
      }
      moonCounts[r.moonPhase].count++;
    }
    const topMoon = Object.values(moonCounts).sort(
      (a, b) => b.count - a.count
    )[0];

    const methodCounts: Record<string, number> = {};
    for (const r of readings) {
      methodCounts[r.method] = (methodCounts[r.method] ?? 0) + 1;
    }
    const methodLabels: Record<string, string> = {
      coin: "Coin Toss",
      manual: "Manual",
      fractal: "Fractal",
      photo: "Photo",
    };
    const topMethod = Object.entries(methodCounts).sort(
      ([, a], [, b]) => b - a
    )[0];

    const changingLineFreq: Record<number, number> = {};
    for (const r of readings) {
      for (const cl of r.primaryHexagram.changingLines) {
        changingLineFreq[cl.line] = (changingLineFreq[cl.line] ?? 0) + 1;
      }
    }
    const topLine = Object.entries(changingLineFreq).sort(
      ([, a], [, b]) => b - a
    )[0];

    const uniqueHexagrams = new Set(
      readings.map((r) => r.primaryHexagram.number)
    ).size;
    const hasChangingLines = readings.filter(
      (r) => r.primaryHexagram.changingLines.length > 0
    ).length;
    const changingRatio = Math.round(
      (hasChangingLines / readings.length) * 100
    );

    return {
      totalReadings: readings.length,
      thisWeek: thisWeek.length,
      recentCount: recentReadings.length,
      uniqueHexagrams,
      topHexagrams,
      topSeason,
      topMoon,
      topMethod,
      topLine,
      changingRatio,
    };
  }, [readings]);

  if (!insights || readings.length < 2) return null;

  return (
    <View style={[styles.container, { backgroundColor: C.surface, borderColor: C.border }]}>
      <View style={styles.header}>
        <Feather name="activity" size={15} color={C.accent} />
        <Text style={[styles.title, { color: C.accent }]}>Life Patterns</Text>
      </View>

      <View style={styles.statsRow}>
        <View style={[styles.statBox, { backgroundColor: C.backgroundTertiary }]}>
          <Text style={[styles.statNum, { color: C.accent }]}>{insights.totalReadings}</Text>
          <Text style={[styles.statLabel, { color: C.textMuted }]}>Total</Text>
        </View>
        <View style={[styles.statBox, { backgroundColor: C.backgroundTertiary }]}>
          <Text style={[styles.statNum, { color: C.accent }]}>{insights.uniqueHexagrams}</Text>
          <Text style={[styles.statLabel, { color: C.textMuted }]}>Unique</Text>
        </View>
        <View style={[styles.statBox, { backgroundColor: C.backgroundTertiary }]}>
          <Text style={[styles.statNum, { color: C.accent }]}>{insights.thisWeek}</Text>
          <Text style={[styles.statLabel, { color: C.textMuted }]}>This Week</Text>
        </View>
        <View style={[styles.statBox, { backgroundColor: C.backgroundTertiary }]}>
          <Text style={[styles.statNum, { color: C.accent }]}>{insights.changingRatio}%</Text>
          <Text style={[styles.statLabel, { color: C.textMuted }]}>Changing</Text>
        </View>
      </View>

      {insights.topHexagrams.length > 0 && (
        <View style={[styles.section, { borderTopColor: C.border }]}>
          <Text style={[styles.sectionTitle, { color: C.textMuted }]}>Most Visited</Text>
          {insights.topHexagrams.map((h) => (
            <View key={h.number} style={styles.hexRow}>
              <View style={[styles.hexBadge, { backgroundColor: C.accent + "22" }]}>
                <Text style={[styles.hexBadgeNum, { color: C.accent }]}>{h.number}</Text>
              </View>
              <Text style={[styles.hexName, { color: C.text }]} numberOfLines={1}>
                {h.name}
              </Text>
              <View style={styles.hexBarWrap}>
                <View
                  style={[
                    styles.hexBar,
                    {
                      backgroundColor: C.accent + "44",
                      width: `${Math.min(100, (h.count / insights.topHexagrams[0].count) * 100)}%`,
                    },
                  ]}
                />
              </View>
              <Text style={[styles.hexCount, { color: C.textMuted }]}>{h.count}×</Text>
            </View>
          ))}
        </View>
      )}

      <View style={[styles.insightsRow, { borderTopColor: C.border }]}>
        {insights.topMoon && (
          <View style={[styles.insightPill, { backgroundColor: C.backgroundTertiary, borderColor: C.border }]}>
            <Text style={styles.insightEmoji}>{insights.topMoon.emoji}</Text>
            <View>
              <Text style={[styles.insightLabel, { color: C.textMuted }]}>Favored Moon</Text>
              <Text style={[styles.insightValue, { color: C.text }]}>{insights.topMoon.phase}</Text>
            </View>
          </View>
        )}
        {insights.topSeason && (
          <View style={[styles.insightPill, { backgroundColor: C.backgroundTertiary, borderColor: C.border }]}>
            <Text style={styles.insightEmoji}>{insights.topSeason.emoji}</Text>
            <View>
              <Text style={[styles.insightLabel, { color: C.textMuted }]}>Favored Season</Text>
              <Text style={[styles.insightValue, { color: C.text }]}>{insights.topSeason.season}</Text>
            </View>
          </View>
        )}
      </View>

      {insights.topMethod && (
        <View style={[styles.methodRow, { borderTopColor: C.border }]}>
          <Text style={[styles.methodLabel, { color: C.textMuted }]}>
            Your most-used method is{" "}
            <Text style={{ color: C.accent, fontWeight: "700" }}>
              {({ coin: "Coin Toss", manual: "Manual Input", fractal: "Fractal Oracle", photo: "Photo Oracle" } as Record<string, string>)[insights.topMethod[0]] ?? insights.topMethod[0]}
            </Text>
            {insights.topLine
              ? `, and Line ${insights.topLine[0]} changes most often in your readings.`
              : "."}
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 16,
    marginBottom: 16,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    marginBottom: 14,
  },
  title: {
    fontSize: 15,
    fontWeight: "700",
    letterSpacing: 0.3,
  },
  statsRow: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 14,
  },
  statBox: {
    flex: 1,
    borderRadius: 8,
    padding: 10,
    alignItems: "center",
    gap: 3,
  },
  statNum: {
    fontSize: 20,
    fontWeight: "800",
    letterSpacing: -0.5,
  },
  statLabel: {
    fontSize: 10,
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  section: {
    borderTopWidth: 1,
    paddingTop: 12,
    marginTop: 2,
    gap: 8,
  },
  sectionTitle: {
    fontSize: 11,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 0.8,
    marginBottom: 4,
  },
  hexRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  hexBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  hexBadgeNum: {
    fontSize: 11,
    fontWeight: "700",
  },
  hexName: {
    fontSize: 13,
    fontWeight: "500",
    width: 90,
  },
  hexBarWrap: {
    flex: 1,
    height: 4,
    backgroundColor: "transparent",
    borderRadius: 2,
    overflow: "hidden",
  },
  hexBar: {
    height: "100%",
    borderRadius: 2,
  },
  hexCount: {
    fontSize: 12,
    fontWeight: "600",
    width: 26,
    textAlign: "right",
  },
  insightsRow: {
    flexDirection: "row",
    gap: 8,
    borderTopWidth: 1,
    paddingTop: 12,
    marginTop: 2,
  },
  insightPill: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    padding: 10,
    borderRadius: 10,
    borderWidth: 1,
  },
  insightEmoji: {
    fontSize: 20,
  },
  insightLabel: {
    fontSize: 10,
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  insightValue: {
    fontSize: 12,
    fontWeight: "600",
    marginTop: 2,
  },
  methodRow: {
    borderTopWidth: 1,
    paddingTop: 12,
    marginTop: 2,
  },
  methodLabel: {
    fontSize: 13,
    lineHeight: 19,
  },
});
