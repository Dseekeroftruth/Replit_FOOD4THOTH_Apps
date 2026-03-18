import React, { useEffect, useRef, useState } from 'react';
import { View, Text, Pressable, StyleSheet, Animated, Dimensions, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { useGameStore } from '../game/gameState';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const { width, height } = Dimensions.get('window');

function AnimatedStar({ x, y, delay }: { x: number; y: number; delay: number }) {
  const opacity = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.delay(delay),
        Animated.timing(opacity, { toValue: 1, duration: 800, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 0.1, duration: 1200, useNativeDriver: true }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, []);
  return <Animated.View style={[styles.star, { left: x, top: y, opacity }]} />;
}

function PulsingText({ children, color, style }: any) {
  const scale = useRef(new Animated.Value(1)).current;
  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(scale, { toValue: 1.04, duration: 1600, useNativeDriver: true }),
        Animated.timing(scale, { toValue: 1, duration: 1600, useNativeDriver: true }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, []);
  return <Animated.Text style={[style, { transform: [{ scale }], color }]}>{children}</Animated.Text>;
}

export default function TitleScreen() {
  const insets = useSafeAreaInsets();
  const { phase, resetGame, setPhase } = useGameStore();
  const hasSave = phase === 'exploration' || phase === 'ending';
  const [stars] = useState(() =>
    Array.from({ length: 40 }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      delay: Math.random() * 3000,
      key: i,
    }))
  );

  const slideY = useRef(new Animated.Value(40)).current;
  const fadeIn = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(slideY, { toValue: 0, duration: 1000, useNativeDriver: true }),
      Animated.timing(fadeIn, { toValue: 1, duration: 1200, useNativeDriver: true }),
    ]).start();
  }, []);

  const startNew = () => {
    resetGame();
    setTimeout(() => { setPhase('exploration'); router.push('/game'); }, 100);
  };

  const continueGame = () => {
    router.push('/game');
  };

  return (
    <LinearGradient colors={['#0a0014', '#05000a', '#000000']} style={styles.container}>
      {stars.map(s => <AnimatedStar key={s.key} x={s.x} y={s.y} delay={s.delay} />)}

      <Animated.View style={[styles.content, { opacity: fadeIn, transform: [{ translateY: slideY }], paddingTop: insets.top + 20, paddingBottom: insets.bottom + 20 }]}>
        {/* Spiral logo */}
        <View style={styles.logoBox}>
          <Text style={styles.logoText}>🌀</Text>
          <View style={styles.logoBorder} />
        </View>

        <PulsingText color="#FF00FF" style={styles.title}>THE{'\n'}NEON SERPENT{'\n'}SPIRAL</PulsingText>

        <Text style={styles.dedication}>A CULT-CLASSIC BROWSER MYSTERY{'\n'}FOR DEJAHN OF FOOD4THOTH</Text>
        <Text style={styles.subtitle}>A MASSIVE PSYCHEDELIC ADVENTURE</Text>

        <View style={styles.buttonGroup}>
          <Pressable style={({ pressed }) => [styles.btnPrimary, pressed && styles.pressed]} onPress={startNew}>
            <Text style={styles.btnTextGreen}>▶ START JOURNEY</Text>
          </Pressable>

          {hasSave && (
            <Pressable style={({ pressed }) => [styles.btnSecondary, pressed && styles.pressed]} onPress={continueGame}>
              <Text style={styles.btnTextCyan}>◈ CONTINUE</Text>
            </Pressable>
          )}
        </View>

        <View style={styles.scrollingText}>
          <Text style={styles.ticker}>
            ◦ 10 ZONES ◦ 10 NPCS ◦ 5 MINI-GAMES ◦ 6 ENDINGS ◦ FOOD4THOTH INTERACTIVE ◦
          </Text>
        </View>
      </Animated.View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  star: { position: 'absolute', width: 2, height: 2, borderRadius: 1, backgroundColor: '#FF00FF' },
  content: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 24, gap: 16 },
  logoBox: { width: 80, height: 80, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: '#FF00FF', marginBottom: 8 },
  logoBorder: { position: 'absolute', inset: 4, borderWidth: 1, borderColor: '#FF00FF44' },
  logoText: { fontSize: 40 },
  title: { fontFamily: 'SpaceMono_400Regular', fontSize: 32, textAlign: 'center', letterSpacing: 2, lineHeight: 44, textShadowColor: '#FF00FF', textShadowRadius: 20, textShadowOffset: { width: 0, height: 0 } },
  dedication: { fontFamily: 'SpaceMono_400Regular', fontSize: 9, textAlign: 'center', color: '#00FFFF', letterSpacing: 1, lineHeight: 16 },
  subtitle: { fontFamily: 'SpaceMono_400Regular', fontSize: 8, textAlign: 'center', color: '#FF00FF88', letterSpacing: 2 },
  buttonGroup: { gap: 12, width: '100%', maxWidth: 320, marginTop: 8 },
  btnPrimary: { borderWidth: 2, borderColor: '#39FF14', paddingVertical: 16, paddingHorizontal: 24, alignItems: 'center', backgroundColor: '#39FF1411' },
  btnSecondary: { borderWidth: 1, borderColor: '#00FFFF', paddingVertical: 14, paddingHorizontal: 24, alignItems: 'center', backgroundColor: '#00FFFF11' },
  btnTextGreen: { fontFamily: 'SpaceMono_400Regular', fontSize: 16, color: '#39FF14', letterSpacing: 2, textShadowColor: '#39FF14', textShadowRadius: 8, textShadowOffset: { width: 0, height: 0 } },
  btnTextCyan: { fontFamily: 'SpaceMono_400Regular', fontSize: 14, color: '#00FFFF', letterSpacing: 2 },
  pressed: { opacity: 0.7, transform: [{ scale: 0.97 }] },
  scrollingText: { marginTop: 16 },
  ticker: { fontFamily: 'SpaceMono_400Regular', fontSize: 8, color: '#FF00FF44', letterSpacing: 1, textAlign: 'center' },
});
