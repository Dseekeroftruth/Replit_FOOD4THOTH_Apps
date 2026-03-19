import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useGameStore } from '../../game/gameState';
import { useSettingsStore } from '../../game/settingsStore';
import { ZONES } from '../../game/zones';

export default function GameStatusBar() {
  const { currentZone, karma, chaosLevel, weirdness, inventory } = useGameStore();
  const { toggleSettings } = useSettingsStore();
  const zone = ZONES[currentZone];
  const frags = inventory.filter(id => id.startsWith('memory-fragment')).length;
  const accentColor = zone?.accentColor || '#FFFFFF';

  return (
    <View style={[styles.bar, { borderBottomColor: accentColor + '22' }]}>
      <View style={[styles.zoneTag, { borderColor: accentColor + '44', backgroundColor: accentColor + '08' }]}>
        <Text style={[styles.zoneName, { color: accentColor }]} numberOfLines={1}>
          {zone?.name || currentZone}
        </Text>
      </View>
      <View style={styles.right}>
        {frags > 0 && (
          <View style={[styles.statPill, { borderColor: '#FF660044' }]}>
            <Text style={[styles.stat, { color: '#FF6600AA' }]}>◈{frags}/5</Text>
          </View>
        )}
        <View style={[styles.statPill, { borderColor: '#39FF1433' }]}>
          <Text style={[styles.stat, { color: '#39FF1488' }]}>♥{karma}</Text>
        </View>
        <View style={[styles.statPill, { borderColor: '#FF000033' }]}>
          <Text style={[styles.stat, { color: '#FF000088' }]}>⚡{chaosLevel}</Text>
        </View>
        <View style={[styles.statPill, { borderColor: '#FF00FF33' }]}>
          <Text style={[styles.stat, { color: '#FF00FF77' }]}>∞{weirdness}</Text>
        </View>
        <Pressable onPress={toggleSettings} style={styles.settingsBtn}>
          <Text style={styles.settingsIcon}>⚙</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 10, paddingVertical: 7,
    backgroundColor: 'rgba(0,0,0,0.9)', borderBottomWidth: 1,
  },
  zoneTag: {
    borderWidth: 1, paddingHorizontal: 8, paddingVertical: 3,
    flex: 1, marginRight: 8,
  },
  zoneName: { fontFamily: 'SpaceMono_400Regular', fontSize: 12, letterSpacing: 0.5 },
  right: { flexDirection: 'row', gap: 5 },
  statPill: { borderWidth: 1, paddingHorizontal: 5, paddingVertical: 2 },
  stat: { fontFamily: 'SpaceMono_400Regular', fontSize: 11, letterSpacing: 0.3 },
  settingsBtn: {
    borderWidth: 1, borderColor: '#ffffff22', paddingHorizontal: 6, paddingVertical: 2,
    justifyContent: 'center', alignItems: 'center',
  },
  settingsIcon: { fontSize: 13, color: '#ffffff55' },
});
