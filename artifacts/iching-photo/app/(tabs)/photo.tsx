import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import * as ImagePicker from "expo-image-picker";
import React, { useRef, useState } from "react";
import {
  ActivityIndicator,
  Dimensions,
  Image,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useColorScheme,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { WebView } from "react-native-webview";
import Colors from "@/constants/colors";
import { HexagramDisplay } from "@/components/HexagramDisplay";
import { useIChing, LineValue } from "@/context/IChingContext";

const { width: SCREEN_W } = Dimensions.get("window");
const CANVAS_SIZE = Math.min(SCREEN_W - 40, 320);

function buildPhotoHtml(isDark: boolean): string {
  const bg = isDark ? "#0D0D0D" : "#FAF6EC";
  return `<!DOCTYPE html>
<html>
<head>
<meta name="viewport" content="width=device-width, initial-scale=1"/>
<style>
* { margin:0; padding:0; box-sizing:border-box; }
body { background:${bg}; }
canvas { display:block; }
</style>
</head>
<body>
<canvas id="c" width="${CANVAS_SIZE}" height="${CANVAS_SIZE}" style="display:none;"></canvas>
<script>
const canvas = document.getElementById('c');
const ctx = canvas.getContext('2d');

window.addEventListener('message', function(e) {
  try {
    const msg = JSON.parse(e.data);
    if (msg.type === 'analyze' && msg.dataUrl) {
      const img = new Image();
      img.onload = function() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const d = imageData.data;
        let total = 0;
        for (let i = 0; i < d.length; i += 4) {
          total += d[i] + d[i+1] + d[i+2];
        }
        window.ReactNativeWebView && window.ReactNativeWebView.postMessage(JSON.stringify({ type: 'pixels', total: total }));
      };
      img.src = msg.dataUrl;
    }
  } catch(err) {
    window.ReactNativeWebView && window.ReactNativeWebView.postMessage(JSON.stringify({ type: 'error', msg: err.toString() }));
  }
});
</script>
</body>
</html>`;
}

export default function PhotoScreen() {
  const insets = useSafeAreaInsets();
  const scheme = useColorScheme();
  const C = Colors[scheme ?? "dark"];
  const { buildReading, saveReading } = useIChing();

  const webviewRef = useRef<any>(null);
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [reading, setReading] = useState<ReturnType<typeof buildReading> | null>(null);
  const [saved, setSaved] = useState(false);
  const [webViewReady, setWebViewReady] = useState(false);
  const pendingAnalysis = useRef<string | null>(null);

  const isDark = (scheme ?? "dark") === "dark";
  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const botPad = Platform.OS === "web" ? 34 : insets.bottom;

  const handlePickPhoto = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
      base64: true,
    });

    if (!result.canceled && result.assets[0]) {
      const asset = result.assets[0];
      setPhotoUri(asset.uri);
      setReading(null);
      setSaved(false);

      if (asset.base64) {
        const dataUrl = `data:image/jpeg;base64,${asset.base64}`;
        if (webViewReady && webviewRef.current) {
          setAnalyzing(true);
          webviewRef.current.postMessage(
            JSON.stringify({ type: "analyze", dataUrl })
          );
        } else {
          pendingAnalysis.current = dataUrl;
        }
      }
    }
  };

  const handleWebViewReady = () => {
    setWebViewReady(true);
    if (pendingAnalysis.current && webviewRef.current) {
      setAnalyzing(true);
      webviewRef.current.postMessage(
        JSON.stringify({ type: "analyze", dataUrl: pendingAnalysis.current })
      );
      pendingAnalysis.current = null;
    }
  };

  const handleWebViewMessage = (event: any) => {
    try {
      const msg = JSON.parse(event.nativeEvent.data);
      if (msg.type === "pixels") {
        const total: number = msg.total;
        const modValue = total % 262144;
        let octalStr = modValue.toString(8).padStart(6, "0");
        const digitToLine: Record<string, number> = {
          "0": 6, "1": 7, "2": 7, "3": 7,
          "4": 8, "5": 8, "6": 8, "7": 9,
        };
        const lineNumbers = Array.from(octalStr).map((d) => digitToLine[d]);
        const lines: LineValue[] = [];
        const changedLines: LineValue[] = [];
        lineNumbers.forEach((num) => {
          if (num === 6) { lines.push("open"); changedLines.push("closed"); }
          else if (num === 7) { lines.push("closed"); changedLines.push("closed"); }
          else if (num === 8) { lines.push("open"); changedLines.push("open"); }
          else if (num === 9) { lines.push("closed"); changedLines.push("open"); }
        });
        const r = buildReading(lines, changedLines, "photo");
        setReading(r);
        setSaved(false);
        setAnalyzing(false);
        if (Platform.OS !== "web") {
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        }
      }
    } catch {}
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
    setReading(null);
    setSaved(false);
    setAnalyzing(false);
  };

  return (
    <ScrollView
      style={[styles.root, { backgroundColor: C.background }]}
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

      <View style={styles.uploadSection}>
        <Pressable
          style={[
            styles.uploadArea,
            {
              borderColor: photoUri ? C.accent : C.border,
              backgroundColor: C.surface,
            },
          ]}
          onPress={handlePickPhoto}
        >
          {photoUri ? (
            <>
              <Image
                source={{ uri: photoUri }}
                style={styles.photoPreview}
                resizeMode="cover"
              />
              {analyzing && (
                <View style={styles.analyzingOverlay}>
                  <ActivityIndicator size="large" color={C.accent} />
                  <Text style={[styles.analyzingText, { color: C.accent }]}>
                    Analyzing...
                  </Text>
                </View>
              )}
            </>
          ) : (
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
          )}
        </Pressable>
      </View>

      <View style={styles.buttonRow}>
        <Pressable
          style={[styles.selectBtn, { backgroundColor: C.accent }]}
          onPress={handlePickPhoto}
        >
          <Feather name="image" size={18} color={C.background} />
          <Text style={[styles.selectBtnText, { color: C.background }]}>
            {photoUri ? "Choose Different" : "Choose Photo"}
          </Text>
        </Pressable>

        {photoUri && (
          <Pressable
            style={[styles.clearBtn, { borderColor: C.border }]}
            onPress={handleClear}
          >
            <Feather name="x" size={18} color={C.textMuted} />
          </Pressable>
        )}
      </View>

      <View style={{ display: "none" }}>
        <WebView
          ref={webviewRef}
          source={{ html: buildPhotoHtml(isDark) }}
          style={{ width: 1, height: 1 }}
          onLoad={handleWebViewReady}
          onMessage={handleWebViewMessage}
          originWhitelist={["*"]}
          javaScriptEnabled
        />
      </View>

      {reading && !analyzing && (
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

      <View
        style={[styles.infoBox, { backgroundColor: C.surface, borderColor: C.border }]}
      >
        <Text style={[styles.infoTitle, { color: C.accent }]}>How It Works</Text>
        <Text style={[styles.infoText, { color: C.textSecondary }]}>
          Your photo's color composition and brightness are analyzed to produce
          a unique hexagram. The RGB values are summed and converted through
          the traditional yarrow stalk method to determine each of the 6 lines.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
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
    width: "100%",
    height: "100%",
  },
  analyzingOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.6)",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
  },
  analyzingText: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 16,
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
    shadowColor: "#C9A84C",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 8,
  },
  selectBtnText: { fontFamily: "Inter_700Bold", fontSize: 16 },
  clearBtn: {
    width: 52,
    height: 52,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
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
