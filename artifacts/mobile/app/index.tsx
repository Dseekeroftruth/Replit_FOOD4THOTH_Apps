import React, { useCallback, useState } from "react";
import {
  Dimensions,
  Image,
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
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import { RainbowBody } from "@/components/RainbowGlowBorder";

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get("window");

// Max calculator width (mobile-sized even on web)
const MAX_CALC_WIDTH = Math.min(SCREEN_WIDTH - 24, 420);

// Gap between buttons (this reveals the rainbow gradient underneath)
const BUTTON_GAP = 6;
// Padding inside the calculator body (reveals gradient as outer border)
const BODY_PADDING = 6;
// Number of button columns
const GRID_COLS = 4;

const BUTTON_SIZE =
  (MAX_CALC_WIDTH - BODY_PADDING * 2 - BUTTON_GAP * (GRID_COLS - 1)) / GRID_COLS;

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
  return String(parseFloat(n.toPrecision(12)));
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

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePress = () => {
    scale.value = withSequence(
      withTiming(0.87, { duration: 70, easing: Easing.out(Easing.quad) }),
      withSpring(1, { damping: 10, stiffness: 260 })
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
  const buttonHeight = BUTTON_SIZE * 0.67;
  const isSmall = config.type === "function" || config.label === "DEL";

  return (
    <AnimatedPressable onPress={handlePress} style={animStyle}>
      {/* Dark button face — sits on top of the rainbow body gradient */}
      <View
        style={{
          width: buttonWidth,
          height: buttonHeight,
          borderRadius: 9,
          backgroundColor: "#1e1e1e",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Text
          style={[
            styles.buttonText,
            isSmall && styles.buttonTextSmall,
            config.type === "equals" && styles.buttonTextEquals,
          ]}
        >
          {config.label}
        </Text>
      </View>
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
      imageOpacity.value = withTiming(0, { duration: 900 });
      setTimeout(() => setShowImage(false), 950);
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
        setExpression((p) => (p.length <= 1 ? "0" : p.slice(0, -1)));
        setClearLabel("C");
        setIsResult(false);
        return;
      }
      if (action === "equals") {
        try {
          const r = evaluate(expression);
          setExpression(formatResult(r));
          setIsResult(true);
        } catch {
          setExpression("Error");
          setIsResult(true);
        }
        setClearLabel("C");
        return;
      }
      if (action.startsWith("append:")) {
        const char = action.slice(7);
        setClearLabel("C");
        setExpression((prev) => {
          const isOp = /^[+\-*/^]$/.test(char);
          if (prev === "0" && !isOp && char !== ".") return char;
          if (isResult && isOp) { setIsResult(false); return prev + char; }
          if (isResult) { setIsResult(false); return char; }
          return prev + char;
        });
      }
    },
    [expression, isResult, clearLabel, showImage]
  );

  const displayFontSize =
    expression.length > 18 ? 20
    : expression.length > 12 ? 26
    : expression.length > 7  ? 34
    : 44;

  const topInset = Platform.OS === "web" ? 67 : insets.top;
  const bottomInset = Platform.OS === "web" ? 34 : insets.bottom;

  const BUTTONS_WITH_CLEAR = BUTTONS.map((b) =>
    b.action === "clear" ? { ...b, label: clearLabel } : b
  );

  // Display height — tall enough to show the full face with eyes + mouth
  const DISPLAY_HEIGHT = BUTTON_SIZE * 1.45;

  return (
    <View style={styles.root}>
      {/* Background image anchored to BOTTOM — shows colorful sides & bottom, hides dark top */}
      <Image
        source={require("../assets/images/17background.png")}
        style={[
          styles.bgImage,
          {
            width: SCREEN_WIDTH,
            height: SCREEN_HEIGHT + 320,
            bottom: 0,
          },
        ]}
        resizeMode="cover"
      />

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
        {/* ONE rainbow body wrapping everything — gradient shows through button gaps as seamless border */}
        <RainbowBody
          style={{ width: MAX_CALC_WIDTH }}
          borderRadius={18}
        >
          {/* All content sits on top of the gradient with padding that reveals it as borders */}
          <View style={[styles.calcBody, { padding: BODY_PADDING, gap: BODY_PADDING }]}>

            {/* Display — face image + expression text */}
            <View style={[styles.display, { height: DISPLAY_HEIGHT }]}>
              {showImage && (
                <Animated.View
                  style={[
                    StyleSheet.absoluteFill,
                    imageAnimStyle,
                    { alignItems: "center", justifyContent: "center" },
                  ]}
                >
                  <Image
                    source={require("../assets/images/IMG_8154.png")}
                    style={{ width: "100%", height: "100%" }}
                    resizeMode="cover"
                  />
                </Animated.View>
              )}
              {/* Expression text — shown over the face, bottom-right */}
              {(!showImage || expression !== "0") && (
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
              )}
            </View>

            {/* Button grid — dark buttons reveal rainbow gradient through gaps */}
            <View style={[styles.buttonsGrid, { gap: BUTTON_GAP }]}>
              {BUTTONS_WITH_CLEAR.map((btn, i) => (
                <CalcButton key={i} config={btn} onPress={handleAction} />
              ))}
            </View>
          </View>
        </RainbowBody>

        <Text style={styles.credit}>© 2024 De&apos;Jahn Bell | FOOD4THOTH</Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: "#16222a",
    overflow: "hidden",
  },
  bgImage: {
    position: "absolute",
    left: 0,
  },
  container: {
    flexGrow: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 12,
  },
  calcBody: {
    backgroundColor: "transparent",
  },
  display: {
    backgroundColor: "#2c2c2c",
    borderRadius: 11,
    overflow: "hidden",
    justifyContent: "flex-end",
    alignItems: "flex-end",
    padding: 10,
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
  },
  buttonText: {
    color: "#ffffff",
    fontFamily: "Inter_600SemiBold",
    fontSize: 20,
  },
  buttonTextSmall: {
    fontSize: 15,
  },
  buttonTextEquals: {
    fontSize: 24,
  },
  credit: {
    color: "rgba(255,255,255,0.35)",
    fontFamily: "Inter_400Regular",
    fontSize: 11,
    textAlign: "center",
    marginTop: 10,
  },
});
