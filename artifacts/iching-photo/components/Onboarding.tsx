import AsyncStorage from "@react-native-async-storage/async-storage";
import { BackgroundArt } from "@/components/BackgroundArt";
import React, { useRef, useState } from "react";
import {
  Dimensions,
  FlatList,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
  useColorScheme,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Colors from "@/constants/colors";

const ONBOARDED_KEY = "iching_onboarded_v1";
const { width: SW } = Dimensions.get("window");

export async function checkShouldShowOnboarding(): Promise<boolean> {
  const val = await AsyncStorage.getItem(ONBOARDED_KEY);
  return !val;
}

export async function markOnboarded(): Promise<void> {
  await AsyncStorage.setItem(ONBOARDED_KEY, "1");
}

const SLIDES = [
  {
    symbol: "☯",
    accent: "#C9A84C",
    title: "Food4Thoth I Ching Oracle",
    body: "Welcome to a modern gateway to the ancient Book of Changes — one of humanity's oldest wisdom traditions. The I Ching guides reflection, not prediction. Let it be a mirror for your inner world.",
  },
  {
    symbol: "⚋  ━━━",
    accent: "#9B72CF",
    title: "Yin & Yang Lines",
    body: "Every hexagram is built from six lines:\n\n━━━  Yang — solid, active, creative\n⚋  Yin — broken, receptive, yielding\n\nChanging lines (value 6 or 9) transform into their opposite, revealing a second hexagram — the direction of change.",
  },
  {
    symbol: "☰ ☷ ☳ ☴\n☵ ☲ ☶ ☱",
    accent: "#C97B4C",
    title: "Four Ways to Cast",
    body: "Coin Toss — Instant randomness. Toss three coins six times.\n\nManual — Choose each line deliberately.\n\nFractal Oracle — Draw generative art; let the canvas speak.\n\nPhoto Oracle — A photograph's color and light reveals your hexagram.",
  },
  {
    symbol: "䷀",
    accent: "#4CAF7D",
    title: "Begin Your Journey",
    body: "Each of 64 hexagrams carries centuries of wisdom. Save readings to build your personal journal. Add notes, share insights, and let the patterns reveal themselves over time.\n\nThe oracle is ready. What question do you bring?",
  },
];

interface OnboardingProps {
  onComplete: () => void;
}

export function Onboarding({ onComplete }: OnboardingProps) {
  const scheme = useColorScheme();
  const C = Colors[scheme ?? "dark"];
  const insets = useSafeAreaInsets();
  const [page, setPage] = useState(0);
  const listRef = useRef<FlatList>(null);
  const isDark = (scheme ?? "dark") === "dark";

  const handleNext = () => {
    if (page < SLIDES.length - 1) {
      const next = page + 1;
      listRef.current?.scrollToIndex({ index: next, animated: true });
      setPage(next);
    } else {
      handleComplete();
    }
  };

  const handleComplete = async () => {
    await markOnboarded();
    onComplete();
  };

  const topPad = Platform.OS === "web" ? 40 : insets.top + 20;
  const botPad = Platform.OS === "web" ? 30 : insets.bottom + 20;

  return (
    <View style={[styles.root, { backgroundColor: isDark ? "#0D0D0D" : "#FAF6EC" }]}>
      <BackgroundArt />
      <FlatList
        ref={listRef}
        data={SLIDES}
        horizontal
        pagingEnabled
        scrollEnabled={false}
        showsHorizontalScrollIndicator={false}
        keyExtractor={(_, i) => String(i)}
        renderItem={({ item }) => (
          <View style={[styles.slide, { width: SW }]}>
            <View style={[styles.symbolBox, { backgroundColor: item.accent + "22" }]}>
              <Text style={[styles.symbol, { color: item.accent }]}>{item.symbol}</Text>
            </View>
            <Text style={[styles.slideTitle, { color: item.accent }]}>{item.title}</Text>
            <Text style={[styles.slideBody, { color: isDark ? "#E8D9B8" : "#333333" }]}>
              {item.body}
            </Text>
          </View>
        )}
      />

      <View style={[styles.footer, { paddingBottom: botPad, paddingTop: 16 }]}>
        <View style={styles.dotsRow}>
          {SLIDES.map((_, i) => (
            <View
              key={i}
              style={[
                styles.dot,
                {
                  backgroundColor:
                    i === page
                      ? SLIDES[page].accent
                      : isDark ? "#444" : "#CCC",
                  width: i === page ? 20 : 7,
                },
              ]}
            />
          ))}
        </View>

        <Pressable
          style={[styles.nextBtn, { backgroundColor: SLIDES[page].accent }]}
          onPress={handleNext}
        >
          <Text style={[styles.nextBtnText, { color: isDark ? "#0D0D0D" : "#FAF6EC" }]}>
            {page < SLIDES.length - 1 ? "Continue" : "Begin Your Journey"}
          </Text>
        </Pressable>

        {page < SLIDES.length - 1 && (
          <Pressable onPress={handleComplete} style={styles.skipBtn}>
            <Text style={[styles.skipText, { color: isDark ? "#888" : "#AAA" }]}>Skip</Text>
          </Pressable>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 9999,
    justifyContent: "space-between",
  },
  slide: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 36,
    gap: 24,
    paddingTop: 60,
  },
  symbolBox: {
    width: 120,
    height: 120,
    borderRadius: 60,
    alignItems: "center",
    justifyContent: "center",
  },
  symbol: {
    fontSize: 44,
    textAlign: "center",
    lineHeight: 56,
    fontFamily: "CormorantGaramond_400Regular",
    letterSpacing: 2,
  },
  slideTitle: {
    fontSize: 28,
    fontFamily: "CormorantGaramond_700Bold",
    textAlign: "center",
    letterSpacing: 1,
    lineHeight: 34,
  },
  slideBody: {
    fontSize: 15,
    fontFamily: "Inter_400Regular",
    textAlign: "center",
    lineHeight: 26,
  },
  footer: {
    alignItems: "center",
    paddingHorizontal: 24,
    gap: 14,
  },
  dotsRow: {
    flexDirection: "row",
    gap: 6,
    alignItems: "center",
  },
  dot: {
    height: 7,
    borderRadius: 4,
  },
  nextBtn: {
    width: "100%",
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: "center",
    shadowColor: "#C9A84C",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 6,
  },
  nextBtnText: {
    fontFamily: "Cinzel_600SemiBold",
    fontSize: 12,
    letterSpacing: 2,
  },
  skipBtn: {
    paddingVertical: 8,
  },
  skipText: {
    fontFamily: "Inter_400Regular",
    fontSize: 14,
  },
});
