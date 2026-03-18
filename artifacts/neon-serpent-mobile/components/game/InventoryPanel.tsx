import React, { useState } from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet, Modal } from 'react-native';
import { useGameStore } from '../../game/gameState';
import { INVENTORY_ITEMS } from '../../game/inventory';

export default function InventoryPanel() {
  const { inventory } = useGameStore();
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);

  const frags = inventory.filter(id => id.startsWith('memory-fragment')).length;

  return (
    <>
      <Pressable style={({ pressed }) => [styles.btn, pressed && styles.pressed]} onPress={() => setOpen(true)}>
        <Text style={styles.btnText}>BAG ({inventory.length})</Text>
        {frags > 0 && <View style={styles.fragBadge}><Text style={styles.fragBadgeText}>{frags}/5</Text></View>}
      </Pressable>

      <Modal visible={open} transparent animationType="slide" onRequestClose={() => setOpen(false)}>
        <Pressable style={styles.overlay} onPress={() => { setOpen(false); setSelected(null); }}>
          <View style={styles.panel} onStartShouldSetResponder={() => true}>
            <View style={styles.header}>
              <Text style={styles.title}>◈ INVENTORY</Text>
              <Text style={styles.count}>{inventory.length} items</Text>
              <Pressable onPress={() => setOpen(false)}><Text style={styles.closeX}>✕</Text></Pressable>
            </View>

            {frags > 0 && (
              <View style={styles.fragBar}>
                <Text style={styles.fragLabel}>MEMORY FRAGMENTS</Text>
                <View style={styles.fragPips}>
                  {[1,2,3,4,5].map(n => (
                    <View key={n} style={[styles.pip, n <= frags && styles.pipFilled]} />
                  ))}
                </View>
              </View>
            )}

            <ScrollView contentContainerStyle={styles.list}>
              {inventory.length === 0 && (
                <Text style={styles.empty}>Your bag is empty. The bus stop trash might help.</Text>
              )}
              {inventory.map(id => {
                const item = INVENTORY_ITEMS[id];
                if (!item) return null;
                const isSelected = selected === id;
                return (
                  <Pressable
                    key={id}
                    style={[styles.item, isSelected && styles.itemSelected, { borderColor: (item.color || '#FFFFFF') + '66' }]}
                    onPress={() => setSelected(isSelected ? null : id)}
                  >
                    <Text style={styles.itemIcon}>{item.icon || '◈'}</Text>
                    <View style={{ flex: 1 }}>
                      <Text style={[styles.itemName, { color: item.color || '#FFFFFF' }]}>{item.name}</Text>
                      {isSelected && <Text style={styles.itemDesc}>{item.description}</Text>}
                    </View>
                    <Text style={[styles.chevron, { color: item.color || '#FFFFFF' }]}>{isSelected ? '▲' : '▼'}</Text>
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
  btn: { borderWidth: 1, borderColor: '#FFFF0044', paddingHorizontal: 14, paddingVertical: 8, backgroundColor: 'rgba(255,255,0,0.05)', flexDirection: 'row', gap: 6, alignItems: 'center' },
  btnText: { fontFamily: 'SpaceMono_400Regular', fontSize: 10, color: '#FFFF0088', letterSpacing: 1 },
  pressed: { opacity: 0.7 },
  fragBadge: { backgroundColor: '#FF6600', borderRadius: 8, paddingHorizontal: 4, paddingVertical: 1 },
  fragBadgeText: { fontFamily: 'SpaceMono_400Regular', fontSize: 7, color: '#000000' },
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.7)', justifyContent: 'flex-end' },
  panel: { backgroundColor: '#05000a', borderTopWidth: 2, borderTopColor: '#FFFF0044', maxHeight: '75%' },
  header: { flexDirection: 'row', alignItems: 'center', padding: 14, borderBottomWidth: 1, borderBottomColor: '#FFFFFF11', gap: 8 },
  title: { fontFamily: 'SpaceMono_400Regular', fontSize: 11, color: '#FFFF00', letterSpacing: 1 },
  count: { fontFamily: 'SpaceMono_400Regular', fontSize: 8, color: '#FFFFFF44', flex: 1 },
  closeX: { fontFamily: 'SpaceMono_400Regular', fontSize: 13, color: '#FFFF00' },
  fragBar: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: '#FFFFFF11', gap: 10 },
  fragLabel: { fontFamily: 'SpaceMono_400Regular', fontSize: 8, color: '#FF6600', letterSpacing: 0.5 },
  fragPips: { flexDirection: 'row', gap: 4 },
  pip: { width: 12, height: 12, borderRadius: 2, borderWidth: 1, borderColor: '#FF6600', backgroundColor: 'transparent' },
  pipFilled: { backgroundColor: '#FF6600' },
  list: { padding: 10, gap: 6 },
  empty: { fontFamily: 'SpaceMono_400Regular', fontSize: 9, color: '#FFFFFF33', textAlign: 'center', padding: 20, lineHeight: 16 },
  item: { flexDirection: 'row', alignItems: 'flex-start', borderWidth: 1, padding: 10, gap: 8, backgroundColor: 'rgba(255,255,255,0.03)' },
  itemSelected: { backgroundColor: 'rgba(255,255,255,0.07)' },
  itemIcon: { fontSize: 20, marginTop: 2 },
  itemName: { fontFamily: 'SpaceMono_400Regular', fontSize: 10, letterSpacing: 0.5 },
  itemDesc: { fontFamily: 'SpaceMono_400Regular', fontSize: 8, color: '#FFFFFF66', marginTop: 4, lineHeight: 14 },
  chevron: { fontFamily: 'SpaceMono_400Regular', fontSize: 10, marginTop: 2 },
});
