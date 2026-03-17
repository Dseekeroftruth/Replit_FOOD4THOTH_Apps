import React, { useEffect, useRef } from "react";
import { Animated, Easing, StyleSheet, Text, View, useColorScheme } from "react-native";
import Colors from "@/constants/colors";

interface AnimatedCoinsProps {
  visible: boolean;
}

export function AnimatedCoins({ visible }: AnimatedCoinsProps) {
  const scheme = useColorScheme();
  const C = Colors[scheme ?? "dark"];

  const coin1 = useRef(new Animated.Value(0)).current;
  const coin2 = useRef(new Animated.Value(0)).current;
  const coin3 = useRef(new Animated.Value(0)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      opacity.setValue(1);
      const spinCoin = (anim: Animated.Value, delay: number) =>
        Animated.loop(
          Animated.sequence([
            Animated.timing(anim, {
              toValue: 1,
              duration: 600 + delay,
              easing: Easing.inOut(Easing.ease),
              useNativeDriver: true,
              delay,
            }),
            Animated.timing(anim, {
              toValue: 0,
              duration: 600 + delay,
              easing: Easing.inOut(Easing.ease),
              useNativeDriver: true,
            }),
          ])
        );

      const a1 = spinCoin(coin1, 0);
      const a2 = spinCoin(coin2, 150);
      const a3 = spinCoin(coin3, 300);

      a1.start();
      a2.start();
      a3.start();

      return () => {
        a1.stop();
        a2.stop();
        a3.stop();
        Animated.timing(opacity, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }).start();
      };
    }
  }, [visible]);

  if (!visible) return null;

  const makeSpin = (anim: Animated.Value) =>
    anim.interpolate({
      inputRange: [0, 0.25, 0.5, 0.75, 1],
      outputRange: ["1", "0.1", "1", "0.1", "1"],
    });

  const makeTranslate = (anim: Animated.Value) =>
    anim.interpolate({
      inputRange: [0, 0.5, 1],
      outputRange: [0, -30, 0],
    });

  return (
    <Animated.View style={[styles.container, { opacity }]}>
      {[coin1, coin2, coin3].map((anim, idx) => (
        <Animated.View
          key={idx}
          style={[
            styles.coin,
            {
              backgroundColor: C.accent,
              borderColor: C.accentDark,
              scaleX: makeSpin(anim),
              transform: [
                { scaleX: makeSpin(anim) },
                { translateY: makeTranslate(anim) },
              ],
            },
          ]}
        >
          <Text style={[styles.coinText, { color: C.inkBlack ?? "#0D0D0D" }]}>
            ☯
          </Text>
        </Animated.View>
      ))}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 20,
    paddingVertical: 24,
  },
  coin: {
    width: 52,
    height: 52,
    borderRadius: 26,
    borderWidth: 3,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#C9A84C",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 8,
    elevation: 8,
  },
  coinText: {
    fontSize: 22,
  },
});
