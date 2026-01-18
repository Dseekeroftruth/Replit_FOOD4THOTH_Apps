import React, { useState } from "react";
import { StyleSheet, View, Image, Switch, Pressable, Alert, Platform } from "react-native";
import { useHeaderHeight } from "@react-navigation/elements";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import Animated, { FadeIn } from "react-native-reanimated";

import { KeyboardAwareScrollViewCompat } from "@/components/KeyboardAwareScrollViewCompat";
import { ThemedText } from "@/components/ThemedText";
import { useSamples } from "@/context/SamplesContext";
import { Colors, BorderRadius, Spacing } from "@/constants/theme";

interface SettingRowProps {
  icon: string;
  title: string;
  value?: string;
  toggle?: boolean;
  toggleValue?: boolean;
  onToggle?: (value: boolean) => void;
  onPress?: () => void;
  danger?: boolean;
}

function SettingRow({
  icon,
  title,
  value,
  toggle,
  toggleValue,
  onToggle,
  onPress,
  danger,
}: SettingRowProps) {
  const handleToggle = (val: boolean) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onToggle?.(val);
  };

  const content = (
    <View style={styles.settingRow}>
      <View style={[styles.settingIcon, danger && styles.dangerIcon]}>
        <Feather
          name={icon as any}
          size={18}
          color={danger ? Colors.dark.error : Colors.dark.accent}
        />
      </View>
      <ThemedText
        style={[styles.settingTitle, danger && { color: Colors.dark.error }]}
      >
        {title}
      </ThemedText>
      {toggle ? (
        <Switch
          value={toggleValue}
          onValueChange={handleToggle}
          trackColor={{
            false: Colors.dark.backgroundTertiary,
            true: Colors.dark.primary,
          }}
          thumbColor="#fff"
        />
      ) : value ? (
        <ThemedText style={styles.settingValue}>{value}</ThemedText>
      ) : (
        <Feather name="chevron-right" size={20} color={Colors.dark.textSecondary} />
      )}
    </View>
  );

  if (onPress) {
    return (
      <Pressable onPress={onPress} style={({ pressed }) => pressed && styles.pressed}>
        {content}
      </Pressable>
    );
  }

  return content;
}

