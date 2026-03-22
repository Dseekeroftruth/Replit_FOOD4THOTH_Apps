import React, { useEffect, useRef } from 'react';
import { View, Text, Animated, StyleSheet, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useGameStore } from '../../game/gameState';
import { useSettingsStore } from '../../game/settingsStore';
import { ZONES } from '../../game/zones';
import Svg, { Path, Rect, Circle, Line, Ellipse, Polygon, Defs, Pattern } from 'react-native-svg';

const { width, height: screenHeight } = Dimensions.get('window');

const styles = StyleSheet.create({
  fallback: { flex: 1, backgroundColor: '#000' },
  panel: { position: 'absolute', borderWidth: 1, padding: 6, backgroundColor: 'rgba(0,0,0,0.7)' },
  panelTitle: { fontFamily: 'SpaceMono_400Regular', fontSize: 8, textAlign: 'center', letterSpacing: 0.5 },
  panelSub: { fontFamily: 'SpaceMono_400Regular', fontSize: 7, textAlign: 'center', marginTop: 2 },
  dot: { position: 'absolute', borderRadius: 99 },
});

function FloatingDot({ color, size, x, y, delay, reducedMotion, effectIntensity }: any) {
  const anim = useRef(new Animated.Value(0.5)).current;
  useEffect(() => {
    if (reducedMotion) return;
    const loop = Animated.loop(
      Animated.sequence([
        Animated.delay(delay),
        Animated.timing(anim, { toValue: 1, duration: 1800 + Math.random() * 1000, useNativeDriver: true }),
        Animated.timing(anim, { toValue: 0, duration: 1800 + Math.random() * 1000, useNativeDriver: true }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [reducedMotion]);
  const minOpacity = 0.04 * effectIntensity;
  const maxOpacity = 0.55 * effectIntensity;
  return (
    <Animated.View style={[styles.dot, {
      width: size, height: size, backgroundColor: color, left: x, top: y,
      opacity: reducedMotion
        ? maxOpacity * 0.5
        : anim.interpolate({ inputRange: [0, 1], outputRange: [minOpacity, maxOpacity] }),
    }]} />
  );
}

const ZONE_DOTS: Record<string, { color: string; count: number }> = {
  'cosmic-bus-stop':  { color: '#00FFFF', count: 20 },
  'neon-desert':      { color: '#FF00FF', count: 16 },
  'dream-mall':       { color: '#FF00FF', count: 14 },
  'space-tv':         { color: '#39FF14', count: 22 },
  'ritual-arcade':    { color: '#39FF14', count: 18 },
  'solarpunk-garden': { color: '#39FF14', count: 20 },
  'motel-corridor':   { color: '#FF6600', count: 14 },
  'memory-swamp':     { color: '#0080FF', count: 24 },
  'digital-temple':   { color: '#FFFF00', count: 16 },
  'cosmic-diner':     { color: '#FF6600', count: 16 },
};

function CosmicBusStop() {
  return (
    <>
      <View style={[styles.panel, { left: '5%', top: '16%', borderColor: '#00FFFF', width: '52%' }]}>
        <Text style={[styles.panelTitle, { color: '#00FFFF', fontSize: 13 }]}>NEXT BUS: EVENTUALLY</Text>
        <Text style={[styles.panelSub, { color: '#00FFFF66', fontSize: 11 }]}>Prev: [DATA REDACTED]</Text>
        <Text style={[styles.panelSub, { color: '#00FFFF33', fontSize: 10 }]}>Reason: ¯\_(ツ)_/¯</Text>
      </View>
      <View style={[styles.panel, { left: '30%', top: '55%', borderColor: '#FFFF0044', width: '38%', height: 8, padding: 0 }]} />
      <Svg width="20%" height="30%" style={{ position: 'absolute', right: '5%', top: '50%' }}>
        <Rect x="4" y="4" width="70%" height="80%" rx="3" fill="#111111" stroke="#888888" strokeWidth="2" />
        <Rect x="10" y="10" width="60%" height="30%" rx="1" fill="#111111" stroke="#88888866" strokeWidth="1" />
        <Line x1="20%" y1="60%" x2="80%" y2="60%" stroke="#888888" strokeWidth="1" />
        <Line x1="20%" y1="70%" x2="70%" y2="70%" stroke="#88888866" strokeWidth="1" />
        <Line x1="20%" y1="80%" x2="75%" y2="80%" stroke="#88888844" strokeWidth="1" />
      </Svg>
    </>
  );
}

function NeonDesert() {
  return (
    <>
      <View style={[styles.panel, { left: '5%', top: '18%', width: '22%', height: '55%', borderColor: '#FF00FF', justifyContent: 'center', alignItems: 'center' }]}>
        <Svg width="100%" height="100%" viewBox="0 0 60 90">
          <Rect x="4" y="4" width="52" height="82" rx="4" fill="#0a0014" stroke="#FF00FF" strokeWidth="2" />
          <Rect x="10" y="14" width="40" height="30" rx="2" fill="#000a10" stroke="#FF00FF" strokeWidth="1" />
          <Circle cx="22" cy="28" r="7" fill="#FF00FF" opacity="0.3" stroke="#FF00FF" strokeWidth="1" />
          <Circle cx="38" cy="28" r="7" fill="#FF00FF" opacity="0.3" stroke="#FF00FF" strokeWidth="1" />
          <Circle cx="22" cy="28" r="3" fill="#FF00FF" opacity="0.8" />
          <Circle cx="38" cy="28" r="3" fill="#FF00FF" opacity="0.8" />
          <Rect x="14" y="52" width="32" height="22" rx="2" fill="#0a0014" stroke="#FF00FF" strokeWidth="1" />
          <Circle cx="30" cy="63" r="8" fill="#FF00FF" opacity="0.2" stroke="#FF00FF" strokeWidth="1" />
          <Line x1="14" y1="78" x2="46" y2="78" stroke="#FF00FF" strokeWidth="1.5" />
        </Svg>
        <Text style={[styles.panelSub, { color: '#FF00FF', position: 'absolute', bottom: 4 }]}>VENDING</Text>
      </View>
      <View style={[{ position: 'absolute', left: '27%', top: '20%', width: '14%', height: '50%' }]}>
        <Svg width="100%" height="100%" viewBox="0 0 40 80">
          <Rect x="16" y="20" width="12" height="55" rx="6" fill="#001500" stroke="#39FF14" strokeWidth="2" />
          <Path d="M16 40 Q4 38 2 26 Q8 24 10 36Z" fill="#001500" stroke="#39FF14" strokeWidth="1.5" />
          <Path d="M24 34 Q36 32 38 20 Q32 18 30 30Z" fill="#001500" stroke="#39FF14" strokeWidth="1.5" />
          <Circle cx="22" cy="18" r="4" fill="#39FF14" opacity="0.7" />
        </Svg>
      </View>
      <View style={[{ position: 'absolute', right: '5%', top: '20%', width: '12%', height: '40%' }]}>
        <Svg width="100%" height="100%" viewBox="0 0 40 70">
          <Rect x="16" y="18" width="12" height="48" rx="5" fill="#001500" stroke="#39FF14" strokeWidth="2" />
          <Path d="M16 38 Q6 36 4 26 Q8 24 10 34Z" fill="#001500" stroke="#39FF14" strokeWidth="1.5" />
          <Circle cx="22" cy="16" r="4" fill="#39FF14" opacity="0.6" />
        </Svg>
      </View>
      <View style={[styles.panel, { left: '34%', top: '6%', right: '18%', height: '12%', borderColor: '#FF6600', justifyContent: 'center', alignItems: 'center' }]}>
        <Text style={[styles.panelSub, { color: '#FF660088', fontSize: 6 }]}>— — — — — — — — — — —</Text>
      </View>
    </>
  );
}

function DreamMall() {
  return (
    <>
      <View style={[styles.panel, { left: '3%', top: '11%', width: '26%', height: '46%', borderColor: '#FF00FF', justifyContent: 'center', alignItems: 'center' }]}>
        <Svg width="60%" height="60%" viewBox="0 0 70 70">
          <Rect x="8" y="28" width="54" height="38" rx="2" fill="#0a0014" stroke="#FF00FF" strokeWidth="2" />
          <Path d="M4 28 Q8 10 16 8 L54 8 Q62 10 66 28Z" fill="#0a0014" stroke="#FF00FF" strokeWidth="2" />
          <Rect x="24" y="42" width="22" height="24" rx="2" fill="#000" stroke="#FF00FF" strokeWidth="1.5" />
          <Rect x="34" y="42" width="2" height="24" fill="#FF00FF" opacity="0.5" />
          <Rect x="24" y="54" width="22" height="2" fill="#FF00FF" opacity="0.5" />
        </Svg>
        <Text style={[styles.panelTitle, { color: '#FF00FF', fontSize: 10 }]}>FEELINGS DEPOT</Text>
        <Text style={[styles.panelSub, { color: '#FF00FF66', fontSize: 9 }]}>Melancholy: on sale</Text>
      </View>
      <View style={[styles.panel, { right: '3%', top: '11%', width: '26%', height: '46%', borderColor: '#00FFFF', justifyContent: 'center', alignItems: 'center' }]}>
        <Svg width="60%" height="60%" viewBox="0 0 60 60">
          <Circle cx="30" cy="30" r="26" fill="none" stroke="#00FFFF" strokeWidth="2" />
          <Circle cx="30" cy="30" r="20" fill="none" stroke="#00FFFF" strokeWidth="1.5" opacity="0.7" />
          <Circle cx="30" cy="30" r="14" fill="none" stroke="#00FFFF" strokeWidth="1" opacity="0.5" />
          <Circle cx="30" cy="30" r="8" fill="#00FFFF" opacity="0.3" />
          <Circle cx="30" cy="30" r="3" fill="#00FFFF" opacity="0.9" />
        </Svg>
        <Text style={[styles.panelTitle, { color: '#00FFFF', fontSize: 10 }]}>PORTAL EMPORIUM</Text>
        <Text style={[styles.panelSub, { color: '#00FFFF55', fontSize: 9 }]}>"Somewhere Weirder": 2-for-1</Text>
      </View>
      <View style={[styles.panel, { left: '38%', top: '26%', width: '24%', height: '34%', borderColor: '#00FFFF', justifyContent: 'center', alignItems: 'center', borderRadius: 60 }]}>
        <Svg width="70%" height="70%" viewBox="0 0 60 70">
          <Rect x="20" y="56" width="20" height="10" rx="2" fill="#001020" stroke="#00FFFF" strokeWidth="1.5" />
          <Rect x="8" y="46" width="44" height="14" rx="3" fill="#001020" stroke="#00FFFF" strokeWidth="2" />
          <Rect x="26" y="20" width="8" height="28" rx="2" fill="#001020" stroke="#00FFFF" strokeWidth="1.5" />
          <Circle cx="30" cy="16" r="6" fill="#00FFFF" opacity="0.3" stroke="#00FFFF" strokeWidth="1.5" />
          <Path d="M24 16 Q18 8 20 4 Q26 8 24 16Z" fill="#00FFFF" opacity="0.6" />
          <Path d="M36 16 Q42 8 40 4 Q34 8 36 16Z" fill="#00FFFF" opacity="0.6" />
        </Svg>
      </View>
    </>
  );
}

function SpaceTv() {
  return (
    <>
      <View style={[{ position: 'absolute', left: '5%', top: '22%', width: '20%', height: '32%' }]}>
        <Svg width="100%" height="100%" viewBox="0 0 70 60">
          <Rect x="6" y="14" width="58" height="42" rx="4" fill="#001500" stroke="#39FF14" strokeWidth="2" />
          <Path d="M20 14 Q22 6 28 6 L42 6 Q48 6 50 14Z" fill="#001500" stroke="#39FF14" strokeWidth="1.5" />
          <Circle cx="35" cy="34" r="14" fill="#001500" stroke="#39FF14" strokeWidth="1.5" />
          <Circle cx="35" cy="34" r="9" fill="#002200" stroke="#39FF14" strokeWidth="1" />
          <Circle cx="35" cy="34" r="5" fill="#39FF14" opacity="0.5" />
          <Circle cx="35" cy="34" r="2" fill="#39FF14" opacity="0.9" />
          <Circle cx="14" cy="22" r="4" fill="#001500" stroke="#39FF14" strokeWidth="1" />
        </Svg>
      </View>
      <View pointerEvents="none" style={[{ position: 'absolute', right: '5%', top: '24%', width: '20%', height: '28%' }]}>
        <Svg width="100%" height="100%" viewBox="0 0 80 60">
          <Rect x="4" y="8" width="72" height="48" rx="4" fill="#112200" stroke="#39FF14" strokeWidth="2" />
          <Circle cx="24" cy="32" r="8" fill="#002200" stroke="#39FF14" strokeWidth="1.5" />
          <Circle cx="56" cy="32" r="8" fill="#002200" stroke="#39FF14" strokeWidth="1.5" />
          <Circle cx="24" cy="32" r="3" fill="#39FF14" opacity="0.5" />
          <Circle cx="56" cy="32" r="3" fill="#39FF14" opacity="0.5" />
          <Line x1="24" y1="24" x2="56" y2="24" stroke="#39FF14" strokeWidth="0.8" />
          <Line x1="24" y1="40" x2="56" y2="40" stroke="#39FF1444" strokeWidth="0.8" />
        </Svg>
      </View>
      <View style={[{ position: 'absolute', left: '38%', top: '4%', width: '20%', height: '22%' }]}>
        <Svg width="100%" height="100%" viewBox="0 0 60 80">
          <Rect x="26" y="30" width="8" height="44" rx="2" fill="#001500" stroke="#39FF14" strokeWidth="1.5" />
          <Path d="M30 30 L10 10" stroke="#39FF14" strokeWidth="2" />
          <Path d="M30 30 L50 10" stroke="#39FF14" strokeWidth="2" />
          <Circle cx="10" cy="10" r="4" fill="#39FF14" opacity="0.8" />
          <Circle cx="50" cy="10" r="4" fill="#39FF14" opacity="0.8" />
          <Circle cx="30" cy="30" r="8" fill="#39FF14" opacity="0.2" />
        </Svg>
      </View>
      <View style={[styles.panel, { left: '5%', top: '55%', right: '5%', height: '16%', borderColor: '#39FF1433', justifyContent: 'center', alignItems: 'center' }]}>
        <Text style={[styles.panelSub, { color: '#39FF1466', fontSize: 10, letterSpacing: 2 }]}>◉ ON AIR — BROADCASTING ◉ ON AIR — BROADCASTING ◉</Text>
      </View>
    </>
  );
}

function RitualArcade() {
  const machineData = [
    { left: '4%', color: '#39FF14', label: 'RHYTHM RITUAL', type: 'drum' },
    { left: '36%', color: '#FF00FF', label: 'FREQUENCY', type: 'radio' },
    { left: '68%', color: '#00FFFF', label: 'ALIEN MARIMBA', type: 'note' },
  ];
  return (
    <>
      {machineData.map((m, i) => (
        <View key={i} style={[styles.panel, { left: m.left as any, top: '16%', width: '28%', height: '60%', borderColor: m.color, justifyContent: 'center', alignItems: 'center', gap: 6 }]}>
          <Svg width="60%" height="50%" viewBox="0 0 70 70">
            {m.type === 'drum' ? (
              <>
                <Ellipse cx="35" cy="20" rx="28" ry="10" fill="#001500" stroke={m.color} strokeWidth="2" />
                <Rect x="7" y="20" width="56" height="36" fill="#001500" stroke={m.color} strokeWidth="1.5" />
                <Ellipse cx="35" cy="56" rx="28" ry="10" fill="#001500" stroke={m.color} strokeWidth="2" />
                <Circle cx="35" cy="38" r="8" fill="#002200" stroke={m.color} strokeWidth="1" />
              </>
            ) : m.type === 'radio' ? (
              <>
                <Rect x="6" y="20" width="58" height="38" rx="4" fill="#0a0014" stroke={m.color} strokeWidth="2" />
                <Circle cx="22" cy="38" r="12" fill="#0a0014" stroke={m.color} strokeWidth="1.5" />
                <Circle cx="22" cy="38" r="5" fill={m.color} opacity="0.6" />
                <Rect x="40" y="28" width="18" height="20" rx="2" fill="#000" stroke={m.color} strokeWidth="1" />
                <Line x1="44" y1="34" x2="54" y2="34" stroke={m.color} strokeWidth="1" opacity="0.6" />
                <Line x1="44" y1="39" x2="52" y2="39" stroke={m.color} strokeWidth="1" opacity="0.4" />
              </>
            ) : (
              <>
                <Rect x="10" y="14" width="50" height="48" rx="3" fill="#001820" stroke={m.color} strokeWidth="2" />
                <Rect x="14" y="22" width="10" height="32" rx="3" fill={m.color} opacity="0.7" />
                <Rect x="28" y="28" width="10" height="26" rx="3" fill={m.color} opacity="0.6" />
                <Rect x="42" y="18" width="10" height="36" rx="3" fill={m.color} opacity="0.8" />
              </>
            )}
          </Svg>
          <Text style={[styles.panelSub, { color: m.color, fontSize: 10, textAlign: 'center', letterSpacing: 0.5 }]}>{m.label}</Text>
        </View>
      ))}
    </>
  );
}

function SolarpunkGarden() {
  return (
    <>
      <View style={[{ position: 'absolute', left: '4%', top: '28%', width: '22%', height: '48%' }]}>
        <Svg width="100%" height="100%" viewBox="0 0 60 80">
          <Rect x="26" y="50" width="8" height="24" rx="2" fill="#001500" stroke="#39FF14" strokeWidth="1.5" />
          <Path d="M30 50 Q16 44 12 30 Q18 26 24 34 Q26 44 30 50Z" fill="#001500" stroke="#39FF14" strokeWidth="1.5" />
          <Path d="M30 42 Q44 36 48 22 Q42 18 36 26 Q32 36 30 42Z" fill="#001500" stroke="#39FF14" strokeWidth="1.5" />
          <Path d="M30 34 Q20 22 22 10 Q28 8 30 20 Q30 28 30 34Z" fill="#001500" stroke="#39FF14" strokeWidth="1.5" />
          <Circle cx="22" cy="10" r="5" fill="#39FF14" opacity="0.8" />
          <Circle cx="48" cy="22" r="4" fill="#FF6699" opacity="0.8" />
        </Svg>
      </View>
      <View style={[{ position: 'absolute', left: '36%', top: '38%', width: '24%', height: '36%' }]}>
        <Svg width="100%" height="100%" viewBox="0 0 70 70">
          <Rect x="8" y="32" width="54" height="32" rx="2" fill="#001020" stroke="#00FFFF" strokeWidth="2" />
          <Ellipse cx="35" cy="32" rx="27" ry="8" fill="#001020" stroke="#00FFFF" strokeWidth="2" />
          <Rect x="32" y="6" width="6" height="28" rx="1" fill="#001020" stroke="#00FFFF" strokeWidth="1.5" />
          <Rect x="20" y="6" width="30" height="6" rx="2" fill="#001020" stroke="#00FFFF" strokeWidth="1.5" />
          <Ellipse cx="35" cy="32" rx="18" ry="5" fill="#00FFFF" opacity="0.2" />
        </Svg>
      </View>
      <View style={[{ position: 'absolute', right: '4%', top: '22%', width: '20%', height: '52%' }]}>
        <Svg width="100%" height="100%" viewBox="0 0 50 80">
          <Rect x="4" y="4" width="42" height="72" rx="2" fill="#0a0500" stroke="#FFFF00" strokeWidth="2" />
          <Rect x="30" y="36" width="8" height="8" rx="4" fill="#FFFF00" opacity="0.8" />
          <Line x1="25" y1="4" x2="25" y2="76" stroke="#FFFF00" strokeWidth="0.8" opacity="0.3" />
          <Polygon points="25,14 32,20 18,20" fill="#FFFF00" opacity="0.5" />
        </Svg>
      </View>
      <View style={[{ position: 'absolute', right: '26%', top: '15%', width: '14%', height: '24%' }]}>
        <Svg width="100%" height="100%" viewBox="0 0 40 50">
          <Rect x="14" y="28" width="8" height="18" rx="2" fill="#001500" stroke="#39FF14" strokeWidth="1" />
          <Path d="M18 28 Q10 22 8 12 Q14 10 16 20Z" fill="#001500" stroke="#39FF14" strokeWidth="1" />
          <Path d="M18 22 Q26 16 28 6 Q22 4 20 14Z" fill="#001500" stroke="#39FF14" strokeWidth="1" />
          <Circle cx="8" cy="12" r="3" fill="#FF6699" opacity="0.8" />
        </Svg>
      </View>
    </>
  );
}

function MotelCorridor() {
  const doors = [
    { left: '3%', color: '#FFD700', num: '104' },
    { left: '40%', color: '#00FFFF', num: '∞' },
    { left: '75%', color: '#FF00FF', num: '111' },
  ];
  return (
    <>
      {doors.map((d, i) => (
        <View key={i} style={[{ position: 'absolute', left: d.left as any, top: '24%', width: '20%', height: '52%' }]}>
          <Svg width="100%" height="100%" viewBox="0 0 50 80">
            <Rect x="4" y="4" width="42" height="72" rx="2" fill="#0a0500" stroke={d.color} strokeWidth="2" />
            <Rect x="30" y="36" width="8" height="8" rx="4" fill={d.color} opacity="0.8" />
            <Line x1="25" y1="4" x2="25" y2="76" stroke={d.color} strokeWidth="0.8" opacity="0.3" />
          </Svg>
          <Text style={[styles.panelSub, { color: d.color, position: 'absolute', top: '10%', alignSelf: 'center', fontSize: d.num === '∞' ? 28 : 16 }]}>{d.num}</Text>
        </View>
      ))}
      <View style={[styles.panel, { left: 0, right: 0, top: '22%', height: 4, borderColor: '#FF660022', padding: 0 }]} />
      <View style={[styles.panel, { left: 0, right: 0, top: '78%', height: 4, borderColor: '#FF660022', padding: 0 }]} />
    </>
  );
}

function MemorySwamp() {
  return (
    <>
      <View style={[{ position: 'absolute', left: '22%', top: '33%', width: '56%', height: '36%' }]}>
        <Svg width="100%" height="100%" viewBox="0 0 70 60">
          <Path d="M6 34 Q16 20 35 18 Q54 20 64 34 Q68 42 66 52 L4 52 Q2 42 6 34Z" fill="#001830" stroke="#0080FF" strokeWidth="2" />
          <Path d="M10 38 Q22 26 35 24 Q48 26 60 38" fill="none" stroke="#0080FF" strokeWidth="1.5" opacity="0.6" />
          <Circle cx="35" cy="36" r="8" fill="#0080FF" opacity="0.2" />
          <Path d="M29 8 Q35 2 41 8 Q35 16 29 8Z" fill="#0080FF" opacity="0.7" />
        </Svg>
      </View>
      <View style={[{ position: 'absolute', left: '4%', top: '52%', width: '20%', height: '26%' }]}>
        <Svg width="100%" height="100%" viewBox="0 0 80 50">
          <Path d="M14 25 Q6 10 2 25 Q6 40 14 25Z" fill="#0080FF" opacity="0.8" />
          <Ellipse cx="46" cy="25" rx="30" ry="16" fill="#001830" stroke="#0080FF" strokeWidth="2" />
          <Circle cx="64" cy="20" r="4" fill="#0080FF" opacity="0.5" stroke="#0080FF" strokeWidth="1" />
          <Circle cx="64" cy="20" r="2" fill="#FFFFFF" opacity="0.6" />
        </Svg>
      </View>
      <View style={[{ position: 'absolute', right: '3%', top: '24%', width: '20%', height: '52%' }]}>
        <Svg width="100%" height="100%" viewBox="0 0 70 70">
          <Polygon points="35,6 60,28 52,62 18,62 10,28" fill="#0f0f00" stroke="#FFFF00" strokeWidth="2" />
          <Circle cx="35" cy="36" r="8" fill="#FFFF00" opacity="0.3" stroke="#FFFF00" strokeWidth="1.5" />
          <Circle cx="35" cy="36" r="4" fill="#FFFF00" opacity="0.8" />
        </Svg>
      </View>
      {[0.05, 0.15, 0.28].map((op, i) => (
        <View key={i} style={[styles.dot, { width: 5+i*2, height: 5+i*2, backgroundColor: '#0080FF', left: (30+i*20)+'%' as any, top: (20+i*12)+'%' as any, opacity: op+0.2 }]} />
      ))}
    </>
  );
}

function DigitalTemple() {
  return (
    <>
      <View style={[{ position: 'absolute', left: '28%', top: '14%', width: '44%', height: '44%' }]}>
        <Svg width="100%" height="100%" viewBox="0 0 70 70">
          <Polygon points="35,6 60,28 52,62 18,62 10,28" fill="#0f0f00" stroke="#FFFF00" strokeWidth="2" />
          <Polygon points="35,16 52,30 46,56 24,56 18,30" fill="none" stroke="#FFFF0066" strokeWidth="1.2" />
          <Circle cx="35" cy="36" r="10" fill="#FFFF00" opacity="0.15" stroke="#FFFF00" strokeWidth="1.5" />
          <Circle cx="35" cy="36" r="5" fill="#FFFF00" opacity="0.6" />
          <Circle cx="35" cy="36" r="2" fill="#FFFFFF" opacity="0.7" />
          <Line x1="35" y1="6" x2="35" y2="16" stroke="#FFFF00" strokeWidth="1.5" />
        </Svg>
      </View>
      <View style={[{ position: 'absolute', left: '2%', top: '22%', width: '24%', height: '52%' }]}>
        <Svg width="100%" height="100%" viewBox="0 0 60 80">
          <Rect x="8" y="6" width="44" height="20" rx="2" fill="#001500" stroke="#39FF14" strokeWidth="1.5" />
          <Rect x="8" y="30" width="44" height="20" rx="2" fill="#001500" stroke="#39FF14" strokeWidth="1.5" />
          <Rect x="8" y="54" width="44" height="20" rx="2" fill="#001500" stroke="#39FF14" strokeWidth="1.5" />
          <Circle cx="44" cy="16" r="3" fill="#39FF14" opacity="0.8" />
          <Circle cx="44" cy="40" r="3" fill="#39FF14" opacity="0.6" />
          <Circle cx="44" cy="64" r="3" fill="#39FF14" opacity="0.4" />
          <Line x1="14" y1="16" x2="36" y2="16" stroke="#39FF14" strokeWidth="0.8" opacity="0.5" />
          <Line x1="14" y1="40" x2="36" y2="40" stroke="#39FF14" strokeWidth="0.8" opacity="0.5" />
          <Line x1="14" y1="64" x2="36" y2="64" stroke="#39FF14" strokeWidth="0.8" opacity="0.5" />
        </Svg>
      </View>
      <View style={[{ position: 'absolute', right: '2%', top: '22%', width: '22%', height: '52%' }]}>
        <Svg width="100%" height="100%" viewBox="0 0 70 60">
          <Rect x="4" y="4" width="62" height="52" rx="4" fill="#0a0a00" stroke="#FFFF00" strokeWidth="2" />
          <Rect x="8" y="8" width="54" height="40" rx="2" fill="#050500" />
          <Path d="M12 22 L20 28 L12 34" stroke="#FFFF00" strokeWidth="2" fill="none" />
          <Line x1="24" y1="34" x2="44" y2="34" stroke="#FFFF00" strokeWidth="2" />
          <Circle cx="50" cy="34" r="2" fill="#FFFF00" opacity="0.8" />
        </Svg>
      </View>
    </>
  );
}

function CosmicDiner() {
  return (
    <>
      <View style={[{ position: 'absolute', left: '1%', top: '30%', width: '22%', height: '40%' }]}>
        <Svg width="100%" height="100%" viewBox="0 0 60 70">
          <Path d="M10 22 L12 62 Q14 68 20 68 L40 68 Q46 68 48 62 L50 22Z" fill="#1a0800" stroke="#FF6600" strokeWidth="2" />
          <Line x1="10" y1="22" x2="50" y2="22" stroke="#FF6600" strokeWidth="2" />
          <Path d="M50 30 Q60 30 60 38 Q60 46 50 46" stroke="#FF6600" strokeWidth="2" fill="none" />
          <Path d="M22 10 Q22 4 28 2 Q28 10 22 10Z" fill="#FF6600" opacity="0.6" />
          <Path d="M30 8 Q30 2 36 2 Q36 8 30 8Z" fill="#FF6600" opacity="0.6" />
          <Circle cx="30" cy="44" r="10" fill="#0a0400" stroke="#FF6600" strokeWidth="1" />
          <Circle cx="30" cy="44" r="5" fill="#FF6600" opacity="0.3" />
        </Svg>
      </View>
      <View style={[{ position: 'absolute', right: '4%', top: '48%', width: '20%', height: '42%' }]}>
        <Svg width="100%" height="100%" viewBox="0 0 60 80">
          <Rect x="10" y="24" width="40" height="6" rx="2" fill="#1a0800" stroke="#FF6600" strokeWidth="1.5" />
          <Rect x="16" y="30" width="28" height="22" rx="2" fill="#1a0800" stroke="#FF6600" strokeWidth="1.5" />
          <Rect x="10" y="8" width="8" height="28" rx="2" fill="#1a0800" stroke="#FF6600" strokeWidth="1.5" />
          <Rect x="42" y="8" width="8" height="28" rx="2" fill="#1a0800" stroke="#FF6600" strokeWidth="1.5" />
          <Rect x="16" y="52" width="6" height="22" rx="2" fill="#1a0800" stroke="#FF6600" strokeWidth="1.5" />
          <Rect x="38" y="52" width="6" height="22" rx="2" fill="#1a0800" stroke="#FF6600" strokeWidth="1.5" />
        </Svg>
      </View>
      <View style={[styles.panel, { left: '24%', top: '30%', right: '22%', height: '40%', borderColor: '#FF660066', justifyContent: 'center', alignItems: 'center', gap: 6 }]}>
        <Text style={[styles.panelTitle, { color: '#FF6600', fontSize: 11 }]}>THE COUNTER</Text>
        <Text style={[styles.panelSub, { color: '#FF660088', fontSize: 10 }]}>coffee: ∞</Text>
        <Text style={[styles.panelSub, { color: '#FF660055', fontSize: 10 }]}>pie: symbolic</Text>
        <Text style={[styles.panelSub, { color: '#FF660033', fontSize: 9 }]}>advice: unsolicited but accurate</Text>
      </View>
    </>
  );
}

function CRTOverlay({ intensity, reducedMotion }: { intensity: number; reducedMotion: boolean }) {
  const flickerAnim = useRef(new Animated.Value(1)).current;
  const beamY = useRef(new Animated.Value(-8)).current;

  useEffect(() => {
    if (intensity === 0 || reducedMotion) {
      flickerAnim.setValue(1);
      return;
    }
    const flicker = Animated.loop(
      Animated.sequence([
        Animated.delay(700 + Math.random() * 1600),
        Animated.timing(flickerAnim, { toValue: 0.86 + (1 - intensity) * 0.12, duration: 45, useNativeDriver: true }),
        Animated.timing(flickerAnim, { toValue: 1, duration: 35, useNativeDriver: true }),
        Animated.delay(50),
        Animated.timing(flickerAnim, { toValue: 0.94, duration: 20, useNativeDriver: true }),
        Animated.timing(flickerAnim, { toValue: 1, duration: 20, useNativeDriver: true }),
      ])
    );
    flicker.start();
    const beamSpeed = Math.max(800, 3800 - intensity * 3000);
    const beamPause = Math.max(200, 2000 - intensity * 1800);
    const beam = Animated.loop(
      Animated.sequence([
        Animated.timing(beamY, { toValue: screenHeight + 10, duration: beamSpeed, useNativeDriver: true }),
        Animated.timing(beamY, { toValue: -8, duration: 0, useNativeDriver: true }),
        Animated.delay(beamPause),
      ])
    );
    beam.start();
    return () => { flicker.stop(); beam.stop(); };
  }, [intensity, reducedMotion]);

  if (intensity === 0) return null;

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      <Animated.View style={[StyleSheet.absoluteFill, { opacity: flickerAnim }]}>
        <Svg width="100%" height={screenHeight} style={{ opacity: intensity * 0.28 }}>
          <Defs>
            <Pattern id="scanlines" x="0" y="0" width={width} height="5" patternUnits="userSpaceOnUse">
              <Rect x="0" y="0" width={width} height="2" fill="#000000" />
            </Pattern>
          </Defs>
          <Rect x="0" y="0" width="100%" height="100%" fill="url(#scanlines)" />
        </Svg>
        <LinearGradient
          colors={['rgba(0,0,0,0.75)', 'transparent', 'transparent', 'rgba(0,0,0,0.75)']}
          style={[StyleSheet.absoluteFill, { opacity: intensity * 0.9 }]}
          start={{ x: 0.5, y: 0 }}
          end={{ x: 0.5, y: 1 }}
        />
        <LinearGradient
          colors={['rgba(0,0,0,0.6)', 'transparent', 'transparent', 'rgba(0,0,0,0.6)']}
          style={[StyleSheet.absoluteFill, { opacity: intensity * 0.7 }]}
          start={{ x: 0, y: 0.5 }}
          end={{ x: 1, y: 0.5 }}
        />
        {intensity > 0.3 && (
          <>
            <View style={[StyleSheet.absoluteFill, {
              backgroundColor: 'rgba(255,0,60,0.05)',
              transform: [{ translateX: intensity * 5 }],
              opacity: intensity,
            }]} />
            <View style={[StyleSheet.absoluteFill, {
              backgroundColor: 'rgba(0,255,220,0.05)',
              transform: [{ translateX: -intensity * 5 }],
              opacity: intensity,
            }]} />
          </>
        )}
      </Animated.View>
      {!reducedMotion && intensity > 0.15 && (
        <Animated.View style={{
          position: 'absolute', left: 0, right: 0, height: 3,
          backgroundColor: `rgba(200,255,255,${intensity * 0.2})`,
          shadowColor: '#00FFFF', shadowOpacity: intensity * 0.7, shadowRadius: 6, elevation: 2,
          transform: [{ translateY: beamY }],
        }} />
      )}
    </View>
  );
}

function PsychedelicOverlay({ intensity, zoneColor, reducedMotion }: {
  intensity: number; zoneColor: string; reducedMotion: boolean;
}) {
  const pulseAnim  = useRef(new Animated.Value(0)).current;
  const rotateAnim = useRef(new Animated.Value(0)).current;
  const flashAnim  = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (intensity === 0) return;
    if (reducedMotion) { pulseAnim.setValue(0.5); return; }

    const pulseDur = Math.max(350, 1800 - intensity * 1450);
    const pulse = Animated.loop(Animated.sequence([
      Animated.timing(pulseAnim, { toValue: 1, duration: pulseDur, useNativeDriver: true }),
      Animated.timing(pulseAnim, { toValue: 0, duration: pulseDur, useNativeDriver: true }),
    ]));
    pulse.start();

    let rotate: Animated.CompositeAnimation | null = null;
    if (intensity > 0.4) {
      const rotateDur = Math.max(1500, 9000 - intensity * 7500);
      rotate = Animated.loop(
        Animated.timing(rotateAnim, { toValue: 1, duration: rotateDur, useNativeDriver: true })
      );
      rotate.start();
    }

    let flash: Animated.CompositeAnimation | null = null;
    if (intensity > 0.7) {
      const flashDelay = Math.max(250, 2200 - intensity * 2000);
      flash = Animated.loop(Animated.sequence([
        Animated.delay(flashDelay),
        Animated.timing(flashAnim, { toValue: 1, duration: 70, useNativeDriver: true }),
        Animated.timing(flashAnim, { toValue: 0, duration: 350, useNativeDriver: true }),
      ]));
      flash.start();
    }

    return () => {
      pulse.stop();
      rotate?.stop(); rotateAnim.setValue(0);
      flash?.stop(); flashAnim.setValue(0);
    };
  }, [intensity, zoneColor, reducedMotion]);

  if (intensity === 0) return null;

  const pulseOpacity = pulseAnim.interpolate({ inputRange: [0, 1], outputRange: [0, intensity * 0.18] });
  const spin = rotateAnim.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] });

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      <Animated.View style={[StyleSheet.absoluteFill, { backgroundColor: zoneColor, opacity: pulseOpacity }]} />

      {intensity > 0.4 && (
        <Animated.View style={[StyleSheet.absoluteFill, {
          justifyContent: 'center', alignItems: 'center',
          transform: [{ rotate: spin }],
          opacity: intensity * 0.24,
        }]}>
          <Svg width={width * 1.7} height={width * 1.7} viewBox="0 0 340 340">
            {[28, 56, 84, 112, 140, 162].map((r, i) => (
              <Circle key={i} cx="170" cy="170" r={r} fill="none"
                stroke={zoneColor} strokeWidth={1 + i * 0.25} opacity={0.9 - i * 0.12} />
            ))}
            <Polygon points="170,12 314,254 26,254" fill="none" stroke={zoneColor} strokeWidth="1.5" opacity="0.55" />
            <Polygon points="170,328 26,86 314,86" fill="none" stroke={zoneColor} strokeWidth="1.5" opacity="0.35" />
            <Circle cx="170" cy="170" r="6" fill={zoneColor} opacity="0.7" />
          </Svg>
        </Animated.View>
      )}

      {intensity > 0.6 && (
        <View style={[StyleSheet.absoluteFill, {
          borderWidth: Math.round(intensity * 7),
          borderColor: zoneColor,
          opacity: intensity * 0.38,
        }]} />
      )}

      {intensity > 0.7 && (
        <Animated.View style={[StyleSheet.absoluteFill, {
          backgroundColor: zoneColor,
          opacity: flashAnim.interpolate({ inputRange: [0, 1], outputRange: [0, intensity * 0.24] }),
        }]} />
      )}
    </View>
  );
}

