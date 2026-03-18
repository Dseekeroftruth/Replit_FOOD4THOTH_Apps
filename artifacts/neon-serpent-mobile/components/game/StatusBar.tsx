import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useGameStore } from '../../game/gameState';
import { ZONES } from '../../game/zones';

export default function GameStatusBar() {
  const { currentZone, karma, chaosLevel, weirdness, inventory } = useGameStore();
  const zone = ZONES[currentZone];
  const frags = inventory.filter(id => id.startsWith('memory-fragment')).length;

  return (
    <View style={styles.bar}>
      <View style={styles.left}>
        <Text style={[styles.zoneName, { color: zone?.accentColor || '#FFFFFF' }]} numberOfLines={1}>
          {zone?.name || currentZone}
        </Text>
      </View>
      <View style={styles.right}>
        {frags > 0 && <Text style={styles.stat}>◈{frags}/5</Text>}
        <Text style={styles.stat}>♥{karma}</Text>
        <Text style={styles.stat}>⚡{chaosLevel}</Text>
        <Text style={styles.stat}>∞{weirdness}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 6, backgroundColor: 'rgba(0,0,0,0.8)', borderBottomWidth: 1, borderBottomColor: '#FFFFFF11' },
  left: { flex: 1, marginRight: 8 },
  zoneName: { fontFamily: 'SpaceMono_400Regular', fontSize: 9, letterSpacing: 0.5 },
  right: { flexDirection: 'row', gap: 10 },
  stat: { fontFamily: 'SpaceMono_400Regular', fontSize: 8, color: '#FFFFFF66' },
});
