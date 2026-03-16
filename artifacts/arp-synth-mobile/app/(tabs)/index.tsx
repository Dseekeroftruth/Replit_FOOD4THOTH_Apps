import React, { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import Colors from "@/constants/colors";

const C = Colors.dark;

const WEB_APP_URL = `https://${process.env.EXPO_PUBLIC_DOMAIN}/`;

// ── Web platform: render a plain iframe ──────────────────────────────────────
function SynthIframe({ tabBarHeight }: { tabBarHeight: number }) {
  const [key, setKey] = useState(0);
  return (
    <View style={{ flex: 1, paddingBottom: tabBarHeight }}>
      {/* @ts-ignore — iframe is valid in React Native Web */}
      <iframe
        key={key}
        src={WEB_APP_URL}
        style={{
          width: "100%",
          height: "100%",
          border: "none",
          backgroundColor: C.background,
        }}
        allow="autoplay; microphone; camera"
        allowFullScreen
      />
      <TouchableOpacity
        style={styles.iframeReload}
        onPress={() => setKey(k => k + 1)}
        hitSlop={12}
      >
        <Feather name="refresh-cw" size={14} color={C.textSecondary} />
      </TouchableOpacity>
    </View>
  );
}

// ── Native platform: react-native-webview ────────────────────────────────────
function SynthWebView({ tabBarHeight }: { tabBarHeight: number }) {
  // Lazy import so the module isn't resolved on web
  const { WebView } = require("react-native-webview");
  const webViewRef = useRef<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Safety valve — hide the spinner after 12 s no matter what
  useEffect(() => {
    timerRef.current = setTimeout(() => setLoading(false), 12000);
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, []);

  function handleLoadEnd() {
    if (timerRef.current) clearTimeout(timerRef.current);
    setLoading(false);
  }

  function reload() {
    setError(false);
    setLoading(true);
    timerRef.current = setTimeout(() => setLoading(false), 12000);
    webViewRef.current?.reload();
  }

  return (
    <View style={{ flex: 1, paddingBottom: tabBarHeight }}>
      {!error && (
        <WebView
          ref={webViewRef}
          source={{ uri: WEB_APP_URL }}
          style={[styles.webView, loading && { opacity: 0 }]}
          onLoad={handleLoadEnd}
          onLoadEnd={handleLoadEnd}
          onError={() => { handleLoadEnd(); setError(true); }}
          onHttpError={() => { handleLoadEnd(); setError(true); }}
          allowsInlineMediaPlayback
          mediaPlaybackRequiresUserAction={false}
          javaScriptEnabled
          domStorageEnabled
          mixedContentMode="always"
        />
      )}

      {loading && !error && (
        <View style={styles.loadingOverlay}>
          <ActivityIndicator size="large" color={C.tintLight} />
          <Text style={styles.loadingText}>Loading Synth…</Text>
        </View>
      )}

      {error && (
        <View style={styles.errorContainer}>
          <Feather name="wifi-off" size={48} color={C.textSecondary} />
          <Text style={styles.errorTitle}>Could not load the synth</Text>
          <Text style={styles.errorSub}>Check your connection and try again.</Text>
          <TouchableOpacity style={styles.retryBtn} onPress={reload}>
            <Text style={styles.retryText}>Try Again</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

// ── Screen ────────────────────────────────────────────────────────────────────
export default function SynthScreen() {
  const insets = useSafeAreaInsets();
  // Standard tab bar content height (49 on iOS, ~56 on Android) + home indicator
  const tabBarHeight = insets.bottom + 60;

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <View style={styles.dot} />
          <Text style={styles.headerTitle}>Arp Synth Sequencer</Text>
        </View>
      </View>

      {Platform.OS === "web"
        ? <SynthIframe tabBarHeight={tabBarHeight} />
        : <SynthWebView tabBarHeight={tabBarHeight} />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: C.background,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: C.surface,
    borderBottomWidth: 1,
    borderBottomColor: C.border,
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: C.tintLight,
  },
  headerTitle: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 15,
    color: C.text,
    letterSpacing: -0.2,
  },
  iframeReload: {
    position: "absolute",
    top: 10,
    right: 12,
    backgroundColor: "rgba(0,0,0,0.4)",
    borderRadius: 14,
    padding: 6,
  },
  webView: {
    flex: 1,
    backgroundColor: C.background,
  },
  loadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: C.background,
    alignItems: "center",
    justifyContent: "center",
    gap: 16,
  },
  loadingText: {
    fontFamily: "Inter_400Regular",
    fontSize: 14,
    color: C.textSecondary,
  },
  errorContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 32,
    gap: 12,
  },
  errorTitle: {
    fontFamily: "Inter_700Bold",
    fontSize: 20,
    color: C.text,
    textAlign: "center",
    marginTop: 8,
  },
  errorSub: {
    fontFamily: "Inter_400Regular",
    fontSize: 14,
    color: C.textSecondary,
    textAlign: "center",
    lineHeight: 20,
  },
  retryBtn: {
    marginTop: 8,
    backgroundColor: C.tint,
    paddingHorizontal: 28,
    paddingVertical: 12,
    borderRadius: 24,
  },
  retryText: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 15,
    color: "#fff",
  },
});
