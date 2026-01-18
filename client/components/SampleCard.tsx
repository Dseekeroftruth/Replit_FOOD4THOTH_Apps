import React from "react";
import { StyleSheet, View, Pressable, Image } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  FadeIn,
} from "react-native-reanimated";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";

import { ThemedText } from "@/components/ThemedText";
import { Sample } from "@/types/sample";
import { Colors, BorderRadius, Spacing } from "@/constants/theme";

interface SampleCardProps {
  sample: Sample;
  onPress: () => void;
  onDelete: () => void;
  index: number;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function SampleCard({ sample, onPress, onDelete, index }: SampleCardProps) {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.98, { damping: 15, stiffness: 300 });
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 15, stiffness: 300 });
  };

  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onPress();
  };

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const getFormatColor = (format: string) => {
    const formatLower = format.toLowerCase();
    if (formatLower.includes("mp4") || formatLower.includes("mov")) {
      return Colors.dark.primary;
    }
    if (formatLower.includes("mp3") || formatLower.includes("wav")) {
      return Colors.dark.accent;
    }
    return Colors.dark.textSecondary;
  };

  return (
    <Animated.View entering={FadeIn.delay(index * 50).duration(300)}>
      <AnimatedPressable
        onPress={handlePress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={[styles.container, animatedStyle]}
        testID={`sample-card-${sample.id}`}
      >
        <View style={styles.thumbnailContainer}>
          {sample.thumbnailUri ? (
            <Image source={{ uri: sample.thumbnailUri }} style={styles.thumbnail} />
          ) : (
            <View style={styles.placeholderThumbnail}>
              <Feather name="film" size={24} color={Colors.dark.textSecondary} />
            </View>
          )}
        </View>
        
        <View style={styles.info}>
          <ThemedText style={styles.name} numberOfLines={1}>
            {sample.name}
          </ThemedText>
          <View style={styles.meta}>
            <ThemedText style={styles.duration}>
              {formatDuration(sample.duration)}
            </ThemedText>
            <View style={[styles.formatBadge, { backgroundColor: getFormatColor(sample.format) + "33" }]}>
              <ThemedText style={[styles.formatText, { color: getFormatColor(sample.format) }]}>
                {sample.format.toUpperCase()}
              </ThemedText>
            </View>
          </View>
        </View>
        
        <Pressable
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
            onDelete();
          }}
          style={styles.deleteButton}
          hitSlop={12}
        >
          <Feather name="trash-2" size={18} color={Colors.dark.error} />
        </Pressable>
      </AnimatedPressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.dark.backgroundDefault,
    borderRadius: BorderRadius.sm,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
    gap: Spacing.md,
  },
  thumbnailContainer: {
    width: 60,
    height: 60,
    borderRadius: BorderRadius.xs,
    overflow: "hidden",
  },
  thumbnail: {
    width: "100%",
    height: "100%",
  },
  placeholderThumbnail: {
    width: "100%",
    height: "100%",
    backgroundColor: Colors.dark.backgroundSecondary,
    justifyContent: "center",
    alignItems: "center",
  },
  info: {
    flex: 1,
    gap: Spacing.xs,
  },
  name: {
    fontSize: 16,
    fontWeight: "600",
  },
  meta: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
  },
  duration: {
    fontSize: 13,
    color: Colors.dark.textSecondary,
  },
  formatBadge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: BorderRadius.xs / 2,
  },
  formatText: {
    fontSize: 10,
    fontWeight: "600",
  },
  deleteButton: {
    padding: Spacing.sm,
  },
});
