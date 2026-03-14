import React, { useCallback, useState } from "react";
import { useRouter } from "expo-router";
import { useSubscription } from "@/lib/revenuecat";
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
  ViewStyle,
  useWindowDimensions,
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
import { RainbowGlowBorder, RainbowBody, computeGradientSize } from "@/components/RainbowGlowBorder";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

const MAX_CALC_WIDTH = Math.min(SCREEN_WIDTH - 24, 420);

// Border ring width for the outer calculator border
const CALC_BORDER = 6;
// Gap between buttons (shows the rainbow body background through)
const BUTTON_GAP = 6;
// Padding of the dark button area inside RainbowBody
const BODY_PAD = 7;
const GRID_COLS = 4;

const BUTTON_SIZE =
  (MAX_CALC_WIDTH - CALC_BORDER * 2 - BODY_PAD * 2 - BUTTON_GAP * (GRID_COLS - 1)) / GRID_COLS;

// Inner display dimensions (inside both the border ring and body padding)
const DISPLAY_WIDTH = MAX_CALC_WIDTH - CALC_BORDER * 2 - BODY_PAD * 2;
const DISPLAY_HEIGHT = BUTTON_SIZE * 1.45;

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

/**
 * Code-drawn face for the calculator display.
 * Matches the reference: mint-green background, two tall oval eyes, gentle smile arc.
 * Fades out on first button press via the parent Animated.View.
 */
function FaceDisplay({ style }: { style?: ViewStyle }) {
  const w = DISPLAY_WIDTH;
  const h = DISPLAY_HEIGHT;

  const eyeW = Math.round(w * 0.09);
  const eyeH = Math.round(h * 0.40);
  const eyeTop = h * 0.10;
  const leftEyeLeft = w * 0.28 - eyeW / 2;
  const rightEyeLeft = w * 0.72 - eyeW / 2;

  // Smile: overflow-hidden container clips a circle so only the bottom arc
  // (the actual smile curve) is visible. Circle diameter = container width.
  // circleTopOffset = -(D - containerH) pushes the circle UP so its bottom
  // arc curves down through the container, creating a smile shape.
  const smileW = w * 0.34;
  const smileContainerH = Math.round(smileW * 0.22);
  const smileLeft = w / 2 - smileW / 2;
  const smileTop = h * 0.63;
  const circleTopOffset = -(smileW - smileContainerH);

  return (
    <View
      style={[
        StyleSheet.absoluteFill,
        { backgroundColor: "#c4edd6", overflow: "hidden" },
        style,
      ]}
    >
      {/* Left eye */}
      <View
        style={{
          position: "absolute",
          left: leftEyeLeft,
          top: eyeTop,
          width: eyeW,
          height: eyeH,
          borderRadius: eyeW,
          backgroundColor: "#1a1a1a",
        }}
      />
      {/* Right eye */}
      <View
        style={{
          position: "absolute",
          left: rightEyeLeft,
          top: eyeTop,
          width: eyeW,
          height: eyeH,
          borderRadius: eyeW,
          backgroundColor: "#1a1a1a",
        }}
      />
      {/* Smile — overflow:hidden clips the full circle to reveal only the top arc */}
      <View
        style={{
          position: "absolute",
          left: smileLeft,
          top: smileTop,
          width: smileW,
          height: smileContainerH,
          overflow: "hidden",
        }}
      >
        <View
          style={{
            position: "absolute",
            top: circleTopOffset,
            left: 0,
            width: smileW,
            height: smileW,
            borderRadius: smileW / 2,
            borderWidth: 2.5,
            borderColor: "#2a2a2a",
            backgroundColor: "transparent",
          }}
        />
      </View>
    </View>
  );
}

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

  const btnBorderWidth = 3;
  const btnBorderRadius = 10;
  const buttonWidth = config.span
    ? BUTTON_SIZE * config.span + BUTTON_GAP * (config.span - 1)
    : BUTTON_SIZE;
  const buttonHeight = BUTTON_SIZE * 0.68;
  const isSmall = config.type === "function" || config.label === "DEL";

  // Size the gradient square to just cover this button's diagonal.
  // This ensures the FULL rainbow spectrum spans the visible border area
  // instead of showing only one hue from a 1200px-wide gradient.
  const btnGradientSize = computeGradientSize(buttonWidth, buttonHeight);

  return (
    <AnimatedPressable onPress={handlePress} style={animStyle}>
      {/* Layer 3: each button has its OWN rainbow glowing border */}
      <RainbowGlowBorder
        borderWidth={btnBorderWidth}
        borderRadius={btnBorderRadius}
        duration={2500}
        gradientSize={btnGradientSize}
        cycles={3}
        style={{ width: buttonWidth, height: buttonHeight }}
        innerStyle={{ backgroundColor: "#1c1c1c" }}
      >
        <View style={styles.buttonFace}>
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
      </RainbowGlowBorder>
    </AnimatedPressable>
  );
}

