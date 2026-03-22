import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import * as MediaLibrary from "expo-media-library";
import React, { useRef, useState } from "react";
import {
  Alert,
  Image,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  View,
  useColorScheme,
} from "react-native";
import { captureRef } from "react-native-view-shot";
import Colors from "@/constants/colors";
import { Reading } from "@/context/IChingContext";

const HEX_SYMBOL = (n: number) => String.fromCodePoint(0x4dbf + n);

interface Props {
  reading: Reading;
  visible: boolean;
  onClose: () => void;
  sourceImageUri?: string;
  sourceLabel?: string;
}

interface ExportCardProps {
  reading: Reading;
  sourceImageUri?: string;
  sourceLabel?: string;
}

function ExportCard({ reading, sourceImageUri, sourceLabel }: ExportCardProps) {
  const scheme = useColorScheme();
  const isDark = (scheme ?? "dark") === "dark";
  const bg = isDark ? "#0D0D0D" : "#FAF6EC";
  const cardBg = isDark ? "#1A1A1A" : "#FFFFFF";
  const gold = isDark ? "#C9A84C" : "#8B6914";
  const textPrimary = isDark ? "#F5EDD8" : "#0D0D0D";
  const textSecondary = isDark ? "#E8D9B8" : "#333333";
  const border = isDark ? "#333333" : "#DDD0B0";

  const date = new Date(reading.date).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  const methodLabel: Record<string, string> = {
    coin: "Coin Toss",
    fractal: "Fractal Oracle",
    photo: "Photo Analysis",
    manual: "Manual Cast",
  };

  return (
    <View style={[exportStyles.card, { backgroundColor: cardBg, borderColor: border }]}>
      <View style={[exportStyles.banner, { backgroundColor: gold + "22", borderBottomColor: border }]}>
        <Text style={[exportStyles.bannerText, { color: gold }]}>☰ Food4Thoth I Ching Oracle ☰</Text>
        <Text style={[exportStyles.dateText, { color: textSecondary }]}>
          {date} · {methodLabel[reading.method] ?? reading.method}
          {reading.moonEmoji ? `  ${reading.moonEmoji} ${reading.moonPhase ?? ""}` : ""}
          {reading.seasonEmoji ? `  ${reading.seasonEmoji} ${reading.season ?? ""}` : ""}
        </Text>
      </View>

      {sourceImageUri ? (
        <View style={[exportStyles.sourceSection, { borderBottomColor: border }]}>
          <Text style={[exportStyles.sourceLabel, { color: gold }]}>
            {sourceLabel ?? "SOURCE"}
          </Text>
          <Image
            source={{ uri: sourceImageUri }}
            style={exportStyles.sourceImage}
            resizeMode="cover"
          />
        </View>
      ) : null}

      <View style={exportStyles.main}>
        <Text style={[exportStyles.symbolBig, { color: gold }]}>
          {HEX_SYMBOL(reading.primaryHexagram.number)}
        </Text>
        <Text style={[exportStyles.hexNum, { color: gold + "99" }]}>
          Hexagram {reading.primaryHexagram.number}
        </Text>
        <Text style={[exportStyles.hexName, { color: textPrimary }]}>
          {reading.primaryHexagram.name}
        </Text>
        <Text style={[exportStyles.hexDesc, { color: textSecondary }]}>
          {reading.primaryHexagram.description}
        </Text>
      </View>

      {reading.primaryHexagram.judgement ? (
        <View style={[exportStyles.section, { borderTopColor: border }]}>
          <Text style={[exportStyles.label, { color: gold }]}>JUDGEMENT</Text>
          <Text style={[exportStyles.italicText, { color: textSecondary }]}>
            {reading.primaryHexagram.judgement}
          </Text>
        </View>
      ) : null}

      {reading.primaryHexagram.image ? (
        <View style={[exportStyles.section, { borderTopColor: border }]}>
          <Text style={[exportStyles.label, { color: gold }]}>THE IMAGE</Text>
          <Text style={[exportStyles.italicText, { color: textSecondary }]}>
            {reading.primaryHexagram.image}
          </Text>
        </View>
      ) : null}

      {reading.primaryHexagram.changingLines.length > 0 ? (
        <View style={[exportStyles.section, { borderTopColor: border }]}>
          <Text style={[exportStyles.label, { color: gold }]}>CHANGING LINES</Text>
          {reading.primaryHexagram.changingLines.map((cl) => (
            <Text key={cl.line} style={[exportStyles.changingLine, { color: textSecondary }]}>
              <Text style={{ color: gold + "CC" }}>Line {cl.line}: </Text>
              {cl.meaning}
            </Text>
          ))}
        </View>
      ) : null}

      {reading.changedHexagram ? (
        <View style={[exportStyles.section, { borderTopColor: border }]}>
          <Text style={[exportStyles.label, { color: gold }]}>TRANSFORMS TO</Text>
          <Text style={[exportStyles.changedLine, { color: textPrimary }]}>
            {HEX_SYMBOL(reading.changedHexagram.number)}{"  "}
            {reading.changedHexagram.number}. {reading.changedHexagram.name}
          </Text>
          {reading.changedHexagram.description ? (
            <Text style={[exportStyles.italicText, { color: textSecondary, marginTop: 4 }]}>
              {reading.changedHexagram.description}
            </Text>
          ) : null}
        </View>
      ) : null}

      {reading.note ? (
        <View style={[exportStyles.section, { borderTopColor: border }]}>
          <Text style={[exportStyles.label, { color: gold }]}>PERSONAL NOTE</Text>
          <Text style={[exportStyles.noteText, { color: textSecondary }]}>{reading.note}</Text>
        </View>
      ) : null}

      <View style={[exportStyles.footer, { borderTopColor: border }]}>
        <Text style={[exportStyles.footerText, { color: gold + "88" }]}>
          food4thoth.com · I Ching Oracle
        </Text>
      </View>
    </View>
  );
}

