import React, { useCallback, useState } from "react";
import {
  Dimensions,
  Image,
  ImageBackground,
  Platform,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";
import * as Haptics from "expo-haptics";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
  withTiming,
  Easing,
} from "react-native-reanimated";
import { RainbowGlowBorder } from "@/components/RainbowGlowBorder";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

const BUTTON_GAP = 8;
const GRID_PADDING = 12;
const CALC_PADDING = 10;
const GRID_COLS = 4;
const MAX_CALC_WIDTH = Math.min(SCREEN_WIDTH, 480);
const BUTTON_SIZE =
  (MAX_CALC_WIDTH - CALC_PADDING * 2 - GRID_PADDING * 2 - BUTTON_GAP * (GRID_COLS - 1)) /
  GRID_COLS;

type ButtonConfig = {
  label: string;
  type: "number" | "operator" | "function" | "clear" | "equals" | "special";
  action: string;
  span?: number;
};

const BUTTONS: ButtonConfig[] = [
  { label: "C", type: "clear", action: "clear" },
  { label: "DEL", type: "special", action: "del" },
  { label: "(", type: "special", action: "append:(" },
  { label: ")", type: "special", action: "append:)" },

  { label: "sin", type: "function", action: "append:sin(" },
  { label: "cos", type: "function", action: "append:cos(" },
  { label: "tan", type: "function", action: "append:tan(" },
  { label: "^", type: "operator", action: "append:^" },

  { label: "7", type: "number", action: "append:7" },
  { label: "8", type: "number", action: "append:8" },
  { label: "9", type: "number", action: "append:9" },
  { label: "/", type: "operator", action: "append:/" },

  { label: "4", type: "number", action: "append:4" },
  { label: "5", type: "number", action: "append:5" },
  { label: "6", type: "number", action: "append:6" },
  { label: "*", type: "operator", action: "append:*" },

  { label: "1", type: "number", action: "append:1" },
  { label: "2", type: "number", action: "append:2" },
  { label: "3", type: "number", action: "append:3" },
  { label: "-", type: "operator", action: "append:-" },

  { label: "0", type: "number", action: "append:0" },
  { label: ".", type: "number", action: "append:." },
  { label: "√", type: "function", action: "append:sqrt(" },
  { label: "+", type: "operator", action: "append:+" },

  { label: "=", type: "equals", action: "equals", span: 4 },
];

