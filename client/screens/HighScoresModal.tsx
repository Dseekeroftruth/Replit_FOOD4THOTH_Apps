import React from "react";
import { View, StyleSheet, FlatList, Image, Pressable } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import * as Haptics from "expo-haptics";
import Animated, { FadeInDown } from "react-native-reanimated";

import { ThemedText } from "@/components/ThemedText";
import { Colors, Spacing, BorderRadius, Typography } from "@/constants/theme";
import { useGame } from "@/contexts/GameContext";

interface HighScore {
  score: number;
  date: string;
  level: number;
}

function EmptyState() {
  return (
    <View style={styles.emptyContainer}>
      <Image
        source={require("../../assets/images/empty-highscores.png")}
        style={styles.emptyImage}
        resizeMode="contain"
      />
      <ThemedText style={styles.emptyTitle}>NO SCORES YET</ThemedText>
      <ThemedText style={styles.emptySubtitle}>
        Start playing to set your first high score!
      </ThemedText>
    </View>
  );
}

function ScoreItem({ item, index }: { item: HighScore; index: number }) {
  const date = new Date(item.date);
  const formattedDate = `${date.getMonth() + 1}/${date.getDate()}/${date.getFullYear().toString().slice(-2)}`;
  
  const getRankColor = (rank: number) => {
    switch (rank) {
      case 0: return Colors.dark.accent;
      case 1: return Colors.dark.primary;
      case 2: return "#CD7F32";
      default: return Colors.dark.textSecondary;
    }
  };

  return (
    <Animated.View 
      entering={FadeInDown.delay(index * 50).springify()}
      style={styles.scoreItem}
    >
      <View style={[styles.rankBadge, { backgroundColor: getRankColor(index) }]}>
        <ThemedText style={styles.rankText}>{index + 1}</ThemedText>
      </View>
      <View style={styles.scoreInfo}>
        <ThemedText style={styles.scoreValue}>
          {item.score.toString().padStart(6, "0")}
        </ThemedText>
        <ThemedText style={styles.scoreDate}>
          LVL {item.level} - {formattedDate}
        </ThemedText>
      </View>
    </Animated.View>
  );
}

export default function HighScoresModal() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const { highScores, clearHighScores, settings } = useGame();

  const handleClearScores = () => {
    if (settings.vibrationEnabled) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    }
    clearHighScores();
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={highScores}
        keyExtractor={(_, index) => index.toString()}
        renderItem={({ item, index }) => <ScoreItem item={item} index={index} />}
        ListEmptyComponent={EmptyState}
        contentContainerStyle={[
          styles.listContent,
          {
            paddingTop: headerHeight + Spacing.xl,
            paddingBottom: insets.bottom + Spacing.xl,
          },
          highScores.length === 0 && styles.emptyListContent,
        ]}
        scrollIndicatorInsets={{ bottom: insets.bottom }}
      />
      
      {highScores.length > 0 ? (
        <View style={[styles.footer, { paddingBottom: insets.bottom + Spacing.lg }]}>
          <Pressable onPress={handleClearScores} style={styles.clearButton}>
            <ThemedText style={styles.clearButtonText}>CLEAR ALL SCORES</ThemedText>
          </Pressable>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.dark.backgroundRoot,
  },
  listContent: {
    paddingHorizontal: Spacing.lg,
  },
  emptyListContent: {
    flex: 1,
    justifyContent: "center",
  },
  emptyContainer: {
    alignItems: "center",
    paddingHorizontal: Spacing.xl,
  },
  emptyImage: {
    width: 120,
    height: 120,
    marginBottom: Spacing.xl,
    opacity: 0.8,
  },
  emptyTitle: {
    ...Typography.pixel,
    fontSize: 14,
    color: Colors.dark.primary,
    marginBottom: Spacing.md,
  },
  emptySubtitle: {
    ...Typography.body,
    color: Colors.dark.textSecondary,
    textAlign: "center",
  },
  scoreItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.dark.backgroundDefault,
    padding: Spacing.lg,
    borderRadius: BorderRadius.sm,
    marginBottom: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.dark.backgroundSecondary,
  },
  rankBadge: {
    width: 32,
    height: 32,
    borderRadius: BorderRadius.xs,
    alignItems: "center",
    justifyContent: "center",
    marginRight: Spacing.lg,
  },
  rankText: {
    ...Typography.pixel,
    fontSize: 12,
    color: Colors.dark.backgroundRoot,
  },
  scoreInfo: {
    flex: 1,
  },
  scoreValue: {
    ...Typography.pixel,
    fontSize: 16,
    color: Colors.dark.text,
  },
  scoreDate: {
    ...Typography.small,
    color: Colors.dark.textSecondary,
    marginTop: Spacing.xs,
  },
  footer: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
    borderTopWidth: 1,
    borderTopColor: Colors.dark.backgroundSecondary,
  },
  clearButton: {
    height: 44,
    borderRadius: BorderRadius.sm,
    borderWidth: 1,
    borderColor: Colors.dark.error,
    alignItems: "center",
    justifyContent: "center",
  },
  clearButtonText: {
    ...Typography.pixel,
    fontSize: 10,
    color: Colors.dark.error,
  },
});