export function ReadingExportModal({ reading, visible, onClose, sourceImageUri, sourceLabel }: Props) {
  const scheme = useColorScheme();
  const C = Colors[scheme ?? "dark"];
  const viewRef = useRef<View>(null);
  const [saving, setSaving] = useState(false);

  const capture = async (): Promise<string | null> => {
    try {
      const uri = await captureRef(viewRef, { format: "jpg", quality: 0.95 });
      return uri;
    } catch (err) {
      console.warn("capture error", err);
      return null;
    }
  };

  const handleShare = async () => {
    setSaving(true);
    const uri = await capture();
    setSaving(false);
    if (!uri) {
      Alert.alert("Export Failed", "Could not capture the reading image.");
      return;
    }
    try {
      await Share.share({
        url: uri,
        title: `Hexagram ${reading.primaryHexagram.number}: ${reading.primaryHexagram.name}`,
      });
    } catch {}
    if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const handleSaveToPhotos = async () => {
    setSaving(true);
    const uri = await capture();
    if (!uri) {
      setSaving(false);
      Alert.alert("Export Failed", "Could not capture the reading image.");
      return;
    }
    const { status } = await MediaLibrary.requestPermissionsAsync();
    if (status !== "granted") {
      setSaving(false);
      Alert.alert("Permission Required", "Allow photo library access to save images.");
      return;
    }
    try {
      await MediaLibrary.saveToLibraryAsync(uri);
      setSaving(false);
      if (Platform.OS !== "web") Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      Alert.alert("Saved", "Reading card saved to your photo library.");
    } catch {
      setSaving(false);
      Alert.alert("Save Failed", "Could not save to photo library.");
    }
  };

  return (
    <Modal visible={visible} animationType="slide" presentationStyle="pageSheet" onRequestClose={onClose}>
      <View style={[styles.root, { backgroundColor: C.background }]}>
        <View style={[styles.header, { borderBottomColor: C.border }]}>
          <Text style={[styles.headerTitle, { color: C.text }]}>Export Reading</Text>
          <Pressable onPress={onClose} hitSlop={12}>
            <Feather name="x" size={22} color={C.textMuted} />
          </Pressable>
        </View>

        <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
          <Text style={[styles.hint, { color: C.textMuted }]}>
            Preview your reading card before saving or sharing.
          </Text>

          <View ref={viewRef} collapsable={false} style={styles.cardWrapper}>
            <ExportCard
              reading={reading}
              sourceImageUri={sourceImageUri}
              sourceLabel={sourceLabel}
            />
          </View>
        </ScrollView>

        <View style={[styles.actions, { borderTopColor: C.border }]}>
          {Platform.OS !== "web" && (
            <Pressable
              style={[styles.actionBtn, { backgroundColor: C.surface, borderColor: C.border }]}
              onPress={handleSaveToPhotos}
              disabled={saving}
            >
              <Feather name="image" size={18} color={C.accent} />
              <Text style={[styles.actionBtnText, { color: C.accent }]}>Save to Photos</Text>
            </Pressable>
          )}
          <Pressable
            style={[styles.actionBtnPrimary, { backgroundColor: C.accent }]}
            onPress={handleShare}
            disabled={saving}
          >
            <Feather name="share-2" size={18} color={C.background} />
            <Text style={[styles.actionBtnPrimaryText, { color: C.background }]}>
              {saving ? "Capturing…" : "Share Image"}
            </Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
  },
  headerTitle: { fontFamily: "Inter_700Bold", fontSize: 18 },
  scroll: { padding: 20, gap: 12 },
  hint: { fontFamily: "Inter_400Regular", fontSize: 14, textAlign: "center" },
  cardWrapper: { borderRadius: 20, overflow: "hidden" },
  actions: {
    flexDirection: "row",
    gap: 10,
    padding: 20,
    borderTopWidth: 1,
  },
  actionBtn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 14,
    borderRadius: 14,
    borderWidth: 1,
  },
  actionBtnText: { fontFamily: "Inter_600SemiBold", fontSize: 15 },
  actionBtnPrimary: {
    flex: 2,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 14,
    borderRadius: 14,
  },
  actionBtnPrimaryText: { fontFamily: "Inter_700Bold", fontSize: 15 },
});

