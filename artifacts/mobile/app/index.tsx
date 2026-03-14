import React, { useCallback, useState } from "react";
import {
  Dimensions,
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

import Colors from "@/constants/colors";
import { RainbowGlowBorder } from "@/components/RainbowGlowBorder";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

const BUTTON_GAP = 10;
const GRID_PADDING = 14;
const GRID_COLS = 4;
const BUTTON_SIZE =
  (SCREEN_WIDTH - GRID_PADDING * 2 - BUTTON_GAP * (GRID_COLS - 1)) / GRID_COLS;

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
  { label: "x²", type: "function", action: "append:^2" },

  { label: "7", type: "number", action: "append:7" },
  { label: "8", type: "number", action: "append:8" },
  { label: "9", type: "number", action: "append:9" },
  { label: "÷", type: "operator", action: "append:/" },

  { label: "4", type: "number", action: "append:4" },
  { label: "5", type: "number", action: "append:5" },
  { label: "6", type: "number", action: "append:6" },
  { label: "×", type: "operator", action: "append:*" },

  { label: "1", type: "number", action: "append:1" },
  { label: "2", type: "number", action: "append:2" },
  { label: "3", type: "number", action: "append:3" },
  { label: "−", type: "operator", action: "append:-" },

  { label: "0", type: "number", action: "append:0" },
  { label: ".", type: "number", action: "append:." },
  { label: "√", type: "function", action: "append:sqrt(" },
  { label: "+", type: "operator", action: "append:+" },

  { label: "=", type: "equals", action: "equals", span: 4 },
];