function ZoneScene({ zoneId }: { zoneId: string }) {
  if (zoneId === 'cosmic-bus-stop') return <CosmicBusStop />;
  if (zoneId === 'neon-desert') return <NeonDesert />;
  if (zoneId === 'dream-mall') return <DreamMall />;
  if (zoneId === 'space-tv') return <SpaceTv />;
  if (zoneId === 'ritual-arcade') return <RitualArcade />;
  if (zoneId === 'solarpunk-garden') return <SolarpunkGarden />;
  if (zoneId === 'motel-corridor') return <MotelCorridor />;
  if (zoneId === 'memory-swamp') return <MemorySwamp />;
  if (zoneId === 'digital-temple') return <DigitalTemple />;
  if (zoneId === 'cosmic-diner') return <CosmicDiner />;
  return null;
}

export default function ZoneBackground() {
  const currentZone = useGameStore(s => s.currentZone);
  const zone = ZONES[currentZone];
  const fadeAnim = useRef(new Animated.Value(0)).current;

  const crtIntensity   = useSettingsStore(s => s.crtIntensity);
  const effectIntensity = useSettingsStore(s => s.effectIntensity);
  const reducedMotion  = useSettingsStore(s => s.reducedMotion);

  useEffect(() => {
    if (reducedMotion) {
      fadeAnim.setValue(1);
    } else {
      fadeAnim.setValue(0);
      Animated.timing(fadeAnim, { toValue: 1, duration: 700, useNativeDriver: true }).start();
    }
  }, [currentZone, reducedMotion]);

  if (!zone) return <View style={styles.fallback} />;

  const dotConfig = ZONE_DOTS[currentZone] || { color: '#FF00FF', count: 18 };
  const dotCount = Math.round(dotConfig.count * effectIntensity);
  const dots = Array.from({ length: dotCount }, (_, i) => ({
    key: i, color: dotConfig.color,
    size: 3 + Math.random() * 7,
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
      {dots.map(({ key, ...rest }) => (
        <FloatingDot key={key} {...rest} reducedMotion={reducedMotion} effectIntensity={effectIntensity} />
      ))}
      <View style={StyleSheet.absoluteFill} pointerEvents="none">
        <ZoneScene zoneId={currentZone} />
      </View>
      <PsychedelicOverlay
        intensity={effectIntensity}
        zoneColor={zone.accentColor}
        reducedMotion={reducedMotion}
      />
      <CRTOverlay intensity={crtIntensity} reducedMotion={reducedMotion} />
    </Animated.View>
  );
}
