import React, { useState } from "react";
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  Modal,
  ScrollView,
} from "react-native";
import { useColorScheme } from "react-native";
import Colors from "@/constants/colors";
import { Feather } from "@expo/vector-icons";
import { LineValue } from "@/context/IChingContext";
import { useIChing } from "@/context/IChingContext";
import { HexagramDisplay } from "@/components/HexagramDisplay";
import {
  getNuclearLines,
  getInverseLines,
  getComplementLines,
  getNuclearNumber,
  getInverseNumber,
  getComplementNumber,
} from "@/utils/hexagramRelations";

interface RelatedEntry {
  label: string;
  description: string;
  number: number | undefined;
  name: string | undefined;
  hexDesc: string | undefined;
  judgement: string | undefined;
  lines: LineValue[];
}

interface NuclearHexagramPanelProps {
  primaryLines: LineValue[];
}

export function NuclearHexagramPanel({ primaryLines }: NuclearHexagramPanelProps) {
  const scheme = useColorScheme();
  const C = Colors[scheme ?? "dark"];
  const { findHexagramByNumber } = useIChing();
  const [selectedEntry, setSelectedEntry] = useState<RelatedEntry | null>(null);

  const nuclearLines = getNuclearLines(primaryLines);
  const inverseLines = getInverseLines(primaryLines);
  const complementLines = getComplementLines(primaryLines);

  const nuclearNum = getNuclearNumber(primaryLines);
  const inverseNum = getInverseNumber(primaryLines);
  const complementNum = getComplementNumber(primaryLines);

  const nuclearHex = nuclearNum ? findHexagramByNumber(nuclearNum) : null;
  const inverseHex = inverseNum ? findHexagramByNumber(inverseNum) : null;
  const complementHex = complementNum ? findHexagramByNumber(complementNum) : null;

  const entries: RelatedEntry[] = [
    {
      label: "Nuclear",
      description: "The hidden core — lines 2–5 form an inner hexagram that reveals the root dynamic.",
      number: nuclearNum,
      name: nuclearHex?.name,
      hexDesc: nuclearHex?.description,
      judgement: nuclearHex?.judgement,
      lines: nuclearLines,
    },
    {
      label: "Inverse",
      description: "The same hexagram read upside-down — reveals the complementary situation from the other end.",
      number: inverseNum,
      name: inverseHex?.name,
      hexDesc: inverseHex?.description,
      judgement: inverseHex?.judgement,
      lines: inverseLines,
    },
    {
      label: "Complement",
      description: "Every line reversed — the polar opposite hexagram, the shadow of your current reading.",
      number: complementNum,
      name: complementHex?.name,
      hexDesc: complementHex?.description,
      judgement: complementHex?.judgement,
      lines: complementLines,
    },
  ];

  return (
    <>
      <View style={[styles.panel, { borderTopColor: C.border }]}>
        <Text style={[styles.panelTitle, { color: C.accent }]}>Related Hexagrams</Text>
        <Text style={[styles.panelSubtitle, { color: C.textMuted }]}>
          The traditional I Ching framework reveals three additional hexagrams within every reading.
        </Text>

        <View style={styles.row}>
          {entries.map((entry) => (
            <Pressable
              key={entry.label}
              style={[styles.card, { backgroundColor: C.surface, borderColor: C.border }]}
              onPress={() => entry.number ? setSelectedEntry(entry) : null}
            >
              <HexagramDisplay lines={entry.lines} size="sm" />
              <Text style={[styles.cardLabel, { color: C.textMuted }]}>{entry.label}</Text>
              {entry.number ? (
                <Text style={[styles.cardNum, { color: C.accent }]}>{entry.number}</Text>
              ) : null}
              {entry.name ? (
                <Text style={[styles.cardName, { color: C.text }]} numberOfLines={1}>
                  {entry.name}
                </Text>
              ) : null}
              <Feather name="info" size={12} color={C.textMuted} style={{ marginTop: 4 }} />
            </Pressable>
          ))}
        </View>
      </View>

      <Modal
        visible={!!selectedEntry}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setSelectedEntry(null)}
      >
        {selectedEntry && (
          <View style={[styles.modalContainer, { backgroundColor: C.background }]}>
            <View style={[styles.modalHeader, { borderBottomColor: C.border }]}>
              <Text style={[styles.modalTitle, { color: C.accent }]}>
                {selectedEntry.label} Hexagram
              </Text>
              <Pressable onPress={() => setSelectedEntry(null)} hitSlop={12}>
                <Feather name="x" size={22} color={C.textMuted} />
              </Pressable>
            </View>
            <ScrollView contentContainerStyle={styles.modalContent}>
              <Text style={[styles.modalIntro, { color: C.textSecondary }]}>
                {selectedEntry.description}
              </Text>

              <View style={styles.hexCenter}>
                <HexagramDisplay lines={selectedEntry.lines} size="lg" />
              </View>

              {selectedEntry.number && (
                <Text style={[styles.modalHexNum, { color: C.textMuted }]}>
                  Hexagram {selectedEntry.number}
                </Text>
              )}
              {selectedEntry.name && (
                <Text style={[styles.modalHexName, { color: C.accent }]}>
                  {selectedEntry.name}
                </Text>
              )}
              {selectedEntry.hexDesc && (
                <Text style={[styles.modalHexDesc, { color: C.textSecondary }]}>
                  {selectedEntry.hexDesc}
                </Text>
              )}
              {selectedEntry.judgement && (
                <View style={[styles.section, { borderTopColor: C.border }]}>
                  <Text style={[styles.sectionTitle, { color: C.accent }]}>Judgement</Text>
                  <Text style={[styles.sectionText, { color: C.textSecondary }]}>
                    {selectedEntry.judgement}
                  </Text>
                </View>
              )}
            </ScrollView>
          </View>
        )}
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  panel: {
    borderTopWidth: 1,
    paddingTop: 18,
    marginTop: 16,
    gap: 10,
  },
  panelTitle: {
    fontSize: 15,
    fontWeight: "700",
    letterSpacing: 0.3,
  },
  panelSubtitle: {
    fontSize: 12,
    lineHeight: 17,
  },
  row: {
    flexDirection: "row",
    gap: 8,
    marginTop: 4,
  },
  card: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 10,
    padding: 10,
    alignItems: "center",
    gap: 4,
  },
  cardLabel: {
    fontSize: 10,
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 0.8,
    marginTop: 4,
  },
  cardNum: {
    fontSize: 11,
    fontWeight: "700",
  },
  cardName: {
    fontSize: 11,
    fontWeight: "500",
    textAlign: "center",
  },
  modalContainer: {
    flex: 1,
  },
  modalHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "700",
    letterSpacing: 0.3,
  },
  modalContent: {
    padding: 20,
    gap: 12,
  },
  modalIntro: {
    fontSize: 13,
    lineHeight: 19,
    fontStyle: "italic",
  },
  hexCenter: {
    alignItems: "center",
    marginVertical: 16,
  },
  modalHexNum: {
    fontSize: 13,
    fontWeight: "500",
    textAlign: "center",
  },
  modalHexName: {
    fontSize: 24,
    fontWeight: "700",
    textAlign: "center",
    letterSpacing: 0.5,
  },
  modalHexDesc: {
    fontSize: 14,
    lineHeight: 21,
    textAlign: "center",
  },
  section: {
    borderTopWidth: 1,
    paddingTop: 14,
    gap: 8,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  sectionText: {
    fontSize: 14,
    lineHeight: 22,
    fontStyle: "italic",
  },
});
