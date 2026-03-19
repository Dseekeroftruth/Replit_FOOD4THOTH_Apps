import React, { useEffect, useRef } from 'react';
import { View, Text, Animated, StyleSheet, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useGameStore } from '../../game/gameState';
import { ZONES } from '../../game/zones';

const { width } = Dimensions.get('window');

const styles = StyleSheet.create({
  fallback: { flex: 1, backgroundColor: '#000' },
  scenePanel: { position: 'absolute', borderWidth: 1, padding: 6, backgroundColor: 'rgba(0,0,0,0.6)' },
  scenePanelTitle: { fontFamily: 'SpaceMono_400Regular', fontSize: 8, textAlign: 'center', letterSpacing: 0.5 },
  scenePanelSub: { fontFamily: 'SpaceMono_400Regular', fontSize: 7, textAlign: 'center', marginTop: 2, letterSpacing: 0.5 },
  sceneBench: { position: 'absolute', height: 8, backgroundColor: '#FFFF0044', borderRadius: 2 },
  monolith: { position: 'absolute', top: '30%' as any, width: '18%' as any, height: '40%' as any, borderWidth: 1, backgroundColor: 'rgba(255,0,255,0.1)' },
  dot: { position: 'absolute', borderRadius: 99 },
});

function FloatingDot({ color, size, x, y, delay }: any) {
  const anim = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.delay(delay),
        Animated.timing(anim, { toValue: 1, duration: 1500 + Math.random() * 1000, useNativeDriver: true }),
        Animated.timing(anim, { toValue: 0, duration: 1500 + Math.random() * 1000, useNativeDriver: true }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, []);
  return (
    <Animated.View style={[styles.dot, {
      width: size, height: size, backgroundColor: color, left: x, top: y,
      opacity: anim.interpolate({ inputRange: [0, 1], outputRange: [0.1, 0.6] }),
    }]} />
  );
}

const ZONE_DOTS: Record<string, { color: string; count: number }> = {
  'cosmic-bus-stop':   { color: '#00FFFF', count: 25 },
  'neon-desert':       { color: '#FF00FF', count: 20 },
  'dream-mall':        { color: '#FF00FF', count: 15 },
  'space-tv':          { color: '#39FF14', count: 30 },
  'ritual-arcade':     { color: '#39FF14', count: 20 },
  'solarpunk-garden':  { color: '#39FF14', count: 25 },
  'motel-corridor':    { color: '#FF6600', count: 15 },
  'memory-swamp':      { color: '#0080FF', count: 30 },
  'digital-temple':    { color: '#FFFF00', count: 20 },
  'cosmic-diner':      { color: '#FF6600', count: 20 },
};

