import { Feather } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useColorScheme,
} from "react-native";
import Colors from "@/constants/colors";
import { HexagramDisplay } from "@/components/HexagramDisplay";
import { Reading } from "@/context/IChingContext";

const METHOD_LABELS: Record<Reading["method"], string> = {
  coin: "Coin Toss",
  manual: "Manual",
  fractal: "Fractal",
  photo: "Photo",
};

interface ReadingCardProps {
  reading: Reading;
  onDelete?: (id: string) => void;
  compact?: boolean;
}

export function ReadingCard({
  reading,
  onDelete,
  compact = false,
}: ReadingCardProps) {
  const scheme = useColorScheme();
  const C = Colors[scheme ?? "dark"];
  const [expanded, setExpanded] = useState(false);

  const dateStr = new Date(reading.date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });

  const handleDelete = () => {
    Alert.alert(
      "Delete Reading",
      "Remove this reading from your saved collection?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => onDelete?.(reading.id),
        },
      ]
    );
  };

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: C.cardBackground,
          borderColor: C.border,
        },
      ]}
    >
      <Pressable onPress={() => setExpanded(!expanded)} style={styles.header}>
        <View style={styles.hexDisplay}>
          <HexagramDisplay
            lines={reading.primaryHexagram.lines}
            changedLines={
              reading.changedHexagram?.lines
            }
            size="sm"
          />
        </View>

        <View style={styles.headerInfo}>
          <View style={styles.titleRow}>
            <Text
              style={[styles.hexName, { color: C.accent }]}
              numberOfLines={1}
            >
              {reading.primaryHexagram.number}. {reading.primaryHexagram.name}
            </Text>
            <View
              style={[styles.methodBadge, { backgroundColor: C.backgroundTertiary }]}
            >
              <Text style={[styles.methodText, { color: C.textMuted }]}>
                {METHOD_LABELS[reading.method]}
              </Text>
            </View>
          </View>

          <Text
            style={[styles.description, { color: C.textSecondary }]}
            numberOfLines={compact ? 2 : 3}
          >
            {reading.primaryHexagram.description}
          </Text>
          <Text style={[styles.date, { color: C.textMuted }]}>{dateStr}</Text>
        </View>

        <View style={styles.chevronRow}>
          <Feather
            name={expanded ? "chevron-up" : "chevron-down"}
            size={18}
            color={C.textMuted}
          />
        </View>
      </Pressable>

      {expanded && (
        <View style={[styles.expandedBody, { borderTopColor: C.border }]}>
          {reading.primaryHexagram.changingLines.length > 0 && (
            <View style={styles.section}>
              <Text style={[styles.sectionLabel, { color: C.accent }]}>
                Changing Lines
              </Text>
              {reading.primaryHexagram.changingLines.map((cl) => (
                <View key={cl.line} style={styles.changingLine}>
                  <Text style={[styles.lineNum, { color: C.accentLight }]}>
                    Line {cl.line}
                  </Text>
                  <Text style={[styles.lineMeaning, { color: C.textSecondary }]}>
                    {cl.meaning}
                  </Text>
                </View>
              ))}
            </View>
          )}

          {reading.changedHexagram && (
            <View style={styles.section}>
              <Text style={[styles.sectionLabel, { color: C.accent }]}>
                Changed Hexagram
              </Text>
              <View style={styles.changedHexRow}>
                <HexagramDisplay
                  lines={reading.changedHexagram.lines}
                  size="sm"
                />
                <View style={styles.changedHexInfo}>
                  <Text style={[styles.hexName, { color: C.text }]}>
                    {reading.changedHexagram.number}. {reading.changedHexagram.name}
                  </Text>
                  <Text style={[styles.description, { color: C.textSecondary }]}>
                    {reading.changedHexagram.description}
                  </Text>
                </View>
              </View>
            </View>
          )}

          {onDelete && (
            <Pressable
              onPress={handleDelete}
              style={({ pressed }) => [
                styles.deleteBtn,
                {
                  opacity: pressed ? 0.7 : 1,
                  borderColor: C.danger,
                },
              ]}
            >
              <Feather name="trash-2" size={14} color={C.danger} />
              <Text style={[styles.deleteBtnText, { color: C.danger }]}>
                Delete Reading
              </Text>
            </Pressable>
          )}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 12,
    overflow: "hidden",
  },
  header: {
    flexDirection: "row",
    alignItems: "flex-start",
    padding: 16,
    gap: 14,
  },
  hexDisplay: {
    paddingTop: 2,
  },
  headerInfo: {
    flex: 1,
    gap: 4,
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    flexWrap: "wrap",
  },
  hexName: {
    fontSize: 15,
    fontWeight: "700",
    fontFamily: "Inter_700Bold",
  },
  methodBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
  methodText: {
    fontSize: 11,
    fontFamily: "Inter_500Medium",
  },
  description: {
    fontSize: 13,
    lineHeight: 18,
    fontFamily: "Inter_400Regular",
  },
  date: {
    fontSize: 11,
    fontFamily: "Inter_400Regular",
    marginTop: 2,
  },
  chevronRow: {
    paddingTop: 4,
  },
  expandedBody: {
    borderTopWidth: 1,
    padding: 16,
    gap: 16,
  },
  section: {
    gap: 8,
  },
  sectionLabel: {
    fontSize: 13,
    fontWeight: "700",
    fontFamily: "Inter_700Bold",
    textTransform: "uppercase",
    letterSpacing: 0.8,
  },
  changingLine: {
    gap: 2,
  },
  lineNum: {
    fontSize: 12,
    fontWeight: "600",
    fontFamily: "Inter_600SemiBold",
  },
  lineMeaning: {
    fontSize: 13,
    lineHeight: 18,
    fontFamily: "Inter_400Regular",
  },
  changedHexRow: {
    flexDirection: "row",
    gap: 14,
    alignItems: "flex-start",
  },
  changedHexInfo: {
    flex: 1,
    gap: 4,
  },
  deleteBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    alignSelf: "flex-start",
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  deleteBtnText: {
    fontSize: 13,
    fontFamily: "Inter_500Medium",
  },
});
