import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React, { useRef, useState } from "react";
import {
  Dimensions,
  Platform,
  Pressable,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  View,
  useColorScheme,
} from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withSequence,
  withTiming,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Colors from "@/constants/colors";
import { BackgroundArt } from "@/components/BackgroundArt";
import { OracleAnimation } from "@/components/OracleAnimation";
import { AnimationToggle } from "@/components/AnimationToggle";
import { HexagramDisplay } from "@/components/HexagramDisplay";
import { useIChing, LineValue } from "@/context/IChingContext";

const { width: SCREEN_W } = Dimensions.get("window");
const IS_TABLET = Platform.isPad || SCREEN_W >= 768;

type LineType = "open" | "closed" | "changing open" | "changing closed";

const LINE_DISPLAY: Record<LineType, string> = {
  open: "Open (Yin)",
  closed: "Closed (Yang)",
  "changing open": "Changing Open",
  "changing closed": "Changing Closed",
};

function tossThreeCoins(): number {
  let total = 0;
  for (let i = 0; i < 3; i++) {
    total += Math.random() < 0.5 ? 2 : 3;
  }
  return total;
}

export default function DivinationScreen() {
  const insets = useSafeAreaInsets();
  const scheme = useColorScheme();
  const C = Colors[scheme ?? "dark"];
  const { buildReading, saveReading } = useIChing();

  const [lines, setLines] = useState<LineValue[]>([]);
  const [changedLines, setChangedLines] = useState<LineValue[]>([]);
  const [isManual, setIsManual] = useState(false);
  const [selectedLineType, setSelectedLineType] = useState<LineType>("open");
  const [isAnimating, setIsAnimating] = useState(false);
  const [animKey, setAnimKey] = useState(0);
  const [reading, setReading] = useState<ReturnType<typeof buildReading> | null>(null);
  const [saved, setSaved] = useState(false);

  const pendingLines = useRef<{ lines: LineValue[]; changed: LineValue[] } | null>(null);
  const buttonScale = useSharedValue(1);
  const lineContainerOpacity = useSharedValue(1);

  const LINE_TYPES: LineType[] = ["open", "closed", "changing open", "changing closed"];

  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const botPad = Platform.OS === "web" ? 34 : insets.bottom;

  const generateLine = (type?: LineType): { line: LineValue; changed: LineValue } => {
    if (type) {
      if (type === "changing open") return { line: "open", changed: "closed" };
      if (type === "changing closed") return { line: "closed", changed: "open" };
      return { line: type as LineValue, changed: type as LineValue };
    }
    const val = tossThreeCoins();
    const line: LineValue = val % 2 === 0 ? "open" : "closed";
    const isChanging = val === 6 || val === 9;
    const changed: LineValue = isChanging ? (line === "open" ? "closed" : "open") : line;
    return { line, changed };
  };

  const addLine = (type?: LineType) => {
    if (lines.length >= 6) { reset(); return; }
    const { line, changed } = generateLine(type);
    const newLines = [...lines, line];
    const newChanged = [...changedLines, changed];
    setLines(newLines);
    setChangedLines(newChanged);
    if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (newLines.length === 6) {
      pendingLines.current = { lines: newLines, changed: newChanged };
      setReading(null);
      setSaved(false);
      setIsAnimating(true);
      setAnimKey((k) => k + 1);
      if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    }
  };

  const handleTossAll = () => {
    if (isAnimating) return;
    buttonScale.value = withSequence(withSpring(0.95), withSpring(1));
    const newLines: LineValue[] = [];
    const newChanged: LineValue[] = [];
    for (let i = 0; i < 6; i++) {
      const { line, changed } = generateLine();
      newLines.push(line);
      newChanged.push(changed);
    }
    setLines(newLines);
    setChangedLines(newChanged);
    setReading(null);
    setSaved(false);
    pendingLines.current = { lines: newLines, changed: newChanged };
    setIsAnimating(true);
    setAnimKey((k) => k + 1);
    if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
  };

  const handleAnimationComplete = () => {
    setIsAnimating(false);
    if (pendingLines.current) {
      const { lines: l, changed: c } = pendingLines.current;
      pendingLines.current = null;
      const r = buildReading(l, c, "coin");
      setReading(r);
      if (Platform.OS !== "web") Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
  };

  const reset = () => {
    setLines([]);
    setChangedLines([]);
    setReading(null);
    setSaved(false);
    lineContainerOpacity.value = withTiming(0, { duration: 200 }, () => {
      lineContainerOpacity.value = withTiming(1, { duration: 300 });
    });
  };

  const handleSave = async () => {
    if (!reading) return;
    await saveReading(reading);
    setSaved(true);
    if (Platform.OS !== "web") Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  };

  const handleShare = async () => {
    if (!reading) return;
    const date = new Date(reading.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
    let text = `🀿 I Ching — Coin Toss · ${date}\n\nHexagram ${reading.primaryHexagram.number}: ${reading.primaryHexagram.name}\n`;
    if (reading.primaryHexagram.judgement) text += `\nJudgement:\n${reading.primaryHexagram.judgement}\n`;
    if (reading.primaryHexagram.image) text += `\nImage:\n${reading.primaryHexagram.image}\n`;
    if (reading.changedHexagram) text += `\nTransforms To: ${reading.changedHexagram.number}. ${reading.changedHexagram.name}\n`;
    text += `\n— Food4Thoth I Ching Oracle`;
    try { await Share.share({ message: text }); } catch {}
  };

  const buttonAnimStyle = useAnimatedStyle(() => ({ transform: [{ scale: buttonScale.value }] }));
  const linesOpacityStyle = useAnimatedStyle(() => ({ opacity: lineContainerOpacity.value }));

  const OracleInput = (
    <>
      <AnimationToggle />

      <View style={[styles.modeRow, { borderColor: C.border, backgroundColor: C.surface }]}>
        <Pressable
          style={[styles.modeBtn, !isManual && { backgroundColor: C.accent }]}
          onPress={() => setIsManual(false)}
        >
          <Text style={[styles.modeBtnText, { color: !isManual ? C.background : C.textMuted }]}>Coin Toss</Text>
        </Pressable>
        <Pressable
          style={[styles.modeBtn, isManual && { backgroundColor: C.accent }]}
          onPress={() => setIsManual(true)}
        >
          <Text style={[styles.modeBtnText, { color: isManual ? C.background : C.textMuted }]}>Manual</Text>
        </Pressable>
      </View>

      <Animated.View style={[styles.linesContainer, linesOpacityStyle]}>
        {lines.length === 0 ? (
          <View style={styles.emptyLines}>
            <Feather name="circle" size={40} color={C.border} />
            <Text style={[styles.emptyText, { color: C.textMuted }]}>
              {isManual ? "Select a line type below" : "Tap below to cast coins"}
            </Text>
          </View>
        ) : (
          <View style={styles.hexCenter}>
            <HexagramDisplay lines={lines} changedLines={changedLines} size="lg" />
            <Text style={[styles.lineCount, { color: C.textMuted }]}>{lines.length} / 6 lines</Text>
          </View>
        )}
      </Animated.View>

      {isManual && lines.length < 6 && (
        <View style={styles.manualPicker}>
          {LINE_TYPES.map((lt) => (
            <Pressable
              key={lt}
              style={[
                styles.lineTypePill,
                {
                  borderColor: selectedLineType === lt ? C.accent : C.border,
                  backgroundColor: selectedLineType === lt ? C.accent + "22" : C.surface,
                },
              ]}
              onPress={() => setSelectedLineType(lt)}
            >
              <Text style={[styles.lineTypePillText, { color: selectedLineType === lt ? C.accent : C.textMuted }]}>
                {LINE_DISPLAY[lt]}
              </Text>
            </Pressable>
          ))}
        </View>
      )}

      {!isManual && lines.length < 6 && !isAnimating && (
        <Animated.View style={buttonAnimStyle}>
          <Pressable style={[styles.bigButton, { backgroundColor: C.accent }]} onPress={handleTossAll}>
            <Feather name="refresh-cw" size={20} color={C.background} />
            <Text style={[styles.bigButtonText, { color: C.background }]}>Cast All 6 Lines</Text>
          </Pressable>
        </Animated.View>
      )}

      {isManual && lines.length < 6 && (
        <Pressable style={[styles.bigButton, { backgroundColor: C.accent }]} onPress={() => addLine(selectedLineType)}>
          <Feather name="plus" size={20} color={C.background} />
          <Text style={[styles.bigButtonText, { color: C.background }]}>Add Line {lines.length + 1}</Text>
        </Pressable>
      )}

      {lines.length > 0 && !reading && !isAnimating && (
        <Pressable style={[styles.secondaryBtn, { borderColor: C.border }]} onPress={reset}>
          <Text style={[styles.secondaryBtnText, { color: C.textMuted }]}>Start Over</Text>
        </Pressable>
      )}
    </>
  );

  const ReadingResult = reading ? (
    <View style={[styles.readingCard, { backgroundColor: C.surface, borderColor: C.border }]}>
      <View style={styles.readingHeader}>
        <Text style={[styles.readingNumber, { color: C.textMuted }]}>Hexagram {reading.primaryHexagram.number}</Text>
        <Text style={[styles.readingName, { color: C.accent }]}>{reading.primaryHexagram.name}</Text>
      </View>

      <View style={styles.readingHexCenter}>
        <HexagramDisplay lines={reading.primaryHexagram.lines} changedLines={reading.changedHexagram?.lines} size="lg" />
      </View>

      <Text style={[styles.readingDesc, { color: C.textSecondary }]}>{reading.primaryHexagram.description}</Text>

      {reading.primaryHexagram.judgement && (
        <View style={[styles.textSection, { borderTopColor: C.border }]}>
          <Text style={[styles.textSectionTitle, { color: C.accent }]}>Judgement</Text>
          <Text style={[styles.classicText, { color: C.textSecondary }]}>{reading.primaryHexagram.judgement}</Text>
        </View>
      )}

      {reading.primaryHexagram.image && (
        <View style={[styles.textSection, { borderTopColor: C.border }]}>
          <Text style={[styles.textSectionTitle, { color: C.accent }]}>The Image</Text>
          <Text style={[styles.classicText, { color: C.textSecondary }]}>{reading.primaryHexagram.image}</Text>
        </View>
      )}

      {reading.primaryHexagram.changingLines.length > 0 && (
        <View style={[styles.changingSection, { borderTopColor: C.border }]}>
          <Text style={[styles.changingTitle, { color: C.accent }]}>Changing Lines</Text>
          {reading.primaryHexagram.changingLines.map((cl) => (
            <View key={cl.line} style={styles.changingItem}>
              <Text style={[styles.changingLineNum, { color: C.accentLight }]}>Line {cl.line}:</Text>
              <Text style={[styles.changingMeaning, { color: C.textSecondary }]}>{cl.meaning}</Text>
            </View>
          ))}
        </View>
      )}

      {reading.changedHexagram && (
        <View style={[styles.changedSection, { borderTopColor: C.border }]}>
          <Text style={[styles.changingTitle, { color: C.accent }]}>Transforms To</Text>
          <View style={styles.changedRow}>
            <HexagramDisplay lines={reading.changedHexagram.lines} size="md" />
            <View style={styles.changedInfo}>
              <Text style={[styles.changedName, { color: C.text }]}>{reading.changedHexagram.number}. {reading.changedHexagram.name}</Text>
              <Text style={[styles.readingDesc, { color: C.textSecondary }]}>{reading.changedHexagram.description}</Text>
              {reading.changedHexagram.judgement && (
                <Text style={[styles.classicText, { color: C.textSecondary, marginTop: 4 }]}>{reading.changedHexagram.judgement}</Text>
              )}
            </View>
          </View>
        </View>
      )}

      <View style={styles.actionRow}>
        <Pressable
          style={[styles.saveBtn, { backgroundColor: saved ? C.success + "22" : C.accent, borderColor: saved ? C.success : "transparent", borderWidth: saved ? 1 : 0 }]}
          onPress={handleSave}
          disabled={saved}
        >
          <Feather name={saved ? "check" : "bookmark"} size={16} color={saved ? C.success : C.background} />
          <Text style={[styles.saveBtnText, { color: saved ? C.success : C.background }]}>{saved ? "Saved" : "Save Reading"}</Text>
        </Pressable>

        <Pressable style={[styles.shareBtn, { borderColor: C.border }]} onPress={handleShare}>
          <Feather name="share-2" size={16} color={C.accent} />
        </Pressable>

        <Pressable style={[styles.resetBtn, { borderColor: C.border }]} onPress={reset}>
          <Text style={[styles.resetBtnText, { color: C.textMuted }]}>New Reading</Text>
        </Pressable>
      </View>
    </View>
  ) : null;

  return (
    <View style={[styles.root, { backgroundColor: C.background }]}>
      <BackgroundArt />
      {IS_TABLET ? (
        <View style={[styles.tabletRoot, { paddingTop: topPad + 16, paddingBottom: botPad + 20 }]}>
          <ScrollView style={styles.tabletLeft} contentContainerStyle={styles.tabletLeftContent} showsVerticalScrollIndicator={false}>
            <Text style={[styles.title, { color: C.accent }]}>I Ching Oracle</Text>
            <Text style={[styles.subtitle, { color: C.textMuted }]}>Consult the Ancient Wisdom</Text>
            {OracleInput}
          </ScrollView>
          <ScrollView style={styles.tabletRight} contentContainerStyle={styles.tabletRightContent} showsVerticalScrollIndicator={false}>
            {ReadingResult}
          </ScrollView>
        </View>
      ) : (
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={[styles.content, { paddingTop: topPad + 16, paddingBottom: botPad + 100 }]}
          showsVerticalScrollIndicator={false}
        >
          <Text style={[styles.title, { color: C.accent }]}>I Ching Oracle</Text>
          <Text style={[styles.subtitle, { color: C.textMuted }]}>Consult the Ancient Wisdom</Text>
          {OracleInput}
          {ReadingResult}
        </ScrollView>
      )}

      <OracleAnimation visible={isAnimating} animKey={animKey} onComplete={handleAnimationComplete} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  scroll: { flex: 1 },
  content: { paddingHorizontal: 22, gap: 22 },
  tabletRoot: { flex: 1, flexDirection: "row", paddingHorizontal: 24, gap: 24 },
  tabletLeft: { flex: 1 },
  tabletLeftContent: { gap: 22, paddingBottom: 40 },
  tabletRight: { flex: 1 },
  tabletRightContent: { paddingBottom: 40 },
  title: { fontSize: 38, fontFamily: "CormorantGaramond_700Bold", textAlign: "center", letterSpacing: 1.5, lineHeight: 44 },
  subtitle: { fontSize: 10, fontFamily: "Cinzel_400Regular", textAlign: "center", marginTop: -8, letterSpacing: 3, textTransform: "uppercase" },
  modeRow: { flexDirection: "row", borderRadius: 12, borderWidth: 1, padding: 4, gap: 4 },
  modeBtn: { flex: 1, paddingVertical: 10, borderRadius: 10, alignItems: "center" },
  modeBtnText: { fontFamily: "Cinzel_500Medium", fontSize: 10, letterSpacing: 1.2 },
  linesContainer: { minHeight: 160, alignItems: "center", justifyContent: "center" },
  emptyLines: { alignItems: "center", gap: 12, paddingVertical: 20 },
  emptyText: { fontFamily: "Inter_400Regular", fontSize: 14, textAlign: "center", lineHeight: 22 },
  hexCenter: { alignItems: "center", gap: 12 },
  lineCount: { fontFamily: "Cinzel_400Regular", fontSize: 10, letterSpacing: 1.5 },
  manualPicker: { flexDirection: "row", flexWrap: "wrap", gap: 8, justifyContent: "center" },
  lineTypePill: { paddingHorizontal: 14, paddingVertical: 9, borderRadius: 20, borderWidth: 1 },
  lineTypePillText: { fontFamily: "Cinzel_400Regular", fontSize: 10, letterSpacing: 1 },
  bigButton: { flexDirection: "row", alignItems: "center", justifyContent: "center", paddingVertical: 17, paddingHorizontal: 32, borderRadius: 16, gap: 10, shadowColor: "#C9A84C", shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.4, shadowRadius: 12, elevation: 8 },
  bigButtonText: { fontFamily: "Cinzel_600SemiBold", fontSize: 12, letterSpacing: 2.5 },
  secondaryBtn: { alignItems: "center", paddingVertical: 12, borderRadius: 12, borderWidth: 1 },
  secondaryBtnText: { fontFamily: "Inter_500Medium", fontSize: 14 },
  readingCard: { borderRadius: 20, borderWidth: 1, padding: 22, gap: 18 },
  readingHeader: { alignItems: "center", gap: 6 },
  readingNumber: { fontFamily: "Cinzel_400Regular", fontSize: 10, textTransform: "uppercase", letterSpacing: 2.5 },
  readingName: { fontFamily: "CormorantGaramond_700Bold", fontSize: 34, letterSpacing: 0.5, lineHeight: 40 },
  readingHexCenter: { alignItems: "center", paddingVertical: 10 },
  readingDesc: { fontFamily: "CormorantGaramond_400Regular", fontSize: 17, lineHeight: 28, textAlign: "center", letterSpacing: 0.2 },
  textSection: { borderTopWidth: 1, paddingTop: 18, gap: 10 },
  textSectionTitle: { fontFamily: "Cinzel_400Regular", fontSize: 9, textTransform: "uppercase", letterSpacing: 2.5 },
  classicText: { fontFamily: "CormorantGaramond_400Regular_Italic", fontSize: 17, lineHeight: 30, letterSpacing: 0.2 },
  changingSection: { borderTopWidth: 1, paddingTop: 18, gap: 12 },
  changedSection: { borderTopWidth: 1, paddingTop: 18, gap: 14 },
  changingTitle: { fontFamily: "Cinzel_400Regular", fontSize: 9, textTransform: "uppercase", letterSpacing: 2.5 },
  changingItem: { gap: 4 },
  changingLineNum: { fontFamily: "Cinzel_500Medium", fontSize: 10, letterSpacing: 1 },
  changingMeaning: { fontFamily: "Inter_400Regular", fontSize: 14, lineHeight: 22 },
  changedRow: { flexDirection: "row", gap: 16, alignItems: "flex-start" },
  changedInfo: { flex: 1, gap: 6 },
  changedName: { fontFamily: "CormorantGaramond_600SemiBold", fontSize: 20, letterSpacing: 0.3 },
  actionRow: { flexDirection: "row", gap: 10, marginTop: 4 },
  saveBtn: { flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, paddingVertical: 15, borderRadius: 12 },
  saveBtnText: { fontFamily: "Cinzel_500Medium", fontSize: 10, letterSpacing: 1.5 },
  shareBtn: { width: 48, height: 48, borderRadius: 12, borderWidth: 1, alignItems: "center", justifyContent: "center" },
  resetBtn: { flex: 1, alignItems: "center", justifyContent: "center", paddingVertical: 15, borderRadius: 12, borderWidth: 1 },
  resetBtnText: { fontFamily: "Inter_400Regular", fontSize: 14 },
});