const exportStyles = StyleSheet.create({
  card: {
    borderRadius: 20,
    borderWidth: 1,
    overflow: "hidden",
  },
  banner: {
    alignItems: "center",
    padding: 16,
    borderBottomWidth: 1,
    gap: 4,
  },
  bannerText: {
    fontFamily: "Inter_700Bold",
    fontSize: 13,
    letterSpacing: 1,
  },
  dateText: {
    fontFamily: "Inter_400Regular",
    fontSize: 12,
  },
  sourceSection: {
    borderBottomWidth: 1,
    overflow: "hidden",
    gap: 0,
  },
  sourceLabel: {
    fontFamily: "Inter_700Bold",
    fontSize: 10,
    letterSpacing: 1.2,
    textTransform: "uppercase",
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 6,
  },
  sourceImage: {
    width: "100%",
    height: 220,
  },
  main: {
    alignItems: "center",
    padding: 24,
    gap: 8,
  },
  symbolBig: {
    fontSize: 64,
    lineHeight: 76,
  },
  hexNum: {
    fontFamily: "Inter_400Regular",
    fontSize: 13,
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  hexName: {
    fontFamily: "Inter_700Bold",
    fontSize: 28,
    letterSpacing: -0.5,
    textAlign: "center",
  },
  hexDesc: {
    fontFamily: "Inter_400Regular",
    fontSize: 14,
    lineHeight: 22,
    textAlign: "center",
  },
  section: {
    borderTopWidth: 1,
    padding: 16,
    gap: 8,
  },
  label: {
    fontFamily: "Inter_700Bold",
    fontSize: 11,
    letterSpacing: 1.2,
    textTransform: "uppercase",
  },
  italicText: {
    fontFamily: "Inter_400Regular",
    fontSize: 13,
    lineHeight: 21,
    fontStyle: "italic",
  },
  changingLine: {
    fontFamily: "Inter_400Regular",
    fontSize: 13,
    lineHeight: 20,
  },
  changedLine: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 16,
  },
  noteText: {
    fontFamily: "Inter_400Regular",
    fontSize: 13,
    lineHeight: 20,
  },
  footer: {
    borderTopWidth: 1,
    padding: 12,
    alignItems: "center",
  },
  footerText: {
    fontFamily: "Inter_400Regular",
    fontSize: 11,
    letterSpacing: 0.5,
  },
});
