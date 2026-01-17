import React from "react";
import { View, StyleSheet, Switch, Pressable } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import * as Haptics from "expo-haptics";

import { KeyboardAwareScrollViewCompat } from "@/components/KeyboardAwareScrollViewCompat";
import { ThemedText } from "@/components/ThemedText";
import { Colors, Spacing, BorderRadius, Typography } from "@/constants/theme";
import { useGame } from "@/contexts/GameContext";

type Difficulty = "easy" | "normal" | "hard";

interface SettingRowProps {
  label: string;
  description?: string;
  children: React.ReactNode;
}

function SettingRow({ label, description, children }: SettingRowProps) {
  return (
    <View style={styles.settingRow}>
      <View style={styles.settingInfo}>
        <ThemedText style={styles.settingLabel}>{label}</ThemedText>
        {description ? (
          <ThemedText style={styles.settingDescription}>{description}</ThemedText>
        ) : null}
      </View>
      {children}
    </View>
  );
}

interface DifficultyButtonProps {
  value: Difficulty;
  selected: boolean;
  onPress: () => void;
}

function DifficultyButton({ value, selected, onPress }: DifficultyButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.difficultyButton,
        selected && styles.difficultyButtonSelected,
      ]}
    >
      <ThemedText
        style={[
          styles.difficultyText,
          selected && styles.difficultyTextSelected,
        ]}
      >
        {value.toUpperCase()}
      </ThemedText>
    </Pressable>
  );
}

export default function SettingsModal() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const { settings, updateSettings } = useGame();

  const handleToggle = (key: keyof typeof settings, value: boolean) => {
    if (settings.vibrationEnabled) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    updateSettings({ [key]: value });
  };

  const handleDifficultyChange = (difficulty: Difficulty) => {
    if (settings.vibrationEnabled) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }
    updateSettings({ difficulty });
  };

  return (
    <KeyboardAwareScrollViewCompat
      style={styles.container}
      contentContainerStyle={{
        paddingTop: headerHeight + Spacing.xl,
        paddingBottom: insets.bottom + Spacing.xl,
        paddingHorizontal: Spacing.lg,
      }}
      scrollIndicatorInsets={{ bottom: insets.bottom }}
    >
      <View style={styles.section}>
        <ThemedText style={styles.sectionTitle}>AUDIO</ThemedText>
        
        <SettingRow label="SOUND EFFECTS" description="Game sounds and feedback">
          <Switch
            value={settings.soundEnabled}
            onValueChange={(value) => handleToggle("soundEnabled", value)}
            trackColor={{ false: Colors.dark.backgroundSecondary, true: Colors.dark.primary }}
            thumbColor={Colors.dark.text}
          />
        </SettingRow>

        <SettingRow label="MUSIC" description="Background music">
          <Switch
            value={settings.musicEnabled}
            onValueChange={(value) => handleToggle("musicEnabled", value)}
            trackColor={{ false: Colors.dark.backgroundSecondary, true: Colors.dark.primary }}
            thumbColor={Colors.dark.text}
          />
        </SettingRow>
      </View>

      <View style={styles.section}>
        <ThemedText style={styles.sectionTitle}>CONTROLS</ThemedText>
        
        <SettingRow label="VIBRATION" description="Haptic feedback on actions">
          <Switch
            value={settings.vibrationEnabled}
            onValueChange={(value) => handleToggle("vibrationEnabled", value)}
            trackColor={{ false: Colors.dark.backgroundSecondary, true: Colors.dark.primary }}
            thumbColor={Colors.dark.text}
          />
        </SettingRow>
      </View>

      <View style={styles.section}>
        <ThemedText style={styles.sectionTitle}>DIFFICULTY</ThemedText>
        
        <View style={styles.difficultyContainer}>
          <DifficultyButton
            value="easy"
            selected={settings.difficulty === "easy"}
            onPress={() => handleDifficultyChange("easy")}
          />
          <DifficultyButton
            value="normal"
            selected={settings.difficulty === "normal"}
            onPress={() => handleDifficultyChange("normal")}
          />
          <DifficultyButton
            value="hard"
            selected={settings.difficulty === "hard"}
            onPress={() => handleDifficultyChange("hard")}
          />
        </View>

        <ThemedText style={styles.difficultyDescription}>
          {settings.difficulty === "easy" && "Slower enemies, more time to react"}
          {settings.difficulty === "normal" && "Balanced challenge for most players"}
          {settings.difficulty === "hard" && "Fast enemies, quick reflexes needed"}
        </ThemedText>
      </View>

      <View style={styles.section}>
        <ThemedText style={styles.sectionTitle}>POWER-UPS</ThemedText>
        
        <View style={styles.powerUpInfo}>
          <View style={[styles.powerUpBadge, { backgroundColor: "#FFA500" }]} />
          <ThemedText style={styles.powerUpText}>SPEED - Move faster</ThemedText>
        </View>
        
        <View style={styles.powerUpInfo}>
          <View style={[styles.powerUpBadge, { backgroundColor: "#4169E1" }]} />
          <ThemedText style={styles.powerUpText}>INVINCIBILITY - Cannot be hit</ThemedText>
        </View>
        
        <View style={styles.powerUpInfo}>
          <View style={[styles.powerUpBadge, { backgroundColor: "#9932CC" }]} />
          <ThemedText style={styles.powerUpText}>MULTIPLIER - 2x score</ThemedText>
        </View>
      </View>
    </KeyboardAwareScrollViewCompat>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.dark.backgroundRoot,
  },
  section: {
    marginBottom: Spacing["2xl"],
  },
  sectionTitle: {
    ...Typography.pixel,
    fontSize: 12,
    color: Colors.dark.primary,
    marginBottom: Spacing.lg,
  },
  settingRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: Colors.dark.backgroundDefault,
    padding: Spacing.lg,
    borderRadius: BorderRadius.sm,
    marginBottom: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.dark.backgroundSecondary,
  },
  settingInfo: {
    flex: 1,
    marginRight: Spacing.lg,
  },
  settingLabel: {
    ...Typography.pixel,
    fontSize: 10,
    color: Colors.dark.text,
  },
  settingDescription: {
    ...Typography.small,
    color: Colors.dark.textSecondary,
    marginTop: Spacing.xs,
  },
  difficultyContainer: {
    flexDirection: "row",
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  difficultyButton: {
    flex: 1,
    height: 44,
    borderRadius: BorderRadius.sm,
    borderWidth: 2,
    borderColor: Colors.dark.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  difficultyButtonSelected: {
    backgroundColor: Colors.dark.accent,
  },
  difficultyText: {
    ...Typography.pixel,
    fontSize: 10,
    color: Colors.dark.primary,
  },
  difficultyTextSelected: {
    color: Colors.dark.backgroundRoot,
  },
  difficultyDescription: {
    ...Typography.small,
    color: Colors.dark.textSecondary,
    textAlign: "center",
  },
  powerUpInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
    marginBottom: Spacing.md,
  },
  powerUpBadge: {
    width: 16,
    height: 16,
    borderRadius: 2,
  },
  powerUpText: {
    ...Typography.small,
    color: Colors.dark.textSecondary,
  },
});
