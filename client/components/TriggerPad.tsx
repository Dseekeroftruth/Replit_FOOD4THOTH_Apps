import React, { useRef, useEffect } from "react";
import { StyleSheet, View, Pressable, Dimensions } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withRepeat,
  withSequence,
  withTiming,
  cancelAnimation,
  Easing,
} from "react-native-reanimated";
import { Feather } from "@expo/vector-icons";
import { Video, ResizeMode, AVPlaybackStatus } from "expo-av";
import * as Haptics from "expo-haptics";

import { ThemedText } from "@/components/ThemedText";
import { Sample } from "@/types/sample";
import { Colors, BorderRadius, Spacing } from "@/constants/theme";

interface TriggerPadProps {
  index: number;
  sample?: Sample;
  color: string;
  isPlaying: boolean;
  onPress: () => void;
  onLongPress: () => void;
}

const { width: screenWidth } = Dimensions.get("window");
const PAD_GAP = Spacing.sm;
const GRID_PADDING = Spacing.lg;
const PAD_SIZE = (screenWidth - GRID_PADDING * 2 - PAD_GAP * 2) / 3;

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function TriggerPad({
  index,
  sample,
  color,
  isPlaying,
  onPress,
  onLongPress,
}: TriggerPadProps) {
  const scale = useSharedValue(1);
  const glowOpacity = useSharedValue(0);
  const pulseScale = useSharedValue(1);
  const videoRef = useRef<Video>(null);

  useEffect(() => {
    if (isPlaying) {
      glowOpacity.value = withRepeat(
        withSequence(
          withTiming(0.8, { duration: 300, easing: Easing.inOut(Easing.ease) }),
          withTiming(0.3, { duration: 300, easing: Easing.inOut(Easing.ease) })
        ),
        -1,
        true
      );
      pulseScale.value = withRepeat(
        withSequence(
          withTiming(1.02, { duration: 300, easing: Easing.inOut(Easing.ease) }),
          withTiming(1, { duration: 300, easing: Easing.inOut(Easing.ease) })
        ),
        -1,
        true
      );
    } else {
      cancelAnimation(glowOpacity);
      cancelAnimation(pulseScale);
      glowOpacity.value = withTiming(0, { duration: 200 });
      pulseScale.value = withTiming(1, { duration: 200 });
    }
  }, [isPlaying]);

  const handlePressIn = () => {
    scale.value = withSpring(0.95, { damping: 15, stiffness: 300 });
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 15, stiffness: 300 });
  };

  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    onPress();
  };

  const handleLongPress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    onLongPress();
  };

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value * pulseScale.value }],
  }));

  const glowStyle = useAnimatedStyle(() => ({
    opacity: glowOpacity.value,
    shadowColor: color,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: glowOpacity.value,
    shadowRadius: 12,
  }));

  const isEmpty = !sample;

  return (
    <AnimatedPressable
      onPress={handlePress}
      onLongPress={handleLongPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[styles.container, animatedStyle]}
      testID={`pad-trigger-${index}`}
    >
      <Animated.View
        style={[
          styles.pad,
          isEmpty ? styles.emptyPad : styles.filledPad,
          { borderColor: isEmpty ? Colors.dark.textSecondary : color },
          !isEmpty && glowStyle,
        ]}
      >
        {isEmpty ? (
          <View style={styles.emptyContent}>
            <Feather
              name="plus"
              size={24}
              color={Colors.dark.textSecondary}
            />
            <ThemedText style={styles.emptyText}>Tap to add</ThemedText>
          </View>
        ) : (
          <View style={styles.sampleContent}>
            {sample.uri ? (
              <Video
                ref={videoRef}
                source={{ uri: sample.uri }}
                style={styles.thumbnail}
                resizeMode={ResizeMode.COVER}
                shouldPlay={isPlaying}
                isLooping
                isMuted={false}
                volume={sample.volume}
              />
            ) : (
              <View style={[styles.thumbnail, { backgroundColor: color + "33" }]} />
            )}
            <View style={styles.overlay}>
              <ThemedText style={styles.sampleName} numberOfLines={2}>
                {sample.name}
              </ThemedText>
            </View>
            {isPlaying ? (
              <View style={[styles.playingIndicator, { backgroundColor: color }]}>
                <Feather name="play" size={12} color="#000" />
              </View>
            ) : null}
          </View>
        )}
      </Animated.View>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  container: {
    width: PAD_SIZE,
    height: PAD_SIZE,
  },
  pad: {
    flex: 1,
    borderRadius: BorderRadius.xs,
    borderWidth: 2,
    overflow: "hidden",
  },
  emptyPad: {
    borderStyle: "dashed",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.dark.backgroundDefault + "40",
  },
  filledPad: {
    borderStyle: "solid",
    backgroundColor: Colors.dark.backgroundDefault,
  },
  emptyContent: {
    alignItems: "center",
    gap: Spacing.xs,
  },
  emptyText: {
    fontSize: 11,
    color: Colors.dark.textSecondary,
  },
  sampleContent: {
    flex: 1,
  },
  thumbnail: {
    ...StyleSheet.absoluteFillObject,
  },
  overlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: Spacing.xs,
    backgroundColor: "rgba(0,0,0,0.7)",
  },
  sampleName: {
    fontSize: 10,
    fontWeight: "600",
    textAlign: "center",
  },
  playingIndicator: {
    position: "absolute",
    top: Spacing.xs,
    right: Spacing.xs,
    width: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
});
