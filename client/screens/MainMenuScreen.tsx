import React from "react";
import { View, StyleSheet, Image, Pressable } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useNavigation } from "@react-navigation/native";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withSequence,
  withDelay,
  FadeIn,
} from "react-native-reanimated";

import { ThemedText } from "@/components/ThemedText";
import { Colors, Spacing, BorderRadius, Typography } from "@/constants/theme";
import { useGame } from "@/contexts/GameContext";
import { RootStackParamList } from "@/navigation/RootStackNavigator";

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface MenuButtonProps {
  onPress: () => void;
  title: string;
  icon: keyof typeof Feather.glyphMap;
  variant?: "primary" | "secondary";
  delay?: number;
}

function MenuButton({ onPress, title, icon, variant = "secondary", delay = 0 }: MenuButtonProps) {
  const scale = useSharedValue(1);
  const { settings } = useGame();

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.95, { damping: 15, stiffness: 150 });
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 15, stiffness: 150 });
  };

  const handlePress = () => {
    if (settings.vibrationEnabled) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }
    onPress();
  };

  const isPrimary = variant === "primary";

  return (
    <AnimatedPressable
      onPress={handlePress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[
        styles.button,
        isPrimary ? styles.buttonPrimary : styles.buttonSecondary,
        animatedStyle,
      ]}
    >
      <Feather
        name={icon}
        size={20}
        color={isPrimary ? Colors.dark.backgroundRoot : Colors.dark.primary}
      />
      <ThemedText
        style={[
          styles.buttonText,
          { color: isPrimary ? Colors.dark.backgroundRoot : Colors.dark.primary },
        ]}
      >
        {title}
      </ThemedText>
    </AnimatedPressable>
  );
}

export default function MainMenuScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NavigationProp>();
  const { highScores } = useGame();

  const topScore = highScores.length > 0 ? highScores[0].score : 0;

  return (
    <View style={[styles.container, { paddingTop: insets.top + Spacing.xl }]}>
      <View style={styles.scanlines} />
      
      <Animated.View 
        entering={FadeIn.delay(100).duration(600)}
        style={styles.header}
      >
        <Image
          source={require("../../assets/images/icon.png")}
          style={styles.logo}
          resizeMode="contain"
        />
        <ThemedText style={styles.title}>TERMINAL</ThemedText>
        <ThemedText style={styles.subtitle}>GAME</ThemedText>
      </Animated.View>

      <Animated.View 
        entering={FadeIn.delay(300).duration(600)}
        style={styles.scoreContainer}
      >
        <ThemedText style={styles.scoreLabel}>HIGH SCORE</ThemedText>
        <ThemedText style={styles.scoreValue}>{topScore.toString().padStart(6, "0")}</ThemedText>
      </Animated.View>

      <View style={[styles.menuContainer, { paddingBottom: insets.bottom + Spacing.xl }]}>
        <Animated.View entering={FadeIn.delay(500).duration(400)}>
          <MenuButton
            onPress={() => navigation.navigate("Game")}
            title="PLAY"
            icon="play"
            variant="primary"
          />
        </Animated.View>
        
        <Animated.View entering={FadeIn.delay(600).duration(400)}>
          <MenuButton
            onPress={() => navigation.navigate("HighScores")}
            title="HIGH SCORES"
            icon="award"
          />
        </Animated.View>
        
        <Animated.View entering={FadeIn.delay(700).duration(400)}>
          <MenuButton
            onPress={() => navigation.navigate("Settings")}
            title="SETTINGS"
            icon="settings"
          />
        </Animated.View>
      </View>

      <Animated.View 
        entering={FadeIn.delay(900).duration(600)}
        style={styles.instructions}
      >
        <ThemedText style={styles.instructionText}>
          Avoid red squares
        </ThemedText>
        <ThemedText style={styles.instructionText}>
          Collect green treasure
        </ThemedText>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.dark.backgroundRoot,
    alignItems: "center",
  },
  scanlines: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "transparent",
    opacity: 0.05,
  },
  header: {
    alignItems: "center",
    marginTop: Spacing["3xl"],
  },
  logo: {
    width: 100,
    height: 100,
    marginBottom: Spacing.xl,
  },
  title: {
    ...Typography.pixelHuge,
    color: Colors.dark.primary,
    textShadowColor: Colors.dark.primary,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 20,
  },
  subtitle: {
    ...Typography.pixelLarge,
    color: Colors.dark.accent,
    marginTop: Spacing.xs,
    textShadowColor: Colors.dark.accent,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 15,
  },
  scoreContainer: {
    alignItems: "center",
    marginTop: Spacing["4xl"],
    paddingHorizontal: Spacing["2xl"],
    paddingVertical: Spacing.lg,
    borderWidth: 2,
    borderColor: Colors.dark.primary,
    borderRadius: BorderRadius.sm,
    backgroundColor: Colors.dark.backgroundDefault,
  },
  scoreLabel: {
    ...Typography.pixel,
    color: Colors.dark.textSecondary,
    fontSize: 10,
    marginBottom: Spacing.sm,
  },
  scoreValue: {
    ...Typography.pixelScore,
    color: Colors.dark.accent,
    textShadowColor: Colors.dark.accent,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10,
  },
  menuContainer: {
    flex: 1,
    justifyContent: "center",
    width: "100%",
    paddingHorizontal: Spacing["3xl"],
    gap: Spacing.lg,
  },
  button: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    height: Spacing.buttonHeight,
    borderRadius: BorderRadius.sm,
    gap: Spacing.md,
  },
  buttonPrimary: {
    backgroundColor: Colors.dark.accent,
    borderWidth: 2,
    borderColor: Colors.dark.primary,
  },
  buttonSecondary: {
    backgroundColor: "transparent",
    borderWidth: 2,
    borderColor: Colors.dark.primary,
  },
  buttonText: {
    ...Typography.pixel,
    fontSize: 14,
  },
  instructions: {
    alignItems: "center",
    paddingBottom: Spacing["2xl"],
    gap: Spacing.xs,
  },
  instructionText: {
    ...Typography.pixel,
    fontSize: 8,
    color: Colors.dark.textSecondary,
  },
});
