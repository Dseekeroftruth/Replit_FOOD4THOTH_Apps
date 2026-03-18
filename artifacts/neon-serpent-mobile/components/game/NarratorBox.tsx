import React, { useEffect, useRef } from 'react';
import { View, Text, Pressable, StyleSheet, Animated } from 'react-native';
import { useGameStore } from '../../game/gameState';

export default function NarratorBox() {
  const { narratorMessage, hideNarrator } = useGameStore();
  const opacity = useRef(new Animated.Value(0)).current;
  const slideY = useRef(new Animated.Value(20)).current;

  useEffect(() => {
    if (narratorMessage) {
      Animated.parallel([
        Animated.timing(opacity, { toValue: 1, duration: 300, useNativeDriver: true }),
        Animated.spring(slideY, { toValue: 0, useNativeDriver: true, tension: 100, friction: 14 }),
      ]).start();
    } else {
      Animated.timing(opacity, { toValue: 0, duration: 200, useNativeDriver: true }).start();
      slideY.setValue(20);
    }
  }, [narratorMessage]);

  if (!narratorMessage) return null;

  return (
    <Animated.View style={[styles.container, { opacity, transform: [{ translateY: slideY }] }]}>
      <View style={styles.header}>
        <Text style={styles.narTag}>◈ NARRATOR</Text>
        <Pressable onPress={hideNarrator} style={styles.closeBtn}>
          <Text style={styles.closeBtnText}>✕</Text>
        </Pressable>
      </View>
      <Pressable onPress={hideNarrator} style={styles.textArea}>
        <Text style={styles.text}>{narratorMessage}</Text>
        <Text style={styles.tapHint}>— tap to close —</Text>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    backgroundColor: 'rgba(0,0,0,0.96)',
    borderTopWidth: 2, borderTopColor: '#00FFFF44',
    maxHeight: '50%',
  },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: '#00FFFF22' },
  narTag: { fontFamily: 'SpaceMono_400Regular', fontSize: 9, color: '#00FFFF', letterSpacing: 1, flex: 1 },
  closeBtn: { padding: 4 },
  closeBtnText: { fontFamily: 'SpaceMono_400Regular', fontSize: 12, color: '#00FFFF' },
  textArea: { padding: 16, gap: 10 },
  text: { fontFamily: 'SpaceMono_400Regular', fontSize: 11, color: '#FFFFFFCC', lineHeight: 18 },
  tapHint: { fontFamily: 'SpaceMono_400Regular', fontSize: 8, color: '#00FFFF44', textAlign: 'right' },
});