function ZoneScene({ zoneId }: { zoneId: string }) {
  if (zoneId === 'cosmic-bus-stop') return (
    <>
      <View style={[styles.scenePanel, { left: '5%', top: '18%', borderColor: '#00FFFF', width: '30%' }]}>
        <Text style={[styles.scenePanelTitle, { color: '#00FFFF' }]}>NEXT BUS: EVENTUALLY</Text>
        <Text style={[styles.scenePanelSub, { color: '#00FFFF88' }]}>Previous: [DATA REDACTED]</Text>
      </View>
      <View style={[styles.scenePanel, { right: '5%', top: '52%', borderColor: '#888', width: '20%', height: '28%', alignItems: 'center', justifyContent: 'center' }]}>
        <Text style={{ fontSize: 20 }}>🗑️</Text>
      </View>
      <View style={[styles.sceneBench, { left: '30%', top: '55%', width: '38%' }]} />
    </>
  );
  if (zoneId === 'neon-desert') return (
    <>
      {[5, 65].map((x, i) => (
        <View key={i} style={[styles.monolith, { left: `${x}%` as any, borderColor: ['#FF00FF', '#00FFFF'][i] }]} />
      ))}
      <View style={[styles.scenePanel, { left: '5%', top: '18%', width: '22%', height: '57%', borderColor: '#FF00FF', justifyContent: 'center', alignItems: 'center' }]}>
        <Text style={{ fontSize: 28 }}>🎰</Text>
        <Text style={[styles.scenePanelSub, { color: '#FF00FF' }]}>VENDING</Text>
      </View>
      <View style={[styles.scenePanel, { right: '5%', top: '22%', width: '18%', height: '50%', borderColor: '#39FF14', justifyContent: 'center', alignItems: 'center' }]}>
        <Text style={{ fontSize: 28 }}>🌵</Text>
      </View>
    </>
  );
  if (zoneId === 'dream-mall') return (
    <>
      <View style={[styles.scenePanel, { left: '3%', top: '25%', width: '25%', height: '45%', borderColor: '#FF00FF', justifyContent: 'center', alignItems: 'center' }]}>
        <Text style={{ fontSize: 24 }}>🏪</Text>
        <Text style={[styles.scenePanelTitle, { color: '#FF00FF', fontSize: 7 }]}>FEELINGS DEPOT</Text>
      </View>
      <View style={[styles.scenePanel, { right: '3%', top: '25%', width: '25%', height: '45%', borderColor: '#00FFFF', justifyContent: 'center', alignItems: 'center' }]}>
        <Text style={{ fontSize: 24 }}>🌀</Text>
        <Text style={[styles.scenePanelTitle, { color: '#00FFFF', fontSize: 7 }]}>PORTAL EMPORIUM</Text>
      </View>
      <View style={[styles.scenePanel, { left: '38%', top: '40%', width: '24%', height: '35%', borderColor: '#00FFFF', justifyContent: 'center', alignItems: 'center', borderRadius: 50 }]}>
        <Text style={{ fontSize: 24 }}>⛲</Text>
      </View>
    </>
  );
  if (zoneId === 'ritual-arcade') return (
    <>
      {(['5%', '37%', '68%'] as const).map((x, i) => {
        const icons = ['🥁', '📻', '🎵'];
        const colors = ['#39FF14', '#FF00FF', '#00FFFF'];
        const labels = ['RHYTHM', 'FREQUENCY', 'MARIMBA'];
        return (
          <View key={i} style={[styles.scenePanel, { left: x, top: '18%', width: '28%', height: '58%', borderColor: colors[i], justifyContent: 'center', alignItems: 'center' }]}>
            <Text style={{ fontSize: 32 }}>{icons[i]}</Text>
            <Text style={[styles.scenePanelSub, { color: colors[i] }]}>{labels[i]}</Text>
          </View>
        );
      })}
    </>
  );
  if (zoneId === 'digital-temple') return (
    <>
      <View style={[styles.scenePanel, { left: '30%', top: '18%', width: '40%', height: '42%', borderColor: '#FFFF00', justifyContent: 'center', alignItems: 'center' }]}>
        <Text style={{ fontSize: 36 }}>⛩️</Text>
        <Text style={[styles.scenePanelSub, { color: '#FFFF00' }]}>ALTAR</Text>
      </View>
      <View style={[styles.scenePanel, { left: '3%', top: '25%', width: '22%', height: '50%', borderColor: '#39FF14', justifyContent: 'center', alignItems: 'center' }]}>
        <Text style={{ fontSize: 24 }}>🖥️</Text>
      </View>
      <View style={[styles.scenePanel, { right: '3%', top: '25%', width: '22%', height: '50%', borderColor: '#FFFF00', justifyContent: 'center', alignItems: 'center' }]}>
        <Text style={{ fontSize: 24 }}>💻</Text>
      </View>
    </>
  );
  if (zoneId === 'cosmic-diner') return (
    <>
      <View style={[styles.scenePanel, { left: '5%', top: '33%', width: '22%', height: '37%', borderColor: '#FF6600', justifyContent: 'center', alignItems: 'center' }]}>
        <Text style={{ fontSize: 28 }}>☕</Text>
        <Text style={[styles.scenePanelSub, { color: '#FF6600', fontSize: 7 }]}>∞ COFFEE</Text>
      </View>
      <View style={[styles.scenePanel, { right: '5%', top: '33%', width: '20%', height: '40%', borderColor: '#FF6600', justifyContent: 'center', alignItems: 'center' }]}>
        <Text style={{ fontSize: 28 }}>🪑</Text>
      </View>
      <View style={[styles.scenePanel, { left: '25%', top: '33%', width: '48%', height: '38%', borderColor: '#FF6600', justifyContent: 'center', alignItems: 'center' }]}>
        <Text style={[styles.scenePanelSub, { color: '#FF6600' }]}>THE COUNTER</Text>
        <Text style={{ fontSize: 20 }}>✨</Text>
      </View>
    </>
  );
  if (zoneId === 'motel-corridor') return (
    <>
      {[3, 40, 75].map((x, i) => {
        const colors = ['#FFD700', '#00FFFF', '#FF00FF'];
        const icons = ['🚪', '🧊', '🎰'];
        return (
          <View key={i} style={[styles.scenePanel, { left: `${x}%` as any, top: '25%', width: '20%', height: '50%', borderColor: colors[i], justifyContent: 'center', alignItems: 'center' }]}>
            <Text style={{ fontSize: 28 }}>{icons[i]}</Text>
          </View>
        );
      })}
    </>
  );
  if (zoneId === 'memory-swamp') return (
    <>
      <View style={[styles.scenePanel, { left: '25%', top: '35%', width: '50%', height: '35%', borderColor: '#0080FF', justifyContent: 'center', alignItems: 'center' }]}>
        <Text style={{ fontSize: 32 }}>🌊</Text>
        <Text style={[styles.scenePanelSub, { color: '#0080FF' }]}>MEMORY POOL</Text>
      </View>
      <View style={[styles.scenePanel, { left: '5%', top: '55%', width: '20%', height: '25%', borderColor: '#0080FF', justifyContent: 'center', alignItems: 'center' }]}>
        <Text style={{ fontSize: 24 }}>🐟</Text>
      </View>
      <View style={[styles.scenePanel, { right: '3%', top: '25%', width: '20%', height: '50%', borderColor: '#FFFF00', justifyContent: 'center', alignItems: 'center' }]}>
        <Text style={{ fontSize: 24 }}>⛩️</Text>
      </View>
    </>
  );
  if (zoneId === 'space-tv') return (
    <>
      <View style={[styles.scenePanel, { left: '5%', top: '25%', width: '20%', height: '35%', borderColor: '#39FF14', justifyContent: 'center', alignItems: 'center' }]}>
        <Text style={{ fontSize: 28 }}>📷</Text>
      </View>
      <View style={[styles.scenePanel, { right: '5%', top: '40%', width: '20%', height: '30%', borderColor: '#FF6600', justifyContent: 'center', alignItems: 'center' }]}>
        <Text style={{ fontSize: 28 }}>📼</Text>
      </View>
      <View style={[styles.scenePanel, { left: '40%', top: '5%', width: '20%', height: '25%', borderColor: '#39FF14', justifyContent: 'center', alignItems: 'center' }]}>
        <Text style={{ fontSize: 28 }}>📡</Text>
      </View>
    </>
  );
  if (zoneId === 'solarpunk-garden') return (
    <>
      <View style={[styles.scenePanel, { left: '5%', top: '30%', width: '22%', height: '45%', borderColor: '#39FF14', justifyContent: 'center', alignItems: 'center' }]}>
        <Text style={{ fontSize: 32 }}>🌿</Text>
      </View>
      <View style={[styles.scenePanel, { left: '38%', top: '40%', width: '24%', height: '35%', borderColor: '#00FFFF', justifyContent: 'center', alignItems: 'center' }]}>
        <Text style={{ fontSize: 28 }}>🪣</Text>
      </View>
      <View style={[styles.scenePanel, { right: '5%', top: '25%', width: '20%', height: '50%', borderColor: '#FFFF00', justifyContent: 'center', alignItems: 'center' }]}>
        <Text style={{ fontSize: 28 }}>🚪</Text>
      </View>
    </>
  );
  return null;
}

export default function ZoneBackground() {
  const currentZone = useGameStore(s => s.currentZone);
  const zone = ZONES[currentZone];
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    fadeAnim.setValue(0);
    Animated.timing(fadeAnim, { toValue: 1, duration: 600, useNativeDriver: true }).start();
  }, [currentZone]);

  if (!zone) return <View style={styles.fallback} />;

  const dotConfig = ZONE_DOTS[currentZone] || { color: '#FF00FF', count: 20 };
  const dots = Array.from({ length: dotConfig.count }, (_, i) => ({
    key: i, color: dotConfig.color,
    size: 4 + Math.random() * 8,
    x: Math.random() * width,
    y: Math.random() * 500,
    delay: Math.random() * 3000,
  }));

  return (
    <Animated.View style={[StyleSheet.absoluteFill, { opacity: fadeAnim }]}>
      <LinearGradient
        colors={zone.gradientColors as any}
        style={StyleSheet.absoluteFill}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 1 }}
      />
      {dots.map(({ key, ...dotProps }) => <FloatingDot key={key} {...dotProps} />)}
      <View style={StyleSheet.absoluteFill} pointerEvents="none">
        <ZoneScene zoneId={currentZone} />
      </View>
    </Animated.View>
  );
}
