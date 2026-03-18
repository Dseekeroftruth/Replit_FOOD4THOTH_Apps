import React, { useState } from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet, Modal, Animated } from 'react-native';
import { useGameStore } from '../../game/gameState';
import { ZONES } from '../../game/zones';

const ZONE_COLORS: Record<string, string> = {
  'cosmic-bus-stop': '#00FFFF', 'neon-desert': '#FF00FF', 'dream-mall': '#FF00FF',
  'space-tv': '#39FF14', 'ritual-arcade': '#39FF14', 'solarpunk-garden': '#39FF14',
  'motel-corridor': '#FF6600', 'memory-swamp': '#0080FF',
  'digital-temple': '#FFFF00', 'cosmic-diner': '#FF6600',
};

export default function NavigationPanel() {
  const { currentZone, visitedZones, gotoZone, activeDialogue, narratorMessage } = useGameStore();
  const [open, setOpen] = useState(false);
  const zone = ZONES[currentZone];
  if (!zone) return null;

  const canNav = !activeDialogue && !narratorMessage;

  const handleNav = (zoneId: string) => {
    setOpen(false);
    gotoZone(zoneId);
  };

  return (
    <>
      <Pressable
        style={({ pressed }) => [styles.navBtn, pressed && styles.pressed, !canNav && styles.disabled]}
        onPress={() => canNav && setOpen(true)}
      >
        <Text style={styles.navBtnText}>TRAVEL →</Text>
      </Pressable>

      <Modal visible={open} transparent animationType="slide" onRequestClose={() => setOpen(false)}>
        <Pressable style={styles.overlay} onPress={() => setOpen(false)}>
          <View style={styles.panel}>
            <View style={styles.panelHeader}>
              <Text style={styles.panelTitle}>◈ TRAVEL</Text>
              <Text style={styles.panelSub}>current: {zone.name}</Text>
              <Pressable onPress={() => setOpen(false)}><Text style={styles.closeX}>✕</Text></Pressable>
            </View>
            <ScrollView contentContainerStyle={styles.list}>
              {zone.exits.map(zoneId => {
                const dest = ZONES[zoneId];
                if (!dest) return null;
                const visited = visitedZones.includes(zoneId);
                const color = ZONE_COLORS[zoneId] || '#FFFFFF';
                return (
                  <Pressable
                    key={zoneId}
                    style={({ pressed }) => [styles.zoneItem, { borderColor: color + '66' }, pressed && styles.zonePressed]}
                    onPress={() => handleNav(zoneId)}
                  >
                    <View style={[styles.dot, { backgroundColor: visited ? color : '#FFFFFF22' }]} />
                    <View style={{ flex: 1 }}>
                      <Text style={[styles.zoneName, { color }]}>{dest.name}</Text>
                      <Text style={styles.zoneDesc} numberOfLines={2}>{dest.description}</Text>
                    </View>
                    <Text style={[styles.arrow, { color }]}>→</Text>
                  </Pressable>
                );
              })}
            </ScrollView>
          </View>
        </Pressable>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  navBtn: { borderWidth: 1, borderColor: '#FFFFFF33', paddingHorizontal: 14, paddingVertical: 8, backgroundColor: 'rgba(255,255,255,0.05)' },
  navBtnText: { fontFamily: 'SpaceMono_400Regular', fontSize: 10, color: '#FFFFFF88', letterSpacing: 1 },
  pressed: { opacity: 0.7 },
  disabled: { opacity: 0.3 },
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.7)', justifyContent: 'flex-end' },
  panel: { backgroundColor: '#05000a', borderTopWidth: 2, borderTopColor: '#FF00FF44', maxHeight: '70%' },
  panelHeader: { flexDirection: 'row', alignItems: 'center', padding: 14, borderBottomWidth: 1, borderBottomColor: '#FFFFFF11', gap: 8 },
  panelTitle: { fontFamily: 'SpaceMono_400Regular', fontSize: 11, color: '#FF00FF', letterSpacing: 1 },
  panelSub: { fontFamily: 'SpaceMono_400Regular', fontSize: 8, color: '#FFFFFF44', flex: 1 },
  closeX: { fontFamily: 'SpaceMono_400Regular', fontSize: 13, color: '#FF00FF' },
  list: { padding: 10, gap: 8 },
  zoneItem: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, padding: 12, gap: 10, backgroundColor: 'rgba(255,255,255,0.03)' },
  zonePressed: { backgroundColor: 'rgba(255,255,255,0.08)' },
  dot: { width: 8, height: 8, borderRadius: 4 },
  zoneName: { fontFamily: 'SpaceMono_400Regular', fontSize: 10, letterSpacing: 0.5, marginBottom: 2 },
  zoneDesc: { fontFamily: 'SpaceMono_400Regular', fontSize: 8, color: '#FFFFFF55', lineHeight: 13 },
  arrow: { fontFamily: 'SpaceMono_400Regular', fontSize: 16 },
});
