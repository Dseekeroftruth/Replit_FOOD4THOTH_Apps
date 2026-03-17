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
import { useIChing } from "@/context/IChingContext";

export function AnimationToggle() {
  const scheme = useColorScheme();
  const C = Colors[scheme ?? "dark"];
  const { animationsEnabled, toggleAnimations } = useIChing();

  return (
    <View style={styles.wrapper}>
      <Pressable
        style={[
          styles.pill,
          {
            backgroundColor: animationsEnabled ? C.accent + "22" : C.surface,
            borderColor: animationsEnabled ? C.accent : C.border,
          },
        ]}
        onPress={toggleAnimations}
        hitSlop={8}
      >
        <Feather
          name={animationsEnabled ? "film" : "minus-circle"}
          size={13}
          color={animationsEnabled ? C.accent : C.textMuted}
        />
        <Text
          style={[
            styles.label,
            { color: animationsEnabled ? C.accent : C.textMuted },
          ]}
        >
          {animationsEnabled ? "Animation On" : "Animation Off"}
        </Text>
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