function DonationButton() {
  const router = useRouter();
  const { isSupporter } = useSubscription();
  return (
    <Pressable
      style={donationStyles.btn}
      onPress={() => router.push("/donate")}
    >
      <Text style={donationStyles.medal}>🏅</Text>
      <Text style={donationStyles.txt}>
        {isSupporter ? "V.I.P. Donor" : "Support Glo-CALCULATO"}
      </Text>
    </Pressable>
  );
}

const donationStyles = StyleSheet.create({
  btn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: "rgba(30,30,30,0.85)",
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    marginTop: 14,
    borderWidth: 1,
    borderColor: "#333",
  },
  medal: { fontSize: 18 },
  txt: { color: "#ccc", fontSize: 14, fontWeight: "600" },
});

export default function Calculator() {
  const [expression, setExpression] = useState("0");
  const [isResult, setIsResult] = useState(false);
  const [showImage, setShowImage] = useState(true);
  const [clearLabel, setClearLabel] = useState<"C" | "AC">("C");
  const insets = useSafeAreaInsets();
  const { width: screenW, height: screenH } = useWindowDimensions();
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

  const fadeInImage = () => {
    setShowImage(true);
    imageOpacity.value = withTiming(1, { duration: 500 });
  };

  const handleAction = useCallback(
    (action: string) => {
      if (action === "clear") {
        if (clearLabel === "AC") {
          // Full reset — restore the face
          setExpression("0");
          setIsResult(false);
          setClearLabel("C");
          fadeInImage();
        } else {
          // First C press — just clear, face fades if still visible
          fadeOutImage();
          setExpression("0");
          setIsResult(false);
          setClearLabel("AC");
        }
        return;
      }

      fadeOutImage();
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

  return (
    <View style={styles.root}>
      {/* Background image — anchored to bottom so colorful sides/bottom show;
          width tracks live screen dimensions so landscape fills edge-to-edge */}
      <Image
        source={require("../assets/images/17background.png")}
        style={{ position: "absolute", bottom: 0, left: 0, width: screenW, height: screenH + 300 }}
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
        {/*
          LAYER 1: Outer rainbow border ring around the entire calculator
          This is a thin spinning rainbow ring wrapping everything.
        */}
        <RainbowGlowBorder
          borderWidth={CALC_BORDER}
          borderRadius={20}
          duration={3500}
          style={{ width: MAX_CALC_WIDTH }}
          innerStyle={{ borderRadius: 14, overflow: "hidden" }}
        >
          {/*
            LAYER 2: Full rainbow gradient as the calculator body background.
            The button gaps and display padding reveal this gradient,
            creating the "rainbow fill" look.
          */}
          <RainbowBody borderRadius={14} duration={5000}>
            <View style={styles.calcInterior}>
              {/* Display */}
              <View style={[styles.display, { height: DISPLAY_HEIGHT }]}>
                {/* Code-drawn face — fades out on first button press */}
                {showImage && (
                  <Animated.View style={[StyleSheet.absoluteFill, imageAnimStyle]}>
                    <FaceDisplay />
                  </Animated.View>
                )}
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

              {/* Button grid — gaps show the rainbow body behind */}
              <View style={[styles.buttonsGrid, { gap: BUTTON_GAP }]}>
                {BUTTONS_WITH_CLEAR.map((btn, i) => (
                  <CalcButton key={i} config={btn} onPress={handleAction} />
                ))}
              </View>
            </View>
          </RainbowBody>
        </RainbowGlowBorder>

        {/* Donation button */}
        <DonationButton />

        <Text style={styles.credit}>© 2024 De&apos;Jahn Bell | FOOD4THOTH</Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: "#0d0d1a",
    overflow: "hidden",
  },
  container: {
    flexGrow: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 12,
  },
  calcInterior: {
    padding: BODY_PAD,
    gap: BODY_PAD,
  },
  display: {
    backgroundColor: "#2c2c2c",
    borderRadius: 12,
    overflow: "hidden",
    justifyContent: "flex-end",
    alignItems: "flex-end",
    padding: 8,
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
  buttonFace: {
    flex: 1,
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

