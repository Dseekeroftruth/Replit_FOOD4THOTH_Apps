import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { useGameStore } from '../game/gameState';
import { useSettingsStore } from '../game/settingsStore';
import ZoneBackground from '../components/game/ZoneBackground';
import HotspotGrid from '../components/game/HotspotGrid';
import DialogueBox from '../components/game/DialogueBox';
import NarratorBox from '../components/game/NarratorBox';
import NavigationPanel from '../components/game/NavigationPanel';
import InventoryPanel from '../components/game/InventoryPanel';
import GameStatusBar from '../components/game/StatusBar';
import MinigameModal from '../components/game/MinigameModal';
import SettingsPanel from '../components/game/SettingsPanel';
import { ZONES } from '../game/zones';
import { startDrone, stopDrone, playZoneTransition, playItemPickup } from '../game/SoundEngine';

export default function GameScreen() {
  const insets = useSafeAreaInsets();
  const { phase, endingId, setPhase, currentZone, inventory, narratorMessage, hideNarrator } = useGameStore();
  const soundEnabled = useSettingsStore(s => s.soundEnabled);
  const isFirstZone = useRef(true);
  const prevInventoryLen = useRef(inventory.length);

  useEffect(() => {
    if (phase === 'title') setPhase('exploration');
  }, []);

  useEffect(() => {
    if (phase === 'ending') router.replace('/ending');
  }, [phase, endingId]);

  useEffect(() => {
    if (isFirstZone.current) {
      isFirstZone.current = false;
      startDrone(currentZone);
      return;
    }
    playZoneTransition();
    setTimeout(() => startDrone(currentZone), 400);
    return () => stopDrone();
  }, [currentZone]);

  useEffect(() => {
    if (!soundEnabled) {
      stopDrone();
    } else {
      startDrone(currentZone);
    }
  }, [soundEnabled]);

  useEffect(() => {
    if (inventory.length > prevInventoryLen.current) {
      playItemPickup();
    }
    prevInventoryLen.current = inventory.length;
  }, [inventory.length]);

  useEffect(() => {
    return () => stopDrone();
  }, []);

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <GameStatusBar />

      <View style={styles.viewport}>
        <ZoneBackground />
        <HotspotGrid />
        {!!narratorMessage && (
          <Pressable
            style={styles.narratorOverlay}
            onPress={hideNarrator}
          />
        )}
        <DialogueBox />
        <NarratorBox />
      </View>

      <View style={[styles.toolbar, { paddingBottom: insets.bottom + 4 }]}>
        <ZoneDescription />
        <View style={styles.actions}>
          <NavigationPanel />
          <InventoryPanel />
        </View>
      </View>

      <MinigameModal />
      <SettingsPanel />
    </View>
  );
}

function ZoneDescription() {
  const { currentZone } = useGameStore();
  const zone = ZONES[currentZone];
  if (!zone) return null;
  return (
    <Text style={styles.zoneDesc} numberOfLines={2}>{zone.description}</Text>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000000' },
  viewport: { flex: 1, position: 'relative', overflow: 'hidden' },
  toolbar: {
    backgroundColor: 'rgba(0,0,0,0.92)',
    borderTopWidth: 1, borderTopColor: '#FF00FF22',
    paddingHorizontal: 12, paddingTop: 8, gap: 8,
  },
  zoneDesc: { fontFamily: 'SpaceMono_400Regular', fontSize: 12, color: '#FFFFFF55', lineHeight: 19, paddingBottom: 4 },
  actions: { flexDirection: 'row', gap: 8, paddingBottom: 4 },
  narratorOverlay: { ...StyleSheet.absoluteFillObject, zIndex: 50 },
});
