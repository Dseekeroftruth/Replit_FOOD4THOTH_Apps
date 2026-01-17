import React from "react";
import { View, StyleSheet, Pressable, Modal } from "react-native";
import * as Haptics from "expo-haptics";
import Animated, { FadeIn, SlideInUp } from "react-native-reanimated";

import { ThemedText } from "@/components/ThemedText";
import { Colors, Spacing, BorderRadius, Typography } from "@/constants/theme";
import { useGame } from "@/contexts/GameContext";

interface GameOverModalProps {
  visible: boolean;
  score: number;
  level: number;
  onPlayAgain: () => void;
  onMainMenu: () => void;
}

export default function GameOverModal({
  visible,
  score,
  level,
  onPlayAgain,
  onMainMenu,
}: GameOverModalProps) {
  const { highScores, settings } = useGame();
  const isNewHighScore = highScores.length === 0 || score > highScores[0]?.score;

  const handlePress = (callback: () => void) => {
    if (settings.vibrationEnabled) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }
    callback();
  };

  if (!visible) return null;

  return (
    <Modal transparent visible={visible} animationType="fade">
      <View style={styles.overlay}>
        <Animated.View 
          entering={SlideInUp.springify().damping(15)}
          style={styles.modal}
        >
          <ThemedText style={styles.title}>GAME OVER</ThemedText>

          {isNewHighScore ? (
            <Animated.View entering={FadeIn.delay(300)}>
              <ThemedText style={styles.newHighScore}>NEW HIGH SCORE!</ThemedText>
            </Animated.View>
          ) : null}

          <View style={styles.scoreContainer}>
            <ThemedText style={styles.scoreLabel}>FINAL SCORE</ThemedText>
            <ThemedText style={styles.scoreValue}>
              {score.toString().padStart(6, "0")}
            </ThemedText>
          </View>

          <View style={styles.levelContainer}>
            <ThemedText style={styles.levelLabel}>LEVEL REACHED</ThemedText>
            <ThemedText style={styles.levelValue}>{level}</ThemedText>
          </View>

          <View style={styles.buttonContainer}>
            <Pressable
              onPress={() => handlePress(onPlayAgain)}
              style={styles.playAgainButton}
            >
              <ThemedText style={styles.playAgainText}>PLAY AGAIN</ThemedText>
            </Pressable>

            <Pressable
              onPress={() => handlePress(onMainMenu)}
              style={styles.menuButton}
            >
              <ThemedText style={styles.menuText}>MAIN MENU</ThemedText>
            </Pressable>
          </View>
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(10, 10, 20, 0.95)",
    alignItems: "center",
    justifyContent: "center",
    padding: Spacing.xl,
  },
  modal: {
    width: "100%",
    maxWidth: 320,
    backgroundColor: Colors.dark.backgroundDefault,
    borderRadius: BorderRadius.md,
    borderWidth: 2,
    borderColor: Colors.dark.primary,
    padding: Spacing["2xl"],
    alignItems: "center",
  },
  title: {
    ...Typography.pixelHuge,
    color: Colors.dark.error,
    textShadowColor: Colors.dark.error,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 15,
    marginBottom: Spacing.lg,
  },
  newHighScore: {
    ...Typography.pixel,
    fontSize: 12,
    color: Colors.dark.accent,
    textShadowColor: Colors.dark.accent,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10,
    marginBottom: Spacing.xl,
  },
  scoreContainer: {
    alignItems: "center",
    marginBottom: Spacing.lg,
  },
  scoreLabel: {
    ...Typography.pixel,
    fontSize: 10,
    color: Colors.dark.textSecondary,
    marginBottom: Spacing.sm,
  },
  scoreValue: {
    ...Typography.pixelScore,
    color: Colors.dark.primary,
    textShadowColor: Colors.dark.primary,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10,
  },
  levelContainer: {
    alignItems: "center",
    marginBottom: Spacing["2xl"],
  },
  levelLabel: {
    ...Typography.pixel,
    fontSize: 10,
    color: Colors.dark.textSecondary,
    marginBottom: Spacing.sm,
  },
  levelValue: {
    ...Typography.pixelLarge,
    color: Colors.dark.success,
  },
  buttonContainer: {
    width: "100%",
    gap: Spacing.md,
  },
  playAgainButton: {
    width: "100%",
    height: Spacing.buttonHeight,
    backgroundColor: Colors.dark.accent,
    borderRadius: BorderRadius.sm,
    borderWidth: 2,
    borderColor: Colors.dark.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  playAgainText: {
    ...Typography.pixel,
    fontSize: 14,
    color: Colors.dark.backgroundRoot,
  },
  menuButton: {
    width: "100%",
    height: Spacing.buttonHeight,
    borderRadius: BorderRadius.sm,
    borderWidth: 2,
    borderColor: Colors.dark.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  menuText: {
    ...Typography.pixel,
    fontSize: 12,
    color: Colors.dark.primary,
  },
});
