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
import {
  useTranslation,
  TRANSLATIONS,
  TranslationKey,
} from "@/context/TranslationContext";

interface TranslationSelectorProps {
  compact?: boolean;
}

export function TranslationSelector({ compact = false }: TranslationSelectorProps) {
  const scheme = useColorScheme();
  const C = Colors[scheme ?? "dark"];
  const { activeTranslation, setActiveTranslation, translationInfo } = useTranslation();
  const [modalVisible, setModalVisible] = useState(false);

  if (compact) {
    return (
      <View style={styles.pillRow}>
        {TRANSLATIONS.map((t) => (
          <Pressable
            key={t.key}
            style={[
              styles.pill,
              {
                backgroundColor:
                  activeTranslation === t.key ? C.accent + "22" : C.backgroundTertiary,
                borderColor:
                  activeTranslation === t.key ? C.accent : C.border,
              },
            ]}
            onPress={() => setActiveTranslation(t.key as TranslationKey)}
          >
            <Text
              style={[
                styles.pillText,
                { color: activeTranslation === t.key ? C.accent : C.textMuted },
              ]}
            >
              {t.label}
            </Text>
          </Pressable>
        ))}
      </View>
    );
  }

  return (
    <>
      <Pressable
        style={[styles.selectorBtn, { backgroundColor: C.surface, borderColor: C.border }]}
        onPress={() => setModalVisible(true)}
      >
        <View style={styles.selectorLeft}>
          <Feather name="book-open" size={14} color={C.accent} />
          <Text style={[styles.selectorLabel, { color: C.textMuted }]}>Translation</Text>
          <Text style={[styles.selectorValue, { color: C.text }]}>
            {translationInfo.label} · {translationInfo.author}
          </Text>
        </View>
        <Feather name="chevron-right" size={14} color={C.textMuted} />
      </Pressable>

      <Modal
        visible={modalVisible}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={[styles.modalContainer, { backgroundColor: C.background }]}>
          <View style={[styles.modalHeader, { borderBottomColor: C.border }]}>
            <Text style={[styles.modalTitle, { color: C.accent }]}>Classical Translations</Text>
            <Pressable onPress={() => setModalVisible(false)} hitSlop={12}>
              <Feather name="x" size={22} color={C.textMuted} />
            </Pressable>
          </View>

          <ScrollView contentContainerStyle={styles.modalContent}>
            <Text style={[styles.modalIntro, { color: C.textSecondary }]}>
              The I Ching has been translated into English by scholars across more than a century. Each brings a distinct voice and interpretive lens. Compare them to deepen your reading.
            </Text>

            {TRANSLATIONS.map((t) => {
              const active = activeTranslation === t.key;
              return (
                <Pressable
                  key={t.key}
                  style={[
                    styles.translationCard,
                    {
                      backgroundColor: active ? C.accent + "15" : C.surface,
                      borderColor: active ? C.accent : C.border,
                    },
                  ]}
                  onPress={() => {
                    setActiveTranslation(t.key as TranslationKey);
                    setModalVisible(false);
                  }}
                >
                  <View style={styles.cardHeader}>
                    <View>
                      <Text style={[styles.cardName, { color: active ? C.accent : C.text }]}>
                        {t.label}
                      </Text>
                      <Text style={[styles.cardAuthor, { color: C.textMuted }]}>
                        {t.author} · {t.year}
                      </Text>
                    </View>
                    {active && (
                      <View style={[styles.activeBadge, { backgroundColor: C.accent }]}>
                        <Feather name="check" size={12} color={C.background} />
                      </View>
                    )}
                  </View>
                  <Text style={[styles.cardDesc, { color: C.textSecondary }]}>
                    {t.description}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  pillRow: {
    flexDirection: "row",
    gap: 6,
  },
  pill: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
  },
  pillText: {
    fontSize: 12,
    fontWeight: "600",
  },
  selectorBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    marginTop: 10,
  },
  selectorLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    flex: 1,
  },
  selectorLabel: {
    fontSize: 12,
    fontWeight: "500",
  },
  selectorValue: {
    fontSize: 13,
    fontWeight: "600",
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
    fontSize: 14,
    lineHeight: 21,
    marginBottom: 8,
  },
  translationCard: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    gap: 8,
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  cardName: {
    fontSize: 17,
    fontWeight: "700",
    letterSpacing: 0.2,
  },
  cardAuthor: {
    fontSize: 12,
    marginTop: 2,
  },
  activeBadge: {
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
  },
  cardDesc: {
    fontSize: 13,
    lineHeight: 19,
  },
});
