import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React, { useState } from "react";
import {
  Alert,
  Platform,
  Pressable,
  Share,
  StyleSheet,
  Text,
  TextInput,
  View,
  useColorScheme,
} from "react-native";
import Colors from "@/constants/colors";
import { HexagramDisplay } from "@/components/HexagramDisplay";
import { Reading, useIChing } from "@/context/IChingContext";
import { ReadingExportModal } from "@/components/ReadingExportModal";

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

function buildShareText(reading: Reading): string {
  const date = new Date(reading.date).toLocaleDateString("en-US", {
    month: "long", day: "numeric", year: "numeric",
  });
  let text = `🀿 I Ching Oracle — ${date}\n`;
  text += `Method: ${METHOD_LABELS[reading.method]}\n\n`;
  text += `Hexagram ${reading.primaryHexagram.number}: ${reading.primaryHexagram.name}\n`;
  if (reading.primaryHexagram.judgement) {
    text += `\nJudgement:\n${reading.primaryHexagram.judgement}\n`;
  }
  if (reading.primaryHexagram.image) {
    text += `\nImage:\n${reading.primaryHexagram.image}\n`;
  }
  if (reading.primaryHexagram.changingLines.length > 0) {
    text += `\nChanging Lines:\n`;
    reading.primaryHexagram.changingLines.forEach((cl) => {
      text += `  Line ${cl.line}: ${cl.meaning}\n`;
    });
  }
  if (reading.changedHexagram) {
    text += `\nTransforms To — Hexagram ${reading.changedHexagram.number}: ${reading.changedHexagram.name}\n`;
    if (reading.changedHexagram.judgement) {
      text += `${reading.changedHexagram.judgement}\n`;
    }
  }
  if (reading.note) {
    text += `\nPersonal Note:\n${reading.note}\n`;
  }
  text += `\n— Food4Thoth I Ching Oracle`;
  return text;
}

