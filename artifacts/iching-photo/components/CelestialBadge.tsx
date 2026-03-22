import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { useColorScheme } from "react-native";
import Colors from "@/constants/colors";
import { Reading } from "@/context/IChingContext";

interface CelestialBadgeProps {
  reading: Pick<Reading, "moonPhase" | "moonEmoji" | "lunarDay" | "season" | "seasonEmoji" | "date">;
  compact?: boolean;
}

export function CelestialBadge({ reading, compact = false }: CelestialBadgeProps) {
  const scheme = useColorScheme();
  const C = Colors[scheme ?? "dark"];

  const date = new Date(reading.date);
  const dayOfWeek = date.toLocaleDateString("en-US", { weekday: "long" });

  if (!reading.moonPhase && !reading.season) return null;

  if (compact) {
    return (
      <View style={styles.compactRow}>
        {reading.moonEmoji ? (
          <View style={[styles.pill, { backgroundColor: C.backgroundTertiary, borderColor: C.border }]}>
            <Text style={[styles.pillText, { color: C.textMuted }]}>
              {reading.moonEmoji} {reading.moonPhase}
            </Text>
          </View>
        ) : null}
        {reading.seasonEmoji ? (
          <View style={[styles.pill, { backgroundColor: C.backgroundTertiary, borderColor: C.border }]}>
            <Text style={[styles.pillText, { color: C.textMuted }]}>
              {reading.seasonEmoji} {reading.season}
            </Text>
          </View>
        ) : null}
      </View>
    );
  }

  return (
    <View style={[styles.panel, { backgroundColor: C.backgroundTertiary, borderColor: C.border }]}>
      <View style={styles.row}>
        <View style={styles.item}>
          <Text style={[styles.emoji]}>{reading.moonEmoji ?? "🌙"}</Text>
          <View>
            <Text style={[styles.label, { color: C.textMuted }]}>Moon</Text>
            <Text style={[styles.value, { color: C.text }]}>{reading.moonPhase ?? "—"}</Text>
            {reading.lunarDay ? (
              <Text style={[styles.sub, { color: C.textMuted }]}>Day {reading.lunarDay}</Text>
            ) : null}
          </View>
        </View>

        <View style={[styles.divider, { backgroundColor: C.border }]} />

        <View style={styles.item}>
          <Text style={[styles.emoji]}>{reading.seasonEmoji ?? "🌿"}</Text>
          <View>
            <Text style={[styles.label, { color: C.textMuted }]}>Season</Text>
            <Text style={[styles.value, { color: C.text }]}>{reading.season ?? "—"}</Text>
            <Text style={[styles.sub, { color: C.textMuted }]}>{dayOfWeek}</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  panel: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 14,
    marginTop: 12,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  item: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  emoji: {
    fontSize: 24,
  },
  label: {
    fontSize: 11,
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 0.8,
    marginBottom: 2,
  },
  value: {
    fontSize: 13,
    fontWeight: "600",
  },
  sub: {
    fontSize: 11,
    marginTop: 1,
  },
  divider: {
    width: 1,
    height: 40,
  },
  compactRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
    marginTop: 8,
  },
  pill: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 20,
    borderWidth: 1,
  },
  pillText: {
    fontSize: 11,
    fontWeight: "500",
  },
});
