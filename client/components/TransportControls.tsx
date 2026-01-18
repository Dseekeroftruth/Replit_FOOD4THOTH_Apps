import React from "react";
import { StyleSheet, View, Pressable } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";

import { ThemedText } from "@/components/ThemedText";
import { Colors, BorderRadius, Spacing } from "@/constants/theme";

interface TransportControlsProps {
  isPlaying: boolean;
  onPlayPause: () => void;
  onStop: () => void;
  volume: number;
  onVolumeChange: (value: number) => void;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

function ControlButton({
  icon,
  onPress,
  isActive = false,
  size = 24,
  color,
}: {
  icon: string;
  onPress: () => void;
  isActive?: boolean;
  size?: number;
  color?: string;
}) {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.9, { damping: 15, stiffness: 300 });
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 15, stiffness: 300 });
  };

  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onPress();
  };

  return (
    <AnimatedPressable
      onPress={handlePress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[
        styles.controlButton,
        isActive && styles.activeButton,
        animatedStyle,
      ]}
    >
      <Feather
        name={icon as any}
        size={size}
        color={color || (isActive ? Colors.dark.primary : Colors.dark.text)}
      />
    </AnimatedPressable>
  );
}

export function TransportControls({
  isPlaying,
  onPlayPause,
  onStop,
  volume,
  onVolumeChange,
}: TransportControlsProps) {
  const volumePercentage = Math.round(volume * 100);

  return (
    <View style={styles.container}>
      <View style={styles.mainControls}>
        <ControlButton
          icon={isPlaying ? "pause" : "play"}
          onPress={onPlayPause}
          isActive={isPlaying}
          size={28}
        />
        <ControlButton
          icon="square"
          onPress={onStop}
          size={20}
          color={Colors.dark.error}
        />
      </View>
      
      <View style={styles.volumeSection}>
        <Feather
          name="volume-2"
          size={16}
          color={Colors.dark.textSecondary}
        />
        <View style={styles.volumeBarContainer}>
          <View
            style={[
              styles.volumeBar,
              { width: `${volumePercentage}%` },
            ]}
          />
          <Pressable
            style={styles.volumeSlider}
            onPress={(e) => {
              const { locationX } = e.nativeEvent;
              const containerWidth = 120;
              const newVolume = Math.max(0, Math.min(1, locationX / containerWidth));
              onVolumeChange(newVolume);
            }}
          />
        </View>
        <ThemedText style={styles.volumeText}>{volumePercentage}%</ThemedText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    backgroundColor: Colors.dark.backgroundDefault,
    borderRadius: BorderRadius.lg,
    marginHorizontal: Spacing.lg,
  },
  mainControls: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
  },
  controlButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.dark.backgroundSecondary,
    justifyContent: "center",
    alignItems: "center",
  },
  activeButton: {
    backgroundColor: Colors.dark.primary + "33",
  },
  volumeSection: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
  },
  volumeBarContainer: {
    width: 120,
    height: 6,
    backgroundColor: Colors.dark.backgroundTertiary,
    borderRadius: 3,
    overflow: "hidden",
    position: "relative",
  },
  volumeBar: {
    height: "100%",
    backgroundColor: Colors.dark.accent,
    borderRadius: 3,
  },
  volumeSlider: {
    ...StyleSheet.absoluteFillObject,
  },
  volumeText: {
    fontSize: 12,
    color: Colors.dark.textSecondary,
    width: 35,
    textAlign: "right",
  },
});