function evaluate(expr: string): number {
  const clean = expr
    .replace(/sqrt\(/g, "Math.sqrt(")
    .replace(/sin\(/g, "Math.sin(")
    .replace(/cos\(/g, "Math.cos(")
    .replace(/tan\(/g, "Math.tan(")
    .replace(/\^/g, "**");
  // eslint-disable-next-line no-new-func
  return Function(`"use strict"; return (${clean})`)();
}

function formatResult(n: number): string {
  if (!isFinite(n)) return "Error";
  const str = n.toPrecision(12);
  const parsed = parseFloat(str);
  return String(parsed);
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

function CalcButton({
  config,
  onPress,
}: {
  config: ButtonConfig;
  onPress: (action: string) => void;
}) {
  const scale = useSharedValue(1);
  const brightness = useSharedValue(1);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: brightness.value,
  }));

  const handlePress = () => {
    scale.value = withSequence(
      withTiming(0.88, { duration: 70, easing: Easing.out(Easing.quad) }),
      withSpring(1, { damping: 10, stiffness: 280 })
    );
    brightness.value = withSequence(
      withTiming(0.7, { duration: 70 }),
      withTiming(1, { duration: 150 })
    );
    if (Platform.OS !== "web") {
      Haptics.impactAsync(
        config.type === "equals"
          ? Haptics.ImpactFeedbackStyle.Medium
          : Haptics.ImpactFeedbackStyle.Light
      );
    }
    onPress(config.action);
  };

  const buttonWidth = config.span
    ? BUTTON_SIZE * config.span + BUTTON_GAP * (config.span - 1)
    : BUTTON_SIZE;

  const isSmallText =
    config.type === "function" || config.label === "DEL";

  return (
    <AnimatedPressable
      onPress={handlePress}
      style={[
        animStyle,
        {
          width: buttonWidth,
          height: BUTTON_SIZE * 0.75,
          borderRadius: 10,
          overflow: "hidden",
        },
      ]}
    >
      <RainbowGlowBorder
        style={{ flex: 1 }}
        innerStyle={styles.buttonInner}
        borderWidth={3}
        borderRadius={10}
      >
        <View style={styles.buttonDarkOverlay}>
          <Text
            style={[styles.buttonText, isSmallText && styles.buttonTextSmall]}
          >
            {config.label}
          </Text>
        </View>
      </RainbowGlowBorder>
    </AnimatedPressable>
  );
}

export default function Calculator() {
  const [expression, setExpression] = useState("0");
  const [isResult, setIsResult] = useState(false);
  const [showImage, setShowImage] = useState(true);
  const [clearLabel, setClearLabel] = useState<"C" | "AC">("C");
  const insets = useSafeAreaInsets();
  const imageOpacity = useSharedValue(1);

  const imageAnimStyle = useAnimatedStyle(() => ({
    opacity: imageOpacity.value,
  }));

  const fadeOutImage = () => {
    if (showImage) {
      imageOpacity.value = withTiming(0, { duration: 1000 });
      setTimeout(() => setShowImage(false), 1000);
    }
  };

  const handleAction = useCallback(
    (action: string) => {
      fadeOutImage();

      if (action === "clear") {
        if (clearLabel === "C") {
          setExpression("0");
          setClearLabel("AC");
          setIsResult(false);
        } else {
          setExpression("0");
          setClearLabel("C");
          setIsResult(false);
        }
        return;
      }

      if (action === "del") {
        setExpression((prev) => (prev.length <= 1 ? "0" : prev.slice(0, -1)));
        setClearLabel("C");
        setIsResult(false);
        return;
      }

      if (action === "equals") {
        try {
          const result = evaluate(expression);
          const formatted = formatResult(result);
          setExpression(formatted);
          setIsResult(true);
          setClearLabel("C");
        } catch {
          setExpression("Error");
          setIsResult(true);
        }
        return;
      }

      if (action.startsWith("append:")) {
        const char = action.slice(7);
        setClearLabel("C");
        setExpression((prev) => {
          const isOp = /^[+\-*/^]$/.test(char);
          if (prev === "0" && !isOp && char !== ".") return char;
          if (isResult && isOp) {
            setIsResult(false);
            return prev + char;
          }
          if (isResult) {
            setIsResult(false);
            return char;
          }
          return prev + char;
        });
      }
    },
    [expression, isResult, clearLabel, showImage]
  );

  const displayFontSize =
    expression.length > 18
      ? 22
      : expression.length > 12
      ? 28
      : expression.length > 7
      ? 36
      : 46;

  const topInset = Platform.OS === "web" ? 67 : insets.top;
  const bottomInset = Platform.OS === "web" ? 34 : insets.bottom;

  const BUTTONS_WITH_CLEAR = BUTTONS.map((b) =>
    b.action === "clear" ? { ...b, label: clearLabel } : b
  );

  return (
    <ImageBackground
      source={require("../assets/images/17background.png")}
      style={styles.background}
      resizeMode="cover"
    >
      <StatusBar barStyle="light-content" />
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={[
          styles.container,
          { paddingTop: topInset + 8, paddingBottom: bottomInset + 8 },
        ]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <RainbowGlowBorder
          style={styles.calculatorOuter}
          innerStyle={styles.calculatorInner}
          borderWidth={5}
          borderRadius={14}
        >
          <View style={styles.displayWrapper}>
            <View style={styles.display}>
              {showImage && (
                <Animated.View
                  style={[StyleSheet.absoluteFill, imageAnimStyle]}
                >
                  <Image
                    source={require("../assets/images/IMG_8154.png")}
                    style={styles.displayImage}
                    resizeMode="cover"
                  />
                </Animated.View>
              )}
              <Text
                style={[
                  styles.displayText,
                  { fontSize: displayFontSize },
                  isResult && styles.displayTextResult,
                ]}
                numberOfLines={2}
                adjustsFontSizeToFit
              >
                {expression}
              </Text>
            </View>
          </View>

          <View style={styles.buttonsGrid}>
            {BUTTONS_WITH_CLEAR.map((btn, i) => (
              <CalcButton key={i} config={btn} onPress={handleAction} />
            ))}
          </View>
        </RainbowGlowBorder>

        <Text style={styles.credit}>© 2024 De&apos;Jahn Bell | FOOD4THOTH</Text>
      </ScrollView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: "#2e3b4e",
  },
  container: {
    flexGrow: 1,
    paddingHorizontal: GRID_PADDING,
    justifyContent: "center",
    alignItems: "center",
  },
  calculatorOuter: {
    width: MAX_CALC_WIDTH,
  },
  calculatorInner: {
    backgroundColor: "#1a1a1a",
    borderRadius: 11,
    padding: 10,
    gap: 10,
  },
  displayWrapper: {
    width: "100%",
  },
  display: {
    minHeight: 80,
    backgroundColor: "#2c2c2c",
    borderRadius: 10,
    overflow: "hidden",
    padding: 10,
    justifyContent: "flex-end",
    alignItems: "flex-end",
  },
  displayImage: {
    width: "100%",
    height: "100%",
    borderRadius: 10,
  },
  displayText: {
    color: "#ffffff",
    fontFamily: "Inter_700Bold",
    textAlign: "right",
  },
  displayTextResult: {
    color: "#00ff99",
  },
  buttonsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: BUTTON_GAP,
  },
  buttonInner: {
    flex: 1,
    borderRadius: 7,
    overflow: "hidden",
  },
  buttonDarkOverlay: {
    flex: 1,
    margin: 4,
    backgroundColor: "#2c2c2c",
    borderRadius: 6,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonText: {
    color: "#ffffff",
    fontFamily: "Inter_600SemiBold",
    fontSize: 20,
  },
  buttonTextSmall: {
    fontSize: 15,
  },
  credit: {
    color: "rgba(255,255,255,0.4)",
    fontFamily: "Inter_400Regular",
    fontSize: 11,
    textAlign: "center",
    marginTop: 8,
  },
});
