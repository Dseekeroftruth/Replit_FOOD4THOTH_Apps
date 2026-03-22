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
import { useTypography } from "@/context/TypographyContext";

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
  const { T } = useTypography();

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
          <Text style={[styles.modeBtnText, { color: !isManual ? C.background : C.textMuted }, T.pill]}>Coin Toss</Text>
        </Pressable>
        <Pressable
          style={[styles.modeBtn, isManual && { backgroundColor: C.accent }]}
          onPress={() => setIsManual(true)}
        >
          <Text style={[styles.modeBtnText, { color: isManual ? C.background : C.textMuted }, T.pill]}>Manual</Text>
        </Pressable>
      </View>

      <Animated.View style={[styles.linesContainer, linesOpacityStyle]}>
        {lines.length === 0 ? (
          <View style={styles.emptyLines}>
            <Feather name="circle" size={40} color={C.border} />
            <Text style={[styles.emptyText, { color: C.textMuted }, T.emptyState]}>
              {isManual ? "Select a line type below" : "Tap below to cast coins"}
            </Text>
          </View>
        ) : (
          <View style={styles.hexCenter}>
            <HexagramDisplay lines={lines} changedLines={changedLines} size="lg" />
            <Text style={[styles.lineCount, { color: C.textMuted }, T.counter]}>{lines.length} / 6 lines</Text>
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
              <Text style={[styles.lineTypePillText, { color: selectedLineType === lt ? C.accent : C.textMuted }, T.pill]}>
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
            <Text style={[styles.bigButtonText, { color: C.background }, T.primaryButton]}>Cast All 6 Lines</Text>
          </Pressable>
        </Animated.View>
      )}

      {isManual && lines.length < 6 && (
        <Pressable style={[styles.bigButton, { backgroundColor: C.accent }]} onPress={() => addLine(selectedLineType)}>
          <Feather name="plus" size={20} color={C.background} />
          <Text style={[styles.bigButtonText, { color: C.background }, T.primaryButton]}>Add Line {lines.length + 1}</Text>
        </Pressable>
      )}

      {lines.length > 0 && !reading && !isAnimating && (
        <Pressable style={[styles.secondaryBtn, { borderColor: C.border }]} onPress={reset}>
          <Text style={[styles.secondaryBtnText, { color: C.textMuted }, T.secondaryButton]}>Start Over</Text>
        </Pressable>
      )}
    </>
  );

  const ReadingResult = reading ? (
    <View style={[styles.readingCard, { backgroundColor: C.surface, borderColor: C.border }]}>
      <View style={styles.readingHeader}>
        <Text style={[styles.readingNumber, { color: C.textMuted }, T.hexagramNumber]}>Hexagram {reading.primaryHexagram.number}</Text>
        <Text style={[styles.readingName, { color: C.accent }, T.hexagramName]}>{reading.primaryHexagram.name}</Text>
      </View>

      <View style={styles.readingHexCenter}>
        <HexagramDisplay lines={reading.primaryHexagram.lines} changedLines={reading.changedHexagram?.lines} size="lg" />
      </View>

      <Text style={[styles.readingDesc, { color: C.textSecondary }, T.description]}>{reading.primaryHexagram.description}</Text>

      {reading.primaryHexagram.judgement && (
        <View style={[styles.textSection, { borderTopColor: C.border }]}>
          <Text style={[styles.textSectionTitle, { color: C.accent }, T.sectionLabel]}>Judgement</Text>
          <Text style={[styles.classicText, { color: C.textSecondary }, T.oracleText]}>{reading.primaryHexagram.judgement}</Text>
        </View>
      )}

      {reading.primaryHexagram.image && (
        <View style={[styles.textSection, { borderTopColor: C.border }]}>
          <Text style={[styles.textSectionTitle, { color: C.accent }, T.sectionLabel]}>The Image</Text>
          <Text style={[styles.classicText, { color: C.textSecondary }, T.oracleText]}>{reading.primaryHexagram.image}</Text>
        </View>
      )}

      {reading.primaryHexagram.changingLines.length > 0 && (
        <View style={[styles.changingSection, { borderTopColor: C.border }]}>
          <Text style={[styles.changingTitle, { color: C.accent }, T.sectionLabel]}>Changing Lines</Text>
          {reading.primaryHexagram.changingLines.map((cl) => (
            <View key={cl.line} style={styles.changingItem}>
              <Text style={[styles.changingLineNum, { color: C.accentLight }, T.changingLineLabel]}>Line {cl.line}:</Text>
              <Text style={[styles.changingMeaning, { color: C.textSecondary }, T.changingLineMeaning]}>{cl.meaning}</Text>
            </View>
          ))}
        </View>
      )}

      {reading.changedHexagram && (
        <View style={[styles.changedSection, { borderTopColor: C.border }]}>
          <Text style={[styles.changingTitle, { color: C.accent }, T.sectionLabel]}>Transforms To</Text>
          <View style={styles.changedRow}>
            <HexagramDisplay lines={reading.changedHexagram.lines} size="md" />
            <View style={styles.changedInfo}>
              <Text style={[styles.changedName, { color: C.text }, T.transformedName]}>{reading.changedHexagram.number}. {reading.changedHexagram.name}</Text>
              <Text style={[styles.readingDesc, { color: C.textSecondary }, T.description]}>{reading.changedHexagram.description}</Text>
              {reading.changedHexagram.judgement && (
                <Text style={[styles.classicText, { color: C.textSecondary, marginTop: 4 }, T.oracleText]}>{reading.changedHexagram.judgement}</Text>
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
          <Text style={[styles.saveBtnText, { color: saved ? C.success : C.background }, T.saveButton]}>{saved ? "Saved" : "Save Reading"}</Text>
        </Pressable>

        <Pressable style={[styles.shareBtn, { borderColor: C.border }]} onPress={handleShare}>
          <Feather name="share-2" size={16} color={C.accent} />
        </Pressable>

        <Pressable style={[styles.resetBtn, { borderColor: C.border }]} onPress={reset}>
          <Text style={[styles.resetBtnText, { color: C.textMuted }, T.resetButton]}>New Reading</Text>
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
            <Text style={[styles.title, { color: C.accent }, T.pageTitle]}>I Ching Oracle</Text>
            <Text style={[styles.subtitle, { color: C.textMuted }, T.pageSubtitle]}>Consult the Ancient Wisdom</Text>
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
          <Text style={[styles.title, { color: C.accent }, T.pageTitle]}>I Ching Oracle</Text>
          <Text style={[styles.subtitle, { color: C.textMuted }, T.pageSubtitle]}>Consult the Ancient Wisdom</Text>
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
  content: { paddingHorizontal: 20, gap: 20 },
  tabletRoot: { flex: 1, flexDirection: "row", paddingHorizontal: 20, gap: 20 },
  tabletLeft: { flex: 1 },
  tabletLeftContent: { gap: 20, paddingBottom: 40 },
  tabletRight: { flex: 1 },
  tabletRightContent: { paddingBottom: 40 },
  title: { fontSize: 30, fontWeight: "700", fontFamily: "Inter_700Bold", textAlign: "center", letterSpacing: -0.5 },
  subtitle: { fontSize: 14, fontFamily: "Inter_400Regular", textAlign: "center", marginTop: -12 },
  modeRow: { flexDirection: "row", borderRadius: 12, borderWidth: 1, padding: 4, gap: 4 },
  modeBtn: { flex: 1, paddingVertical: 10, borderRadius: 10, alignItems: "center" },
  modeBtnText: { fontFamily: "Inter_600SemiBold", fontSize: 14 },
  linesContainer: { minHeight: 160, alignItems: "center", justifyContent: "center" },
  emptyLines: { alignItems: "center", gap: 12, paddingVertical: 20 },
  emptyText: { fontFamily: "Inter_400Regular", fontSize: 14, textAlign: "center" },
  hexCenter: { alignItems: "center", gap: 12 },
  lineCount: { fontFamily: "Inter_500Medium", fontSize: 13 },
  manualPicker: { flexDirection: "row", flexWrap: "wrap", gap: 8, justifyContent: "center" },
  lineTypePill: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, borderWidth: 1 },
  lineTypePillText: { fontFamily: "Inter_500Medium", fontSize: 13 },
  bigButton: { flexDirection: "row", alignItems: "center", justifyContent: "center", paddingVertical: 16, paddingHorizontal: 32, borderRadius: 16, gap: 10, shadowColor: "#C9A84C", shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.4, shadowRadius: 12, elevation: 8 },
  bigButtonText: { fontFamily: "Inter_700Bold", fontSize: 17 },
  secondaryBtn: { alignItems: "center", paddingVertical: 12, borderRadius: 12, borderWidth: 1 },
  secondaryBtnText: { fontFamily: "Inter_500Medium", fontSize: 15 },
  readingCard: { borderRadius: 20, borderWidth: 1, padding: 20, gap: 16 },
  readingHeader: { alignItems: "center", gap: 4 },
  readingNumber: { fontFamily: "Inter_400Regular", fontSize: 13, textTransform: "uppercase", letterSpacing: 1 },
  readingName: { fontFamily: "Inter_700Bold", fontSize: 28, letterSpacing: -0.5 },
  readingHexCenter: { alignItems: "center", paddingVertical: 8 },
  readingDesc: { fontFamily: "Inter_400Regular", fontSize: 15, lineHeight: 24, textAlign: "center" },
  textSection: { borderTopWidth: 1, paddingTop: 16, gap: 8 },
  textSectionTitle: { fontFamily: "Inter_700Bold", fontSize: 13, textTransform: "uppercase", letterSpacing: 0.8 },
  classicText: { fontFamily: "Inter_400Regular", fontSize: 14, lineHeight: 22, fontStyle: "italic" },
  changingSection: { borderTopWidth: 1, paddingTop: 16, gap: 10 },
  changedSection: { borderTopWidth: 1, paddingTop: 16, gap: 12 },
  changingTitle: { fontFamily: "Inter_700Bold", fontSize: 13, textTransform: "uppercase", letterSpacing: 0.8 },
  changingItem: { gap: 2 },
  changingLineNum: { fontFamily: "Inter_600SemiBold", fontSize: 13 },
  changingMeaning: { fontFamily: "Inter_400Regular", fontSize: 14, lineHeight: 20 },
  changedRow: { flexDirection: "row", gap: 16, alignItems: "flex-start" },
  changedInfo: { flex: 1, gap: 6 },
  changedName: { fontFamily: "Inter_700Bold", fontSize: 16 },
  actionRow: { flexDirection: "row", gap: 10, marginTop: 4 },
  saveBtn: { flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, paddingVertical: 14, borderRadius: 12 },
  saveBtnText: { fontFamily: "Inter_600SemiBold", fontSize: 15 },
  shareBtn: { width: 48, height: 48, borderRadius: 12, borderWidth: 1, alignItems: "center", justifyContent: "center" },
  resetBtn: { flex: 1, alignItems: "center", justifyContent: "center", paddingVertical: 14, borderRadius: 12, borderWidth: 1 },
  resetBtnText: { fontFamily: "Inter_500Medium", fontSize: 15 },
});
