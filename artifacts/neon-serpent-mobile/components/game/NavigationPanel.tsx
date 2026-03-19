import React, { useState } from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet, Modal } from 'react-native';
import { useGameStore } from '../../game/gameState';
import { ZONES } from '../../game/zones';

const ZONE_COLORS: Record<string, string> = {
  'cosmic-bus-stop': '#00FFFF',  'neon-desert': '#FF00FF',
  'dream-mall': '#FF00FF',       'space-tv': '#39FF14',
  'ritual-arcade': '#39FF14',    'solarpunk-garden': '#39FF14',
  'motel-corridor': '#FF6600',   'memory-swamp': '#0080FF',
  'digital-temple': '#FFFF00',   'cosmic-diner': '#FF6600',
};

const ZONE_GLYPHS: Record<string, string> = {
  'cosmic-bus-stop': '◉',   'neon-desert': '✦',
  'dream-mall': '◈',        'space-tv': '▶',
  'ritual-arcade': '●',     'solarpunk-garden': '❋',
  'motel-corridor': '▪',    'memory-swamp': '◌',
  'digital-temple': '⬡',    'cosmic-diner': '◆',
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
          <View style={styles.panel} onStartShouldSetResponder={() => true}>
            <View style={styles.accentBar} />
            <View style={styles.panelHeader}>
              <Text style={styles.panelTitle}>◈ TRAVEL</Text>
              <View style={styles.currentTag}>
                <Text style={styles.currentText} numberOfLines={1}>{zone.name}</Text>
              </View>
              <Pressable onPress={() => setOpen(false)}>
                <Text style={styles.closeX}>✕</Text>
              </Pressable>
            </View>
            <ScrollView contentContainerStyle={styles.list}>
              {zone.exits.map(zoneId => {
                const dest = ZONES[zoneId];
                if (!dest) return null;
                const visited = visitedZones.includes(zoneId);
                const color = ZONE_COLORS[zoneId] || '#FFFFFF';
                const glyph = ZONE_GLYPHS[zoneId] || '◈';
                return (
                  <Pressable
                    key={zoneId}
                    style={({ pressed }) => [
                      styles.zoneItem,
                      { borderColor: color + '55' },
                      pressed && { backgroundColor: color + '11', borderColor: color + 'AA' },
                    ]}
                    onPress={() => handleNav(zoneId)}
                  >
                    <View style={[styles.glyphBox, { borderColor: visited ? color : color + '44', backgroundColor: visited ? color + '18' : 'transparent' }]}>
                      <Text style={[styles.glyph, { color: visited ? color : color + '55' }]}>{glyph}</Text>
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={[styles.zoneName, { color }]}>{dest.name}</Text>
                      <Text style={styles.zoneDesc} numberOfLines={2}>{dest.description}</Text>
                      {visited && <Text style={[styles.visitedTag, { color: color + '66' }]}>visited</Text>}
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
  navBtn: {
    borderWidth: 1, borderColor: '#FFFFFF33',
    paddingHorizontal: 14, paddingVertical: 8,
    backgroundColor: 'rgba(255,255,255,0.04)',
    flex: 1,
  },
  navBtnText: { fontFamily: 'SpaceMono_400Regular', fontSize: 13, color: '#FFFFFF77', letterSpacing: 1, textAlign: 'center' },
  pressed: { opacity: 0.65 },
  disabled: { opacity: 0.25 },
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.78)', justifyContent: 'flex-end' },
  panel: { backgroundColor: '#03000a', maxHeight: '72%', overflow: 'hidden' },
  accentBar: { height: 2, backgroundColor: '#FF00FF', width: '100%' },
  panelHeader: {
    flexDirection: 'row', alignItems: 'center',
    padding: 14, borderBottomWidth: 1, borderBottomColor: '#FFFFFF11', gap: 8,
  },
  panelTitle: { fontFamily: 'SpaceMono_400Regular', fontSize: 16, color: '#FF00FF', letterSpacing: 1.5 },
  currentTag: {
    flex: 1, borderWidth: 1, borderColor: '#FFFFFF22',
    paddingHorizontal: 6, paddingVertical: 2, backgroundColor: '#FFFFFF08',
  },
  currentText: { fontFamily: 'SpaceMono_400Regular', fontSize: 11, color: '#FFFFFF44' },
  closeX: { fontFamily: 'SpaceMono_400Regular', fontSize: 19, color: '#FF00FF88' },
  list: { padding: 10, gap: 8 },
  zoneItem: {
    flexDirection: 'row', alignItems: 'center',
    borderWidth: 1, padding: 12, gap: 10,
    backgroundColor: 'rgba(255,255,255,0.02)',
  },
  glyphBox: {
    width: 36, height: 36, borderWidth: 1, borderRadius: 2,
    alignItems: 'center', justifyContent: 'center',
  },
  glyph: { fontFamily: 'SpaceMono_400Regular', fontSize: 19 },
  zoneName: { fontFamily: 'SpaceMono_400Regular', fontSize: 13, letterSpacing: 0.5, marginBottom: 3 },
  zoneDesc: { fontFamily: 'SpaceMono_400Regular', fontSize: 11, color: '#FFFFFF44', lineHeight: 18 },
  visitedTag: { fontFamily: 'SpaceMono_400Regular', fontSize: 10, marginTop: 3, letterSpacing: 0.5 },
  arrow: { fontFamily: 'SpaceMono_400Regular', fontSize: 22 },
});
