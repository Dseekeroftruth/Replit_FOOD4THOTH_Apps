import { Feather } from "@expo/vector-icons";
import React from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  View,
  useColorScheme,
} from "react-native";
import Colors from "@/constants/colors";
import { AnimationMode, useIChing } from "@/context/IChingContext";

const MODES: { mode: AnimationMode; label: string; icon: string }[] = [
  { mode: "yarrow", label: "Yarrow Stalks", icon: "film" },
  { mode: "coin3d", label: "3D Coins", icon: "disc" },
  { mode: "none",   label: "No Animation", icon: "minus-circle" },
];

export function AnimationToggle() {
  const scheme = useColorScheme();
  const C = Colors[scheme ?? "dark"];
  const { animationMode, setAnimationMode } = useIChing();

  const current = MODES.find((m) => m.mode === animationMode) ?? MODES[0];

  const cycle = () => {
    const idx = MODES.findIndex((m) => m.mode === animationMode);
    const next = MODES[(idx + 1) % MODES.length];
    setAnimationMode(next.mode);
  };

  const isActive = animationMode !== "none";

  return (
    <View style={styles.wrapper}>
      <Pressable
        style={[
          styles.pill,
          {
            backgroundColor: isActive ? C.accent + "22" : C.surface,
            borderColor: isActive ? C.accent : C.border,
          },
        ]}
        onPress={cycle}
        hitSlop={8}
      >
        <Feather
          name={current.icon as any}
          size={13}
          color={isActive ? C.accent : C.textMuted}
        />
        <Text
          style={[
            styles.label,
            { color: isActive ? C.accent : C.textMuted },
          ]}
        >
          {current.label}
        </Text>
        <Feather name="chevron-right" size={11} color={isActive ? C.accent : C.textMuted} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    alignItems: "center",
    marginTop: -8,
  },
  pill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
    borderWidth: 1,
  },
  label: {
    fontSize: 12,
    fontFamily: "Inter_600SemiBold",
    letterSpacing: 0.2,
  },
});