export default function ProfileScreen() {
  const headerHeight = useHeaderHeight();
  const tabBarHeight = useBottomTabBarHeight();
  const insets = useSafeAreaInsets();
  const { samples } = useSamples();

  const [hapticEnabled, setHapticEnabled] = useState(true);
  const [visualEffects, setVisualEffects] = useState(true);

  const totalSamples = samples.length;
  const estimatedSize = samples.reduce((acc, s) => acc + (s.duration * 0.5), 0);
  const cacheSize = `${estimatedSize.toFixed(1)} MB`;

  const handleClearCache = () => {
    if (Platform.OS === "web") {
      alert("Cache cleared!");
    } else {
      Alert.alert(
        "Clear Cache",
        "This will remove all cached thumbnails. Your samples will not be deleted.",
        [
          { text: "Cancel", style: "cancel" },
          {
            text: "Clear",
            onPress: () => {
              Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            },
          },
        ]
      );
    }
  };

  return (
    <KeyboardAwareScrollViewCompat
      style={styles.container}
      contentContainerStyle={{
        paddingTop: headerHeight + Spacing.xl,
        paddingBottom: tabBarHeight + Spacing.xl,
        paddingHorizontal: Spacing.lg,
      }}
      scrollIndicatorInsets={{ bottom: insets.bottom }}
    >
      <Animated.View style={styles.avatarSection} entering={FadeIn.duration(400)}>
        <View style={styles.avatarContainer}>
          <Image
            source={require("../../assets/images/avatar-dj.png")}
            style={styles.avatar}
            resizeMode="cover"
          />
        </View>
        <ThemedText style={styles.username}>DJ Mode</ThemedText>
        <ThemedText style={styles.subtitle}>{totalSamples} samples loaded</ThemedText>
      </Animated.View>

      <Animated.View
        style={styles.section}
        entering={FadeIn.delay(100).duration(400)}
      >
        <ThemedText style={styles.sectionTitle}>Performance</ThemedText>
        <View style={styles.settingsCard}>
          <SettingRow
            icon="smartphone"
            title="Haptic Feedback"
            toggle
            toggleValue={hapticEnabled}
            onToggle={setHapticEnabled}
          />
          <View style={styles.divider} />
          <SettingRow
            icon="zap"
            title="Visual Effects"
            toggle
            toggleValue={visualEffects}
            onToggle={setVisualEffects}
          />
        </View>
      </Animated.View>

      <Animated.View
        style={styles.section}
        entering={FadeIn.delay(200).duration(400)}
      >
        <ThemedText style={styles.sectionTitle}>Storage</ThemedText>
        <View style={styles.settingsCard}>
          <SettingRow icon="hard-drive" title="Cache Size" value={cacheSize} />
          <View style={styles.divider} />
          <SettingRow
            icon="trash-2"
            title="Clear Cache"
            onPress={handleClearCache}
            danger
          />
        </View>
      </Animated.View>

      <Animated.View
        style={styles.section}
        entering={FadeIn.delay(300).duration(400)}
      >
        <ThemedText style={styles.sectionTitle}>About</ThemedText>
        <View style={styles.settingsCard}>
          <SettingRow icon="info" title="Version" value="1.0.0" />
          <View style={styles.divider} />
          <SettingRow icon="shield" title="Privacy Policy" onPress={() => {}} />
          <View style={styles.divider} />
          <SettingRow icon="file-text" title="Terms of Service" onPress={() => {}} />
        </View>
      </Animated.View>

      <View style={styles.footer}>
        <ThemedText style={styles.footerText}>TVDJ</ThemedText>
        <ThemedText style={styles.footerSubtext}>Video/Audio DJ App</ThemedText>
      </View>
    </KeyboardAwareScrollViewCompat>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.dark.backgroundRoot,
  },
  avatarSection: {
    alignItems: "center",
    marginBottom: Spacing["3xl"],
  },
  avatarContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    overflow: "hidden",
    borderWidth: 3,
    borderColor: Colors.dark.primary,
    marginBottom: Spacing.lg,
  },
  avatar: {
    width: "100%",
    height: "100%",
  },
  username: {
    fontSize: 24,
    fontWeight: "700",
    marginBottom: Spacing.xs,
  },
  subtitle: {
    fontSize: 14,
    color: Colors.dark.textSecondary,
  },
  section: {
    marginBottom: Spacing.xl,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: "600",
    color: Colors.dark.textSecondary,
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: Spacing.sm,
    marginLeft: Spacing.xs,
  },
  settingsCard: {
    backgroundColor: Colors.dark.backgroundDefault,
    borderRadius: BorderRadius.sm,
    overflow: "hidden",
  },
  settingRow: {
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.lg,
    gap: Spacing.md,
  },
  settingIcon: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: Colors.dark.accent + "20",
    justifyContent: "center",
    alignItems: "center",
  },
  dangerIcon: {
    backgroundColor: Colors.dark.error + "20",
  },
  settingTitle: {
    flex: 1,
    fontSize: 16,
  },
  settingValue: {
    fontSize: 14,
    color: Colors.dark.textSecondary,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.dark.backgroundSecondary,
    marginLeft: 60,
  },
  pressed: {
    opacity: 0.7,
  },
  footer: {
    alignItems: "center",
    paddingVertical: Spacing["3xl"],
  },
  footerText: {
    fontSize: 20,
    fontWeight: "700",
    color: Colors.dark.primary,
    marginBottom: Spacing.xs,
  },
  footerSubtext: {
    fontSize: 12,
    color: Colors.dark.textSecondary,
  },
});
