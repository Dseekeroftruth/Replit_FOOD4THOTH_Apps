import React, { useEffect, useRef, useState } from 'react';
import { View, Text, Pressable, StyleSheet, Animated, Dimensions, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { useGameStore } from '../game/gameState';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path, Circle, Polygon, Line, Ellipse } from 'react-native-svg';

const { width, height } = Dimensions.get('window');

function NeonSpiralLogo({ size = 70 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      <Circle cx="50" cy="50" r="48" fill="#0a0014" stroke="#FF00FF" strokeWidth="2" />
      <Circle cx="50" cy="50" r="40" fill="none" stroke="#FF00FF" strokeWidth="0.8" opacity="0.4" />
      <Path
        d="M50 50 Q62 38 68 50 Q68 68 50 72 Q28 72 22 50 Q22 24 50 20 Q78 20 82 50 Q82 76 50 82"
        stroke="#FF00FF" strokeWidth="2.5" fill="none" strokeLinecap="round"
      />
      <Path
        d="M50 50 Q58 42 62 50 Q62 62 50 66 Q36 66 30 50 Q30 30 50 26 Q70 26 74 50 Q74 72 50 78"
        stroke="#00FFFF" strokeWidth="1.2" fill="none" strokeLinecap="round" opacity="0.8"
      />
      <Circle cx="50" cy="50" r="5" fill="#FF00FF" opacity="0.9" />
      <Circle cx="50" cy="50" r="2.5" fill="#FFFFFF" opacity="0.7" />
      <Circle cx="50" cy="20" r="3" fill="#39FF14" opacity="0.8" />
      <Circle cx="82" cy="50" r="3" fill="#FFFF00" opacity="0.8" />
      <Circle cx="50" cy="82" r="3" fill="#FF6600" opacity="0.8" />
    </Svg>
  );
}

function AnimatedStar({ x, y, delay, color }: { x: number; y: number; delay: number; color: string }) {
  const opacity = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.delay(delay),
        Animated.timing(opacity, { toValue: 1, duration: 700 + Math.random() * 600, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 0.05, duration: 1100 + Math.random() * 800, useNativeDriver: true }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, []);
  return <Animated.View style={[styles.star, { left: x, top: y, backgroundColor: color, opacity }]} />;
}

function PulsingTitle({ children, color, style }: any) {
  const scale = useRef(new Animated.Value(1)).current;
  const glow = useRef(new Animated.Value(0.6)).current;
  useEffect(() => {
    const scaleLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(scale, { toValue: 1.03, duration: 1800, useNativeDriver: true }),
        Animated.timing(scale, { toValue: 1, duration: 1800, useNativeDriver: true }),
      ])
    );
    const glowLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(glow, { toValue: 1, duration: 1400, useNativeDriver: true }),
        Animated.timing(glow, { toValue: 0.4, duration: 1400, useNativeDriver: true }),
      ])
    );
    scaleLoop.start();
    glowLoop.start();
    return () => { scaleLoop.stop(); glowLoop.stop(); };
  }, []);
  return (
    <Animated.Text style={[style, { transform: [{ scale }], color, opacity: glow }]}>
      {children}
    </Animated.Text>
  );
}

