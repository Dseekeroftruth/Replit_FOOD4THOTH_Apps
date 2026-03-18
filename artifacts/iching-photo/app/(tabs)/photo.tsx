import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import * as ImagePicker from "expo-image-picker";
import React, { useRef, useState } from "react";
import {
  Alert,
  Dimensions,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useColorScheme,
} from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  runOnJS,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Colors from "@/constants/colors";
import { AnimatedSprite } from "@/components/AnimatedSprite";
import { AnimationToggle } from "@/components/AnimationToggle";
import { HexagramDisplay } from "@/components/HexagramDisplay";
import { useIChing, LineValue } from "@/context/IChingContext";

const { width: SCREEN_W } = Dimensions.get("window");
const CANVAS_SIZE = Math.min(SCREEN_W - 40, 320);
const MAX_SCALE = 6;
const MIN_SCALE = 1;

function analyzeBase64(base64: string): { lines: LineValue[]; changedLines: LineValue[] } {
  let total = 0;
  for (let i = 0; i < base64.length; i++) {
    total = (total + base64.charCodeAt(i)) % 16777216;
  }
  const modValue = total % 262144;
  const octalStr = modValue.toString(8).padStart(6, "0");
  const digitToLine: Record<string, number> = {
    "0": 6, "1": 7, "2": 7, "3": 7,
    "4": 8, "5": 8, "6": 8, "7": 9,
  };
  const lines: LineValue[] = [];
  const changedLines: LineValue[] = [];
  Array.from(octalStr).forEach((d) => {
    const num = digitToLine[d];
    if (num === 6) { lines.push("open"); changedLines.push("closed"); }
    else if (num === 7) { lines.push("closed"); changedLines.push("closed"); }
    else if (num === 8) { lines.push("open"); changedLines.push("open"); }
    else { lines.push("closed"); changedLines.push("open"); }
  });
  return { lines, changedLines };
}

async function pickFromLibrary(): Promise<ImagePicker.ImagePickerResult> {
  const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
  if (status !== "granted") {
    Alert.alert("Permission needed", "Please allow photo library access in Settings to use this feature.");
    return { canceled: true, assets: [] };
  }
  return ImagePicker.launchImageLibraryAsync({
    mediaTypes: ["images"],
    allowsEditing: false,
    quality: 0.7,
    base64: true,
  });
}

async function pickFromCamera(): Promise<ImagePicker.ImagePickerResult> {
  const { status } = await ImagePicker.requestCameraPermissionsAsync();
  if (status !== "granted") {
    Alert.alert("Permission needed", "Please allow camera access in Settings to use this feature.");
    return { canceled: true, assets: [] };
  }
  return ImagePicker.launchCameraAsync({
    allowsEditing: false,
    quality: 0.7,
    base64: true,
  });
}

