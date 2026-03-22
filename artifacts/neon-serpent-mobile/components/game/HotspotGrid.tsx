import React, { useEffect, useRef } from 'react';
import { View, Text, Pressable, StyleSheet, Animated, Dimensions } from 'react-native';
import { useGameStore } from '../../game/gameState';
import { ZONES } from '../../game/zones';
import { CHARACTERS } from '../../game/characters';
import { CharacterSprite, HotspotIcon } from '../sprites/MobileSprites';

const { width, height } = Dimensions.get('window');

function FloatingHotspot({ type, label, color, onPress }: {
  type: string; label: string; color: string; onPress: () => void;
}) {
  const float = useRef(new Animated.Value(0)).current;
  const glow = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    const floatLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(float, { toValue: -6, duration: 1600 + Math.random() * 500, useNativeDriver: true }),
        Animated.timing(float, { toValue: 0, duration: 1600 + Math.random() * 500, useNativeDriver: true }),
      ])
    );
    const glowLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(glow, { toValue: 1, duration: 900, useNativeDriver: true }),
        Animated.timing(glow, { toValue: 0.2, duration: 900, useNativeDriver: true }),
      ])
    );
    floatLoop.start();
    glowLoop.start();
    return () => { floatLoop.stop(); glowLoop.stop(); };
  }, []);

  return (
    <Animated.View style={{ transform: [{ translateY: float }], alignItems: 'center', gap: 4, flexShrink: 0 }}>
      <Pressable
        onPress={onPress}
        hitSlop={{ top: 16, bottom: 28, left: 16, right: 16 }}
        style={({ pressed }) => [styles.hotspot, pressed && styles.pressed]}
      >
        <Animated.View style={[styles.glowRing, { borderColor: color, shadowColor: color, opacity: glow }]} />
        <View style={[styles.iconBg, { borderColor: color + '55' }]}>
          <HotspotIcon type={type} size={30} color={color} />
        </View>
      </Pressable>
      <View style={[styles.labelBox, { borderColor: color + '88', backgroundColor: 'rgba(0,0,0,0.8)' }]}>
        <Text style={[styles.label, { color }]}>{label.split(' ').slice(0, 3).join(' ').toUpperCase()}</Text>
      </View>
    </Animated.View>
  );
}

function NpcSprite({ npcId, color, onPress }: { npcId: string; color: string; onPress: () => void }) {
  const bounce = useRef(new Animated.Value(0)).current;
  const pulse = useRef(new Animated.Value(0.4)).current;
  const glow = useRef(new Animated.Value(0.3)).current;
  const char = CHARACTERS[npcId];
  if (!char) return null;

  useEffect(() => {
    const bl = Animated.loop(Animated.sequence([
      Animated.timing(bounce, { toValue: -5, duration: 1600, useNativeDriver: true }),
      Animated.timing(bounce, { toValue: 0, duration: 1600, useNativeDriver: true }),
    ]));
    const pl = Animated.loop(Animated.sequence([
      Animated.timing(pulse, { toValue: 1, duration: 900, useNativeDriver: true }),
      Animated.timing(pulse, { toValue: 0.3, duration: 900, useNativeDriver: true }),
    ]));
    const gl = Animated.loop(Animated.sequence([
      Animated.timing(glow, { toValue: 0.9, duration: 1200, useNativeDriver: true }),
      Animated.timing(glow, { toValue: 0.2, duration: 1200, useNativeDriver: true }),
    ]));
    bl.start(); pl.start(); gl.start();
    return () => { bl.stop(); pl.stop(); gl.stop(); };
  }, []);

  return (
    <Animated.View style={{ alignItems: 'center', gap: 3, transform: [{ translateY: bounce }] }}>
      <Pressable
        onPress={onPress}
        hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
        style={styles.npcContainer}
      >
        <Animated.Text style={[styles.talkPrompt, { color, opacity: pulse }]}>▼ TALK</Animated.Text>
        <Animated.View style={[styles.npcBox, { borderColor: color, shadowColor: color, shadowOpacity: 0.6, shadowRadius: 8, shadowOffset: { width: 0, height: 0 }, opacity: glow.interpolate({ inputRange: [0.2, 0.9], outputRange: [0.85, 1] }) }]}>
          <View style={[styles.npcGlowBg, { backgroundColor: color + '11' }]} />
          <CharacterSprite characterId={npcId} size={52} />
        </Animated.View>
        <View style={[styles.npcLabel, { borderColor: color + '55', backgroundColor: 'rgba(0,0,0,0.85)' }]}>
          <Text style={[styles.npcName, { color }]}>{char.name.split(' ')[0].toUpperCase()}</Text>
        </View>
      </Pressable>
    </Animated.View>
  );
}

export default function HotspotGrid() {
  const state = useGameStore();
  const zone = ZONES[state.currentZone];
  if (!zone) return null;

  const dialogueOpen = !!state.activeDialogue;
  const narratorOpen = !!state.narratorMessage;
  const uiOpen = dialogueOpen || narratorOpen;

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
          <FloatingHotspot
            type={h.id}
            label={h.label}
            color={h.color}
            onPress={() => handleHotspot(h)}
          />
        </View>
      ))}

      {!uiOpen && (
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
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { ...StyleSheet.absoluteFillObject },
  hotspot: { alignItems: 'center', padding: 4 },
  pressed: { transform: [{ scale: 0.9 }] },
  glowRing: {
    position: 'absolute', width: 52, height: 52, borderRadius: 26, borderWidth: 1.5,
    top: -4, shadowRadius: 10, shadowOffset: { width: 0, height: 0 },
  },
  iconBg: {
    width: 46, height: 46, borderWidth: 1, borderRadius: 4,
    backgroundColor: 'rgba(0,0,0,0.65)', alignItems: 'center', justifyContent: 'center',
  },
  labelBox: {
    borderWidth: 1, paddingHorizontal: 7, paddingVertical: 2,
    minWidth: 95, maxWidth: 140, alignSelf: 'center',
  },
  label: {
    fontFamily: 'SpaceMono_400Regular', fontSize: 10, letterSpacing: 0.5,
    textAlign: 'center',
  },
  npcRow: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    flexDirection: 'row', justifyContent: 'space-evenly',
    alignItems: 'flex-end', paddingBottom: 6, paddingHorizontal: 10,
    zIndex: 20,
  },
  npcContainer: { alignItems: 'center', zIndex: 20 },
  talkPrompt: { fontFamily: 'SpaceMono_400Regular', fontSize: 10, letterSpacing: 1 },
  npcBox: {
    width: 58, height: 68, borderWidth: 2, borderRadius: 4,
    backgroundColor: 'rgba(0,0,0,0.96)', alignItems: 'center', justifyContent: 'center',
    overflow: 'hidden', zIndex: 20,
  },
  npcGlowBg: { ...StyleSheet.absoluteFillObject },
  npcLabel: { borderWidth: 1, paddingHorizontal: 5, paddingVertical: 2, backgroundColor: 'rgba(0,0,0,0.92)' },
  npcName: { fontFamily: 'SpaceMono_400Regular', fontSize: 10, letterSpacing: 0.5 },
});