export default function TitleScreen() {
  const insets = useSafeAreaInsets();
  const { phase, resetGame, setPhase } = useGameStore();
  const hasSave = phase === 'exploration' || phase === 'ending';
  const [stars] = useState(() =>
    Array.from({ length: 60 }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      delay: Math.random() * 4000,
      color: ['#FF00FF', '#00FFFF', '#39FF14', '#FFFF00', '#FF6600'][Math.floor(Math.random() * 5)],
      key: i,
    }))
  );

  const slideY = useRef(new Animated.Value(50)).current;
  const fadeIn = useRef(new Animated.Value(0)).current;
  const logoRotate = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(slideY, { toValue: 0, duration: 1100, useNativeDriver: true }),
      Animated.timing(fadeIn, { toValue: 1, duration: 1400, useNativeDriver: true }),
    ]).start();
    Animated.loop(
      Animated.timing(logoRotate, { toValue: 1, duration: 12000, useNativeDriver: true })
    ).start();
  }, []);

  const startNew = () => {
    resetGame();
    setTimeout(() => { setPhase('exploration'); router.push('/game'); }, 100);
  };

  const continueGame = () => {
    router.push('/game');
  };

  const logoSpin = logoRotate.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] });

  return (
    <LinearGradient colors={['#0a0014', '#04000a', '#000000']} style={styles.container}>
      {stars.map(s => <AnimatedStar key={s.key} x={s.x} y={s.y} delay={s.delay} color={s.color} />)}

      <Animated.View style={[styles.content, {
        opacity: fadeIn,
        transform: [{ translateY: slideY }],
        paddingTop: insets.top + 20,
        paddingBottom: insets.bottom + 20,
      }]}>
        <Animated.View style={[styles.logoBox, { transform: [{ rotate: logoSpin }] }]}>
          <View style={[styles.logoBorderOuter, { borderColor: '#FF00FF' }]} />
          <View style={[styles.logoBorderInner, { borderColor: '#FF00FF44' }]} />
          <NeonSpiralLogo size={68} />
        </Animated.View>

        <PulsingTitle color="#FF00FF" style={styles.title}>
          THE{'\n'}NEON SERPENT{'\n'}SPIRAL
        </PulsingTitle>

        <View style={styles.taglineBox}>
          <Text style={styles.dedication}>A CULT-CLASSIC COSMIC MYSTERY{'\n'}FOR DEJAHN OF FOOD4THOTH</Text>
        </View>
        <Text style={styles.subtitle}>A MASSIVE PSYCHEDELIC ADVENTURE</Text>

        <View style={styles.buttonGroup}>
          <Pressable
            style={({ pressed }) => [styles.btnPrimary, pressed && styles.pressed]}
            onPress={startNew}
          >
            <Text style={styles.btnTextGreen}>▶ START JOURNEY</Text>
          </Pressable>

          {hasSave && (
            <Pressable
              style={({ pressed }) => [styles.btnSecondary, pressed && styles.pressed]}
              onPress={continueGame}
            >
              <Text style={styles.btnTextCyan}>◈ CONTINUE</Text>
            </Pressable>
          )}
        </View>

        <View style={styles.statRow}>
          {['10 ZONES', '10 NPCS', '5 MINI-GAMES', '6 ENDINGS'].map((s, i) => (
            <View key={i} style={styles.statPill}>
              <Text style={styles.statText}>{s}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.footer}>FOOD4THOTH INTERACTIVE ◦ WHEN THE GOING GETS WEIRD, THE WEIRD GO PRO</Text>
      </Animated.View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  star: { position: 'absolute', width: 2, height: 2, borderRadius: 1 },
  content: {
    flex: 1, alignItems: 'center', justifyContent: 'center',
    paddingHorizontal: 24, gap: 14,
  },
  logoBox: {
    width: 84, height: 84, alignItems: 'center', justifyContent: 'center', marginBottom: 6,
  },
  logoBorderOuter: {
    position: 'absolute', width: 84, height: 84, borderWidth: 2, borderRadius: 42,
  },
  logoBorderInner: {
    position: 'absolute', width: 68, height: 68, borderWidth: 1, borderRadius: 34,
  },
  title: {
    fontFamily: 'SpaceMono_400Regular', fontSize: 40, textAlign: 'center',
    letterSpacing: 2, lineHeight: 56,
    textShadowColor: '#FF00FF', textShadowRadius: 24, textShadowOffset: { width: 0, height: 0 },
  },
  taglineBox: {
    borderWidth: 1, borderColor: '#00FFFF33',
    paddingHorizontal: 16, paddingVertical: 6,
    backgroundColor: '#00FFFF08',
  },
  dedication: {
    fontFamily: 'SpaceMono_400Regular', fontSize: 12,
    textAlign: 'center', color: '#00FFFF', letterSpacing: 1, lineHeight: 22,
  },
  subtitle: {
    fontFamily: 'SpaceMono_400Regular', fontSize: 11,
    textAlign: 'center', color: '#FF00FF55', letterSpacing: 2,
  },
  buttonGroup: { gap: 10, width: '100%', maxWidth: 320, marginTop: 4 },
  btnPrimary: {
    borderWidth: 2, borderColor: '#39FF14',
    paddingVertical: 16, paddingHorizontal: 24,
    alignItems: 'center', backgroundColor: '#39FF1411',
  },
  btnSecondary: {
    borderWidth: 1, borderColor: '#00FFFF',
    paddingVertical: 14, paddingHorizontal: 24,
    alignItems: 'center', backgroundColor: '#00FFFF0A',
  },
  btnTextGreen: {
    fontFamily: 'SpaceMono_400Regular', fontSize: 21, color: '#39FF14',
    letterSpacing: 2, textShadowColor: '#39FF14', textShadowRadius: 10,
    textShadowOffset: { width: 0, height: 0 },
  },
  btnTextCyan: { fontFamily: 'SpaceMono_400Regular', fontSize: 19, color: '#00FFFF', letterSpacing: 2 },
  pressed: { opacity: 0.65, transform: [{ scale: 0.97 }] },
  statRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, justifyContent: 'center', marginTop: 6 },
  statPill: {
    borderWidth: 1, borderColor: '#FF00FF33',
    paddingHorizontal: 8, paddingVertical: 3,
    backgroundColor: '#FF00FF08',
  },
  statText: { fontFamily: 'SpaceMono_400Regular', fontSize: 10, color: '#FF00FF66', letterSpacing: 0.5 },
  footer: {
    fontFamily: 'SpaceMono_400Regular', fontSize: 9,
    color: '#FFFFFF22', letterSpacing: 0.5, textAlign: 'center', marginTop: 6,
  },
});