export default function PhotoScreen() {
  const insets = useSafeAreaInsets();
  const scheme = useColorScheme();
  const C = Colors[scheme ?? "dark"];
  const { buildReading, saveReading } = useIChing();

  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [pendingBase64, setPendingBase64] = useState<string | null>(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const [animKey, setAnimKey] = useState(0);
  const [reading, setReading] = useState<ReturnType<typeof buildReading> | null>(null);
  const [saved, setSaved] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);
  const pendingReading = useRef<ReturnType<typeof buildReading> | null>(null);

  // Pinch-to-zoom shared values
  const scale = useSharedValue(1);
  const savedScale = useSharedValue(1);
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const savedX = useSharedValue(0);
  const savedY = useSharedValue(0);

  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const botPad = Platform.OS === "web" ? 34 : insets.bottom;

  const resetZoom = () => {
    scale.value = withSpring(1, { damping: 20 });
    savedScale.value = 1;
    translateX.value = withSpring(0, { damping: 20 });
    translateY.value = withSpring(0, { damping: 20 });
    savedX.value = 0;
    savedY.value = 0;
    setIsZoomed(false);
  };

  const applyAsset = (asset: ImagePicker.ImagePickerAsset) => {
    setPhotoUri(asset.uri);
    setPendingBase64(asset.base64 ?? null);
    setReading(null);
    setSaved(false);
    pendingReading.current = null;
    // Reset zoom for new photo
    scale.value = 1;
    savedScale.value = 1;
    translateX.value = 0;
    translateY.value = 0;
    savedX.value = 0;
    savedY.value = 0;
    setIsZoomed(false);
  };

  // Pinch gesture
  const pinchGesture = Gesture.Pinch()
    .onUpdate((e) => {
      const next = Math.min(MAX_SCALE, Math.max(MIN_SCALE, savedScale.value * e.scale));
      scale.value = next;
    })
    .onEnd(() => {
      savedScale.value = scale.value;
      if (scale.value <= 1.05) {
        scale.value = withSpring(1, { damping: 20 });
        savedScale.value = 1;
        translateX.value = withSpring(0, { damping: 20 });
        translateY.value = withSpring(0, { damping: 20 });
        savedX.value = 0;
        savedY.value = 0;
        runOnJS(setIsZoomed)(false);
      } else {
        runOnJS(setIsZoomed)(true);
      }
    });

  // Pan gesture
  const panGesture = Gesture.Pan()
    .minPointers(1)
    .onUpdate((e) => {
      if (scale.value <= 1) return;
      const maxPan = ((scale.value - 1) * CANVAS_SIZE) / 2;
      translateX.value = Math.min(maxPan, Math.max(-maxPan, savedX.value + e.translationX));
      translateY.value = Math.min(maxPan, Math.max(-maxPan, savedY.value + e.translationY));
    })
    .onEnd(() => {
      savedX.value = translateX.value;
      savedY.value = translateY.value;
    });

  // Double-tap to reset
  const doubleTap = Gesture.Tap()
    .numberOfTaps(2)
    .onEnd(() => {
      runOnJS(resetZoom)();
    });

  const composed = Gesture.Simultaneous(
    Gesture.Race(doubleTap, Gesture.Simultaneous(pinchGesture, panGesture))
  );

  const animatedImageStyle = useAnimatedStyle(() => ({
    transform: [
      { scale: scale.value },
      { translateX: translateX.value },
      { translateY: translateY.value },
    ],
  }));

  const handleChoosePhoto = () => {
    if (Platform.OS === "web") {
      pickFromLibrary().then((result) => {
        if (!result.canceled && result.assets[0]) applyAsset(result.assets[0]);
      });
      return;
    }
    Alert.alert(
      "Add a Photo",
      "Where would you like to choose from?",
      [
        {
          text: "Take Photo",
          onPress: () => {
            pickFromCamera().then((result) => {
              if (!result.canceled && result.assets[0]) applyAsset(result.assets[0]);
            });
          },
        },
        {
          text: "Choose from Library",
          onPress: () => {
            pickFromLibrary().then((result) => {
              if (!result.canceled && result.assets[0]) applyAsset(result.assets[0]);
            });
          },
        },
        { text: "Cancel", style: "cancel" },
      ]
    );
  };

  const handleReadHexagram = () => {
    if (!pendingBase64 || isAnimating) return;
    const { lines, changedLines } = analyzeBase64(pendingBase64);
    const r = buildReading(lines, changedLines, "photo");
    pendingReading.current = r;
    setIsAnimating(true);
    setAnimKey((k) => k + 1);
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    }
  };

  const handleAnimationComplete = () => {
    setIsAnimating(false);
    if (pendingReading.current) {
      setReading(pendingReading.current);
      pendingReading.current = null;
      if (Platform.OS !== "web") {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      }
    }
  };

  const handleSave = async () => {
    if (!reading) return;
    await saveReading(reading);
    setSaved(true);
    if (Platform.OS !== "web") {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
  };

  const handleClear = () => {
    setPhotoUri(null);
    setPendingBase64(null);
    setReading(null);
    setSaved(false);
    setIsAnimating(false);
    pendingReading.current = null;
    resetZoom();
  };

  return (
    <View style={[styles.root, { backgroundColor: C.background }]}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[
          styles.content,
          { paddingTop: topPad + 16, paddingBottom: botPad + 100 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <Text style={[styles.title, { color: C.accent }]}>Photo Oracle</Text>
        <Text style={[styles.subtitle, { color: C.textMuted }]}>
          Let your photograph reveal the hidden hexagram
        </Text>

        <AnimationToggle />

        <View style={styles.uploadSection}>
          {photoUri ? (
            <View
              style={[
                styles.uploadArea,
                { borderColor: C.accent, backgroundColor: C.surface },
              ]}
            >
              <GestureDetector gesture={composed}>
                <Animated.Image
                  source={{ uri: photoUri }}
                  style={[styles.photoPreview, animatedImageStyle]}
                  resizeMode="contain"
                />
              </GestureDetector>

              {isZoomed && (
                <Pressable style={styles.resetZoomBtn} onPress={resetZoom}>
                  <Feather name="minimize-2" size={14} color="#fff" />
                  <Text style={styles.resetZoomText}>Reset</Text>
                </Pressable>
              )}

              {!isZoomed && (
                <View style={styles.zoomHint} pointerEvents="none">
                  <Text style={styles.zoomHintText}>Pinch to zoom · Double-tap to reset</Text>
                </View>
              )}
            </View>
          ) : (
            <Pressable
              style={[
                styles.uploadArea,
                { borderColor: C.border, backgroundColor: C.surface },
              ]}
              onPress={handleChoosePhoto}
            >
              <View style={styles.uploadPrompt}>
                <View style={[styles.uploadIcon, { backgroundColor: C.accent + "22" }]}>
                  <Feather name="image" size={32} color={C.accent} />
                </View>
                <Text style={[styles.uploadTitle, { color: C.text }]}>
                  Select a Photo
                </Text>
                <Text style={[styles.uploadSub, { color: C.textMuted }]}>
                  Colors & brightness will generate your hexagram
                </Text>
              </View>
            </Pressable>
          )}
        </View>

        <View style={styles.buttonRow}>
          <Pressable
            style={[styles.selectBtn, { backgroundColor: C.surface, borderColor: C.border, borderWidth: 1 }]}
            onPress={handleChoosePhoto}
          >
            <Feather name="image" size={18} color={C.accent} />
            <Text style={[styles.selectBtnText, { color: C.accent }]}>
              {photoUri ? "Change Photo" : "Choose Photo"}
            </Text>
          </Pressable>

          {pendingBase64 && !reading && (
            <Pressable
              style={[styles.readBtn, { backgroundColor: C.accent }]}
              onPress={handleReadHexagram}
              disabled={isAnimating}
            >
              <Feather name="zap" size={18} color={C.background} />
              <Text style={[styles.readBtnText, { color: C.background }]}>
                Read Hexagram
              </Text>
            </Pressable>
          )}
        </View>

        {photoUri && (
          <View style={styles.photoActions}>
            <Pressable onPress={handleClear} style={styles.clearLink}>
              <Feather name="trash-2" size={14} color={C.textMuted} />
              <Text style={[styles.clearLinkText, { color: C.textMuted }]}>Clear photo</Text>
            </Pressable>
          </View>
        )}

        {reading && (
          <View
            style={[styles.readingCard, { backgroundColor: C.surface, borderColor: C.border }]}
          >
            <View style={styles.readingHeader}>
              <Text style={[styles.readingNumber, { color: C.textMuted }]}>
                Hexagram {reading.primaryHexagram.number}
              </Text>
              <Text style={[styles.readingName, { color: C.accent }]}>
                {reading.primaryHexagram.name}
              </Text>
            </View>

            <View style={styles.readingCenter}>
              <HexagramDisplay
                lines={reading.primaryHexagram.lines}
                changedLines={reading.changedHexagram?.lines}
                size="lg"
              />
            </View>

            <Text style={[styles.readingDesc, { color: C.textSecondary }]}>
              {reading.primaryHexagram.description}
            </Text>

            {reading.primaryHexagram.changingLines.length > 0 && (
              <View style={[styles.section, { borderTopColor: C.border }]}>
                <Text style={[styles.sectionTitle, { color: C.accent }]}>
                  Changing Lines
                </Text>
                {reading.primaryHexagram.changingLines.map((cl) => (
                  <View key={cl.line} style={styles.clItem}>
                    <Text style={[styles.clNum, { color: C.accentLight }]}>
                      Line {cl.line}:
                    </Text>
                    <Text style={[styles.clText, { color: C.textSecondary }]}>
                      {cl.meaning}
                    </Text>
                  </View>
                ))}
              </View>
            )}

            {reading.changedHexagram && (
              <View style={[styles.section, { borderTopColor: C.border }]}>
                <Text style={[styles.sectionTitle, { color: C.accent }]}>
                  Transforms To
                </Text>
                <View style={styles.changedRow}>
                  <HexagramDisplay lines={reading.changedHexagram.lines} size="md" />
                  <View style={{ flex: 1, gap: 4 }}>
                    <Text style={[styles.changedName, { color: C.text }]}>
                      {reading.changedHexagram.number}. {reading.changedHexagram.name}
                    </Text>
                    <Text style={[styles.readingDesc, { color: C.textSecondary }]}>
                      {reading.changedHexagram.description}
                    </Text>
                  </View>
                </View>
              </View>
            )}

            <View style={styles.actionRow}>
              <Pressable
                style={[
                  styles.saveBtn,
                  {
                    backgroundColor: saved ? C.success + "22" : C.accent,
                    borderColor: saved ? C.success : "transparent",
                    borderWidth: saved ? 1 : 0,
                  },
                ]}
                onPress={handleSave}
                disabled={saved}
              >
                <Feather
                  name={saved ? "check" : "bookmark"}
                  size={16}
                  color={saved ? C.success : C.background}
                />
                <Text style={[styles.saveBtnText, { color: saved ? C.success : C.background }]}>
                  {saved ? "Saved" : "Save Reading"}
                </Text>
              </Pressable>
            </View>
          </View>
        )}

        <View style={[styles.infoBox, { backgroundColor: C.surface, borderColor: C.border }]}>
          <Text style={[styles.infoTitle, { color: C.accent }]}>How It Works</Text>
          <Text style={[styles.infoText, { color: C.textSecondary }]}>
            Your photo's color composition is analyzed to produce a unique hexagram.
            Pinch and zoom to explore your photo before reading — the full image
            data is always used regardless of zoom level.
          </Text>
        </View>
      </ScrollView>

      <AnimatedSprite
        visible={isAnimating}
        animKey={animKey}
        onComplete={handleAnimationComplete}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  scroll: { flex: 1 },
  content: { paddingHorizontal: 20, gap: 20 },
  title: {
    fontSize: 30,
    fontWeight: "700",
    fontFamily: "Inter_700Bold",
    textAlign: "center",
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 14,
    fontFamily: "Inter_400Regular",
    textAlign: "center",
    marginTop: -12,
  },
  uploadSection: { alignItems: "center" },
  uploadArea: {
    width: CANVAS_SIZE,
    height: CANVAS_SIZE,
    borderRadius: 20,
    borderWidth: 2,
    borderStyle: "dashed",
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
  },
  photoPreview: {
    width: CANVAS_SIZE,
    height: CANVAS_SIZE,
  },
  zoomHint: {
    position: "absolute",
    bottom: 10,
    left: 0,
    right: 0,
    alignItems: "center",
  },
  zoomHintText: {
    fontSize: 11,
    color: "rgba(255,255,255,0.6)",
    backgroundColor: "rgba(0,0,0,0.35)",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    overflow: "hidden",
    fontFamily: "Inter_400Regular",
  },
  resetZoomBtn: {
    position: "absolute",
    bottom: 10,
    right: 10,
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "rgba(0,0,0,0.55)",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
  },
  resetZoomText: {
    color: "#fff",
    fontSize: 12,
    fontFamily: "Inter_500Medium",
  },
  uploadPrompt: {
    alignItems: "center",
    gap: 12,
    padding: 24,
  },
  uploadIcon: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: "center",
    justifyContent: "center",
  },
  uploadTitle: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 18,
  },
  uploadSub: {
    fontFamily: "Inter_400Regular",
    fontSize: 14,
    textAlign: "center",
    lineHeight: 20,
  },
  buttonRow: {
    flexDirection: "row",
    gap: 10,
  },
  selectBtn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 14,
    borderRadius: 14,
  },
  selectBtnText: { fontFamily: "Inter_600SemiBold", fontSize: 16 },
  readBtn: {
    flex: 2,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 14,
    borderRadius: 14,
    shadowColor: "#C9A84C",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 8,
  },
  readBtnText: { fontFamily: "Inter_700Bold", fontSize: 16 },
  photoActions: {
    alignItems: "center",
    marginTop: -8,
  },
  clearLink: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingVertical: 6,
  },
  clearLinkText: {
    fontFamily: "Inter_400Regular",
    fontSize: 13,
  },
  readingCard: {
    borderRadius: 20,
    borderWidth: 1,
    padding: 20,
    gap: 16,
  },
  readingHeader: { alignItems: "center", gap: 4 },
  readingNumber: {
    fontFamily: "Inter_400Regular",
    fontSize: 13,
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  readingName: {
    fontFamily: "Inter_700Bold",
    fontSize: 26,
    letterSpacing: -0.5,
  },
  readingCenter: { alignItems: "center", paddingVertical: 8 },
  readingDesc: {
    fontFamily: "Inter_400Regular",
    fontSize: 15,
    lineHeight: 24,
    textAlign: "center",
  },
  section: {
    borderTopWidth: 1,
    paddingTop: 16,
    gap: 10,
  },
  sectionTitle: {
    fontFamily: "Inter_700Bold",
    fontSize: 13,
    textTransform: "uppercase",
    letterSpacing: 0.8,
  },
  clItem: { gap: 2 },
  clNum: { fontFamily: "Inter_600SemiBold", fontSize: 13 },
  clText: { fontFamily: "Inter_400Regular", fontSize: 14, lineHeight: 20 },
  changedRow: { flexDirection: "row", gap: 16, alignItems: "flex-start" },
  changedName: { fontFamily: "Inter_700Bold", fontSize: 16 },
  actionRow: { flexDirection: "row" },
  saveBtn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 14,
    borderRadius: 12,
  },
  saveBtnText: { fontFamily: "Inter_600SemiBold", fontSize: 15 },
  infoBox: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    gap: 8,
  },
  infoTitle: {
    fontFamily: "Inter_700Bold",
    fontSize: 14,
    textTransform: "uppercase",
    letterSpacing: 0.8,
  },
  infoText: {
    fontFamily: "Inter_400Regular",
    fontSize: 14,
    lineHeight: 22,
  },
});