export function ReadingCard({
  reading,
  onDelete,
  compact = false,
}: ReadingCardProps) {
  const scheme = useColorScheme();
  const C = Colors[scheme ?? "dark"];
  const { updateReadingNote } = useIChing();
  const [expanded, setExpanded] = useState(false);
  const [editingNote, setEditingNote] = useState(false);
  const [noteText, setNoteText] = useState(reading.note ?? "");
  const [showExport, setShowExport] = useState(false);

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

  const handleShare = async () => {
    try {
      await Share.share({ message: buildShareText(reading) });
    } catch {}
  };

  const handleSaveNote = async () => {
    setEditingNote(false);
    await updateReadingNote(reading.id, noteText);
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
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
            changedLines={reading.changedHexagram?.lines}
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
            numberOfLines={compact ? 2 : 2}
          >
            {reading.primaryHexagram.description}
          </Text>
          <View style={styles.metaRow}>
            <Text style={[styles.date, { color: C.textMuted }]}>{dateStr}</Text>
            {reading.note ? (
              <View style={styles.noteIndicator}>
                <Feather name="edit-3" size={10} color={C.textMuted} />
              </View>
            ) : null}
          </View>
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

          {/* Judgement */}
          {reading.primaryHexagram.judgement && (
            <View style={styles.section}>
              <Text style={[styles.sectionLabel, { color: C.accent }]}>Judgement</Text>
              <Text style={[styles.classicText, { color: C.textSecondary }]}>
                {reading.primaryHexagram.judgement}
              </Text>
            </View>
          )}

          {/* Image */}
          {reading.primaryHexagram.image && (
            <View style={styles.section}>
              <Text style={[styles.sectionLabel, { color: C.accent }]}>The Image</Text>
              <Text style={[styles.classicText, { color: C.textSecondary }]}>
                {reading.primaryHexagram.image}
              </Text>
            </View>
          )}

          {/* Line texts */}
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

          {/* Changed hexagram */}
          {reading.changedHexagram && (
            <View style={styles.section}>
              <Text style={[styles.sectionLabel, { color: C.accent }]}>
                Transforms To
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
                  {reading.changedHexagram.judgement && (
                    <Text style={[styles.classicText, { color: C.textSecondary, marginTop: 4 }]}>
                      {reading.changedHexagram.judgement}
                    </Text>
                  )}
                </View>
              </View>
            </View>
          )}

          {/* Personal Note */}
          <View style={[styles.section, { borderTopColor: C.border }]}>
            <View style={styles.noteHeader}>
              <Text style={[styles.sectionLabel, { color: C.accent }]}>Personal Note</Text>
              {!editingNote && (
                <Pressable onPress={() => setEditingNote(true)} hitSlop={8}>
                  <Feather name="edit-2" size={13} color={C.textMuted} />
                </Pressable>
              )}
            </View>

            {editingNote ? (
              <View>
                <TextInput
                  style={[
                    styles.noteInput,
                    {
                      color: C.text,
                      borderColor: C.accent,
                      backgroundColor: C.background,
                    },
                  ]}
                  value={noteText}
                  onChangeText={setNoteText}
                  placeholder="What was on your mind…"
                  placeholderTextColor={C.textMuted}
                  multiline
                  autoFocus
                />
                <View style={styles.noteActions}>
                  <Pressable
                    style={[styles.noteSaveBtn, { backgroundColor: C.accent }]}
                    onPress={handleSaveNote}
                  >
                    <Text style={[styles.noteSaveTxt, { color: C.background }]}>Save Note</Text>
                  </Pressable>
                  <Pressable
                    onPress={() => { setEditingNote(false); setNoteText(reading.note ?? ""); }}
                    style={styles.noteCancelBtn}
                  >
                    <Text style={[styles.noteCancelTxt, { color: C.textMuted }]}>Cancel</Text>
                  </Pressable>
                </View>
              </View>
            ) : (
              <Pressable onPress={() => setEditingNote(true)}>
                <Text
                  style={[
                    styles.notePlaceholder,
                    noteText
                      ? { color: C.textSecondary }
                      : { color: C.textMuted, fontStyle: "italic" },
                  ]}
                >
                  {noteText || "Tap to add a note…"}
                </Text>
              </Pressable>
            )}
          </View>

          {/* Actions */}
          <View style={styles.actionRow}>
            <Pressable
              onPress={handleShare}
              style={[styles.actionBtn, { borderColor: C.border }]}
            >
              <Feather name="share-2" size={14} color={C.accent} />
              <Text style={[styles.actionBtnText, { color: C.accent }]}>Share</Text>
            </Pressable>

            <Pressable
              onPress={() => setShowExport(true)}
              style={[styles.actionBtn, { borderColor: C.border }]}
            >
              <Feather name="image" size={14} color={C.accent} />
              <Text style={[styles.actionBtnText, { color: C.accent }]}>Export</Text>
            </Pressable>

            {onDelete && (
              <Pressable
                onPress={handleDelete}
                style={[styles.actionBtn, { borderColor: C.danger }]}
              >
                <Feather name="trash-2" size={14} color={C.danger} />
                <Text style={[styles.actionBtnText, { color: C.danger }]}>Delete</Text>
              </Pressable>
            )}
          </View>
        </View>
      )}

      <ReadingExportModal
        reading={reading}
        visible={showExport}
        onClose={() => setShowExport(false)}
      />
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
    fontSize: 18,
    fontFamily: "CormorantGaramond_600SemiBold",
    letterSpacing: 0.3,
  },
  methodBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
  methodText: {
    fontSize: 10,
    fontFamily: "Cinzel_400Regular",
    letterSpacing: 1,
  },
  description: {
    fontSize: 14,
    lineHeight: 21,
    fontFamily: "Inter_400Regular",
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 2,
  },
  date: {
    fontSize: 11,
    fontFamily: "Inter_400Regular",
    letterSpacing: 0.2,
  },
  noteIndicator: {
    opacity: 0.7,
  },
  chevronRow: {
    paddingTop: 4,
  },
  expandedBody: {
    borderTopWidth: 1,
    padding: 18,
    gap: 18,
  },
  section: {
    gap: 10,
  },
  sectionLabel: {
    fontSize: 9,
    fontFamily: "Cinzel_400Regular",
    textTransform: "uppercase",
    letterSpacing: 2.5,
  },
  classicText: {
    fontSize: 17,
    lineHeight: 30,
    fontFamily: "CormorantGaramond_400Regular_Italic",
    letterSpacing: 0.2,
  },
  changingLine: {
    gap: 4,
  },
  lineNum: {
    fontSize: 10,
    fontFamily: "Cinzel_500Medium",
    letterSpacing: 0.8,
  },
  lineMeaning: {
    fontSize: 14,
    lineHeight: 22,
    fontFamily: "Inter_400Regular",
  },
  changedHexRow: {
    flexDirection: "row",
    gap: 14,
    alignItems: "flex-start",
  },
  changedHexInfo: {
    flex: 1,
    gap: 5,
  },
  noteHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  noteInput: {
    borderWidth: 1,
    borderRadius: 10,
    padding: 12,
    fontSize: 15,
    fontFamily: "Inter_400Regular",
    lineHeight: 22,
    minHeight: 80,
    textAlignVertical: "top",
  },
  noteActions: {
    flexDirection: "row",
    gap: 10,
    marginTop: 8,
  },
  noteSaveBtn: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 10,
  },
  noteSaveTxt: {
    fontSize: 11,
    fontFamily: "Cinzel_500Medium",
    letterSpacing: 1,
  },
  noteCancelBtn: {
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  noteCancelTxt: {
    fontSize: 13,
    fontFamily: "Inter_400Regular",
  },
  notePlaceholder: {
    fontSize: 15,
    fontFamily: "CormorantGaramond_400Regular_Italic",
    lineHeight: 24,
    letterSpacing: 0.1,
  },
  actionRow: {
    flexDirection: "row",
    gap: 10,
  },
  actionBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 10,
  },
  actionBtnText: {
    fontSize: 11,
    fontFamily: "Cinzel_400Regular",
    letterSpacing: 0.8,
  },
});
