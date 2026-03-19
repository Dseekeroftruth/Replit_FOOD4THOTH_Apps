import React, { useState } from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet, Modal } from 'react-native';
import { useGameStore } from '../../game/gameState';
import { INVENTORY_ITEMS } from '../../game/inventory';
import { ItemSprite } from '../sprites/MobileSprites';

export default function InventoryPanel() {
  const { inventory } = useGameStore();
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);

  const frags = inventory.filter(id => id.startsWith('memory-fragment')).length;

  return (
    <>
      <Pressable style={({ pressed }) => [styles.btn, pressed && styles.pressed]} onPress={() => setOpen(true)}>
        <Text style={styles.btnIcon}>◈</Text>
        <Text style={styles.btnText}>BAG ({inventory.length})</Text>
        {frags > 0 && (
          <View style={styles.fragBadge}>
            <Text style={styles.fragBadgeText}>{frags}/5</Text>
          </View>
        )}
      </Pressable>

      <Modal visible={open} transparent animationType="slide" onRequestClose={() => setOpen(false)}>
        <Pressable style={styles.overlay} onPress={() => { setOpen(false); setSelected(null); }}>
          <View style={styles.panel} onStartShouldSetResponder={() => true}>

            <View style={styles.panelAccent} />
            <View style={styles.header}>
              <Text style={styles.title}>◈ INVENTORY</Text>
              <Text style={styles.count}>{inventory.length} artifacts collected</Text>
              <Pressable onPress={() => setOpen(false)}>
                <Text style={styles.closeX}>✕</Text>
              </Pressable>
            </View>

            {frags > 0 && (
              <View style={styles.fragBar}>
                <Text style={styles.fragLabel}>MEMORY FRAGMENTS</Text>
                <View style={styles.fragPips}>
                  {[1, 2, 3, 4, 5].map(n => (
                    <View key={n} style={[styles.pip, n <= frags && styles.pipFilled]}>
                      {n <= frags && <View style={styles.pipInner} />}
                    </View>
                  ))}
                </View>
                <Text style={styles.fragCount}>{frags}/5</Text>
              </View>
            )}

            <ScrollView contentContainerStyle={styles.list}>
              {inventory.length === 0 && (
                <View style={styles.emptyContainer}>
                  <Text style={styles.empty}>Your bag contains only existential uncertainty.</Text>
                  <Text style={styles.emptySub}>The bus stop trash might have something useful. It usually does.</Text>
                </View>
              )}
              {inventory.map(id => {
                const item = INVENTORY_ITEMS[id];
                if (!item) return null;
                const isSelected = selected === id;
                const itemColor = item.color || '#FFFFFF';
                return (
                  <Pressable
                    key={id}
                    style={[
                      styles.item,
                      isSelected && styles.itemSelected,
                      { borderColor: itemColor + '55' },
                      isSelected && { borderColor: itemColor + 'AA', backgroundColor: itemColor + '0D' },
                    ]}
                    onPress={() => setSelected(isSelected ? null : id)}
                  >
                    <View style={[styles.itemIconBox, { borderColor: itemColor + '44', backgroundColor: itemColor + '08' }]}>
                      <ItemSprite itemId={id} size={38} />
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={[styles.itemName, { color: itemColor }]}>{item.name}</Text>
                      <Text style={styles.itemCategory} numberOfLines={1}>{item.description.slice(0, 50)}...</Text>
                      {isSelected && (
                        <View style={[styles.descBox, { borderTopColor: itemColor + '33' }]}>
                          <Text style={styles.itemDesc}>{item.description}</Text>
                        </View>
                      )}
                    </View>
                    <Text style={[styles.chevron, { color: itemColor }]}>{isSelected ? '▲' : '▼'}</Text>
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
  btn: {
    borderWidth: 1, borderColor: '#FFFF0044',
    paddingHorizontal: 12, paddingVertical: 8,
    backgroundColor: 'rgba(255,255,0,0.05)',
    flexDirection: 'row', gap: 6, alignItems: 'center',
  },
  btnIcon: { fontFamily: 'SpaceMono_400Regular', fontSize: 13, color: '#FFFF00AA' },
  btnText: { fontFamily: 'SpaceMono_400Regular', fontSize: 13, color: '#FFFF0088', letterSpacing: 1 },
  pressed: { opacity: 0.65 },
  fragBadge: { backgroundColor: '#FF6600', borderRadius: 8, paddingHorizontal: 5, paddingVertical: 1 },
  fragBadgeText: { fontFamily: 'SpaceMono_400Regular', fontSize: 10, color: '#000000', letterSpacing: 0.5 },
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.75)', justifyContent: 'flex-end' },
  panel: { backgroundColor: '#04000a', borderTopWidth: 0, maxHeight: '80%', overflow: 'hidden' },
  panelAccent: { height: 2, backgroundColor: '#FFFF00', width: '100%' },
  header: {
    flexDirection: 'row', alignItems: 'center',
    padding: 14, borderBottomWidth: 1,
    borderBottomColor: '#FFFFFF11', gap: 8,
  },
  title: { fontFamily: 'SpaceMono_400Regular', fontSize: 16, color: '#FFFF00', letterSpacing: 1.5 },
  count: { fontFamily: 'SpaceMono_400Regular', fontSize: 11, color: '#FFFFFF33', flex: 1 },
  closeX: { fontFamily: 'SpaceMono_400Regular', fontSize: 19, color: '#FFFF00' },
  fragBar: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 14, paddingVertical: 10,
    borderBottomWidth: 1, borderBottomColor: '#FFFFFF11', gap: 10,
  },
  fragLabel: { fontFamily: 'SpaceMono_400Regular', fontSize: 11, color: '#FF6600', letterSpacing: 0.5 },
  fragPips: { flexDirection: 'row', gap: 5, flex: 1 },
  pip: {
    width: 14, height: 14, borderRadius: 3, borderWidth: 1,
    borderColor: '#FF6600', backgroundColor: 'transparent',
    alignItems: 'center', justifyContent: 'center',
  },
  pipFilled: { backgroundColor: '#FF6600' },
  pipInner: { width: 6, height: 6, borderRadius: 1, backgroundColor: '#FFFF00', opacity: 0.7 },
  fragCount: { fontFamily: 'SpaceMono_400Regular', fontSize: 12, color: '#FF6600', letterSpacing: 0.5 },
  list: { padding: 10, gap: 8 },
  emptyContainer: { padding: 20, gap: 8, alignItems: 'center' },
  empty: { fontFamily: 'SpaceMono_400Regular', fontSize: 13, color: '#FFFFFF55', textAlign: 'center', lineHeight: 22 },
  emptySub: { fontFamily: 'SpaceMono_400Regular', fontSize: 11, color: '#FFFFFF33', textAlign: 'center', lineHeight: 19 },
  item: {
    flexDirection: 'row', alignItems: 'flex-start',
    borderWidth: 1, padding: 10, gap: 10,
    backgroundColor: 'rgba(255,255,255,0.02)',
  },
  itemSelected: {},
  itemIconBox: {
    width: 46, height: 46, borderWidth: 1, borderRadius: 3,
    alignItems: 'center', justifyContent: 'center', overflow: 'hidden',
  },
  itemName: { fontFamily: 'SpaceMono_400Regular', fontSize: 13, letterSpacing: 0.5, marginBottom: 3 },
  itemCategory: { fontFamily: 'SpaceMono_400Regular', fontSize: 10, color: '#FFFFFF33', lineHeight: 16 },
  descBox: { borderTopWidth: 1, marginTop: 8, paddingTop: 8 },
  itemDesc: { fontFamily: 'SpaceMono_400Regular', fontSize: 12, color: '#FFFFFFAA', lineHeight: 20 },
  chevron: { fontFamily: 'SpaceMono_400Regular', fontSize: 15, marginTop: 2 },
});