function evaluate(expr: string): number {
  const clean = expr
    .replace(/√/g, "Math.sqrt")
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

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePress = () => {
    scale.value = withSequence(
      withTiming(0.88, { duration: 80, easing: Easing.out(Easing.quad) }),
      withSpring(1, { damping: 12, stiffness: 300 })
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

  const isEquals = config.type === "equals";
  const isOperator = config.type === "operator";
  const isFunction = config.type === "function";
  const isClear = config.type === "clear";

  const buttonWidth = config.span
    ? BUTTON_SIZE * config.span + BUTTON_GAP * (config.span - 1)
    : BUTTON_SIZE;

  return (
    <AnimatedPressable
      onPress={handlePress}
      style={[
        animStyle,
        {
          width: buttonWidth,
          height: BUTTON_SIZE * 0.78,
          borderRadius: 14,
          overflow: "visible",
        },
      ]}
    >
      <RainbowGlowBorder
        style={styles.buttonInner}
        innerStyle={[
          styles.buttonContent,
          isEquals && styles.buttonEquals,
          isOperator && styles.buttonOperator,
          isFunction && styles.buttonFunction,
          isClear && styles.buttonClear,
        ]}
        borderWidth={isEquals ? 2 : 1.5}
        borderRadius={14}
        animate={isEquals || isOperator}
      >
        <Text
          style={[
            styles.buttonText,
            isFunction && styles.buttonTextSmall,
            isEquals && styles.buttonTextEquals,
          ]}
        >
          {config.label}
        </Text>
      </RainbowGlowBorder>
    </AnimatedPressable>
  );
}

export default function Calculator() {
  const [expression, setExpression] = useState("0");
  const [isResult, setIsResult] = useState(false);
  const [prevExpression, setPrevExpression] = useState("");
  const insets = useSafeAreaInsets();

  const displayScale = useSharedValue(1);

  const displayAnimStyle = useAnimatedStyle(() => ({
    transform: [{ scale: displayScale.value }],
  }));

  const flashDisplay = () => {
    displayScale.value = withSequence(
      withTiming(0.97, { duration: 60 }),
      withSpring(1, { damping: 8, stiffness: 200 })
    );
  };

  const handleAction = useCallback(
    (action: string) => {
      if (action === "clear") {
        setExpression("0");
        setPrevExpression("");
        setIsResult(false);
        return;
      }

      if (action === "del") {
        setExpression((prev) => {
          if (prev.length <= 1) return "0";
          return prev.slice(0, -1);
        });
        setIsResult(false);
        return;
      }

      if (action === "equals") {
        try {
          const result = evaluate(expression);
          const formatted = formatResult(result);
          setPrevExpression(expression + " =");
          setExpression(formatted);
          setIsResult(true);
          flashDisplay();
        } catch {
          setPrevExpression(expression);
          setExpression("Error");
          setIsResult(true);
        }
        return;
      }

      if (action.startsWith("append:")) {
        const char = action.slice(7);
        setExpression((prev) => {
          if (prev === "0" && char !== "." && !/[+\-*/^]/.test(char)) {
            return char;
          }
          if (isResult && /[+\-*/^]/.test(char)) {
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
    [expression, isResult]
  );

  const displayFontSize =
    expression.length > 18
      ? 22
      : expression.length > 12
      ? 28
      : expression.length > 7
      ? 36
      : 48;

  const topInset = Platform.OS === "web" ? 67 : insets.top;
  const bottomInset = Platform.OS === "web" ? 34 : insets.bottom;

  return (
    <View
      style={[
        styles.container,
        { paddingTop: topInset + 12, paddingBottom: bottomInset + 8 },
      ]}
    >
      <StatusBar barStyle="light-content" />

      <View style={styles.titleRow}>
        <Text style={styles.appTitle}>GLO-CALCULATO</Text>
      </View>

      <View style={styles.displayWrapper}>
        <RainbowGlowBorder
          style={styles.displayOuter}
          innerStyle={styles.displayInner}
          borderWidth={3}
          borderRadius={20}
          animate
        >
          <View style={styles.displayContent}>
            {prevExpression ? (
              <Text style={styles.prevExpression} numberOfLines={1}>
                {prevExpression}
              </Text>
            ) : null}
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.displayScrollContent}
            >
              <Animated.Text
                style={[
                  styles.displayText,
                  { fontSize: displayFontSize },
                  displayAnimStyle,
                  isResult && styles.displayTextResult,
                ]}
                numberOfLines={1}
                adjustsFontSizeToFit
              >
                {expression}
              </Animated.Text>
            </ScrollView>
          </View>
        </RainbowGlowBorder>
      </View>

      <View style={styles.buttonsGrid}>
        {BUTTONS.map((btn, i) => (
          <CalcButton key={i} config={btn} onPress={handleAction} />
        ))}
      </View>

      <Text style={styles.credit}>by De&apos;Jahn Bell | FOOD4THOTH</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    paddingHorizontal: GRID_PADDING,
  },
  titleRow: {
    alignItems: "center",
    marginBottom: 10,
  },
  appTitle: {
    fontFamily: "Inter_700Bold",
    fontSize: 18,
    letterSpacing: 4,
    color: Colors.textSecondary,
    textTransform: "uppercase",
  },
  displayWrapper: {
    marginBottom: 16,
  },
  displayOuter: {
    width: "100%",
  },
  displayInner: {
    borderRadius: 18,
    backgroundColor: Colors.display,
    minHeight: 110,
    padding: 16,
    justifyContent: "flex-end",
  },
  displayContent: {
    flex: 1,
    justifyContent: "flex-end",
  },
  displayScrollContent: {
    flexGrow: 1,
    justifyContent: "flex-end",
    alignItems: "center",
  },
  prevExpression: {
    fontFamily: "Inter_400Regular",
    fontSize: 14,
    color: Colors.textMuted,
    textAlign: "right",
    marginBottom: 4,
  },
  displayText: {
    fontFamily: "Inter_700Bold",
    color: Colors.text,
    textAlign: "right",
  },
  displayTextResult: {
    color: Colors.accent,
  },
  buttonsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: BUTTON_GAP,
    justifyContent: "flex-start",
  },
  buttonInner: {
    flex: 1,
  },
  buttonContent: {
    flex: 1,
    backgroundColor: Colors.buttonDark,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 12,
  },
  buttonEquals: {
    backgroundColor: "#001a3a",
  },
  buttonOperator: {
    backgroundColor: "#1a1a2e",
  },
  buttonFunction: {
    backgroundColor: "#0d1f1a",
  },
  buttonClear: {
    backgroundColor: "#2a0f0f",
  },
  buttonText: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 20,
    color: Colors.text,
  },
  buttonTextSmall: {
    fontSize: 15,
    color: Colors.accent,
  },
  buttonTextEquals: {
    color: "#5aafff",
    fontSize: 26,
  },
  credit: {
    fontFamily: "Inter_400Regular",
    fontSize: 11,
    color: Colors.textMuted,
    textAlign: "center",
    marginTop: 10,
  },
});
