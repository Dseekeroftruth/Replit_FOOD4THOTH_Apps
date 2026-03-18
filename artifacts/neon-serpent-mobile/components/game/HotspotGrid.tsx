import React, { useEffect, useRef } from 'react';
import { View, Text, Pressable, StyleSheet, Animated, Dimensions } from 'react-native';
import { useGameStore } from '../../game/gameState';
import { ZONES } from '../../game/zones';
import { CHARACTERS } from '../../game/characters';

const { width, height } = Dimensions.get('window');
const GAME_H = height * 0.65;

function FloatingIcon({ icon, label, color, onPress }: { icon: string; label: string; color: string; onPress: () => void }) {
  const float = useRef(new Animated.Value(0)).current;
  const glow = useRef(new Animated.Value(0.4)).current;

  useEffect(() => {
    const floatLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(float, { toValue: -5, duration: 1400 + Math.random() * 600, useNativeDriver: true }),
        Animated.timing(float, { toValue: 0, duration: 1400 + Math.random() * 600, useNativeDriver: true }),
      ])
    );
    const glowLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(glow, { toValue: 0.9, duration: 900, useNativeDriver: true }),
        Animated.timing(glow, { toValue: 0.3, duration: 900, useNativeDriver: true }),
      ])
    );
    floatLoop.start();
    glowLoop.start();
    return () => { floatLoop.stop(); glowLoop.stop(); };
  }, []);

  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.hotspot, pressed && styles.pressed]}>
      <Animated.View style={{ transform: [{ translateY: float }], alignItems: 'center', gap: 3 }}>
        <Animated.View style={[styles.glowRing, { borderColor: color, opacity: glow }]} />
        <Text style={styles.icon}>{icon}</Text>
        <View style={[styles.labelBox, { borderColor: color + '88' }]}>
          <Text style={[styles.label, { color }]}>{label}</Text>
        </View>
      </Animated.View>
    </Pressable>
  );
}

function NpcSprite({ npcId, color, onPress }: { npcId: string; color: string; onPress: () => void }) {
  const bounce = useRef(new Animated.Value(0)).current;
  const pulse = useRef(new Animated.Value(0.5)).current;
  const char = CHARACTERS[npcId];
  if (!char) return null;

  useEffect(() => {
    const bl = Animated.loop(Animated.sequence([
      Animated.timing(bounce, { toValue: -4, duration: 1500, useNativeDriver: true }),
      Animated.timing(bounce, { toValue: 0, duration: 1500, useNativeDriver: true }),
    ]));
    const pl = Animated.loop(Animated.sequence([
      Animated.timing(pulse, { toValue: 1, duration: 800, useNativeDriver: true }),
      Animated.timing(pulse, { toValue: 0.4, duration: 800, useNativeDriver: true }),
    ]));
    bl.start(); pl.start();
    return () => { bl.stop(); pl.stop(); };
  }, []);

  const NPC_ICONS: Record<string, string> = {
    'zephyr':'🐦','loco':'🐺','glitch':'📺','vyrex':'🏪','moxie':'📋',
    'crunch':'🎰','bloom':'🌺','zax':'🔮','oracle-9':'◉','madame-neon':'☕',
  };

  return (
    <Pressable onPress={onPress} style={styles.npcContainer}>
      <Animated.View style={{ alignItems: 'center', gap: 3, transform: [{ translateY: bounce }] }}>
        <Animated.Text style={[styles.talkPrompt, { color, opacity: pulse }]}>▼ TALK</Animated.Text>
        <View style={[styles.npcBox, { borderColor: color }]}>
          <Text style={styles.npcIcon}>{NPC_ICONS[npcId] || '◈'}</Text>
        </View>
        <View style={[styles.npcLabel, { borderColor: color + '44' }]}>
          <Text style={[styles.npcName, { color }]}>{char.name.split(' ')[0].toUpperCase()}</Text>
        </View>
      </Animated.View>
    </Pressable>
  );
}

export default function HotspotGrid() {
  const state = useGameStore();
  const zone = ZONES[state.currentZone];
  if (!zone) return null;

  const handleHotspot = (hotspot: typeof zone.hotspots[0]) => {
    hotspot.onInteract(state);
  };

  const handleNpc = (npcId: string) => {
    const char = CHARACTERS[npcId];
    if (!char) return;
    state.startDialogue(npcId, char.startNode(state));
  };

  const visibleHotspots = zone.hotspots.filter(h => !h.condition || h.condition(state));

  return (
    <View style={styles.container} pointerEvents="box-none">
      {/* Hotspots positioned with percentages */}
      {visibleHotspots.map(h => (
        <View
          key={h.id}
          pointerEvents="box-none"
          style={{
            position: 'absolute',
            left: `${h.x}%` as any,
            top: `${h.y}%` as any,
            width: `${h.w}%` as any,
            height: `${h.h}%` as any,
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <FloatingIcon
            icon={h.icon}
            label={h.label.split(' ').slice(0, 2).join(' ').toUpperCase()}
            color={h.color}
            onPress={() => handleHotspot(h)}
          />
        </View>
      ))}

      {/* NPCs at bottom */}
      <View style={styles.npcRow}>
        {zone.npcs.map(npcId => {
          const char = CHARACTERS[npcId];
          if (!char) return null;
          return (
            <NpcSprite
              key={npcId}
              npcId={npcId}
              color={char.color}
              onPress={() => handleNpc(npcId)}
            />
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { ...StyleSheet.absoluteFillObject },
  hotspot: { alignItems: 'center', padding: 6 },
  pressed: { transform: [{ scale: 0.93 }] },
  glowRing: {
    position: 'absolute', width: 48, height: 48, borderRadius: 24, borderWidth: 1,
    top: -4,
  },
  icon: { fontSize: 28, textAlign: 'center' },
  labelBox: { borderWidth: 1, paddingHorizontal: 6, paddingVertical: 2, backgroundColor: 'rgba(0,0,0,0.75)' },
  label: { fontFamily: 'SpaceMono_400Regular', fontSize: 7, letterSpacing: 0.5 },
  npcRow: { position: 'absolute', bottom: 0, left: 0, right: 0, flexDirection: 'row', justifyContent: 'space-evenly', alignItems: 'flex-end', paddingBottom: 8, paddingHorizontal: 16 },
  npcContainer: { alignItems: 'center' },
  talkPrompt: { fontFamily: 'SpaceMono_400Regular', fontSize: 7, letterSpacing: 1 },
  npcBox: { width: 52, height: 64, borderWidth: 2, backgroundColor: 'rgba(0,0,0,0.6)', alignItems: 'center', justifyContent: 'center' },
  npcIcon: { fontSize: 28 },
  npcLabel: { borderWidth: 1, paddingHorizontal: 4, paddingVertical: 1, backgroundColor: 'rgba(0,0,0,0.6)' },
  npcName: { fontFamily: 'SpaceMono_400Regular', fontSize: 7, letterSpacing: 0.5 },
});
