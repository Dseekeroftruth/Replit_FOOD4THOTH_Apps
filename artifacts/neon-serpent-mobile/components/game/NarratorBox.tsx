import React, { useEffect, useRef, useState, useCallback } from 'react';
import { View, Text, Pressable, StyleSheet, Animated } from 'react-native';
import { useGameStore } from '../../game/gameState';
import { useSettingsStore } from '../../game/settingsStore';
import { playTick } from '../../game/SoundEngine';

const TICK_EVERY = 3;

export default function NarratorBox() {
  const { narratorMessage, hideNarrator } = useGameStore();
  const textSpeed = useSettingsStore(s => s.textSpeed);
  const opacity    = useRef(new Animated.Value(0)).current;
  const slideY     = useRef(new Animated.Value(24)).current;
  const borderPulse = useRef(new Animated.Value(0.3)).current;

  const [displayed, setDisplayed]   = useState('');
  const [done,      setDone]        = useState(false);
  const [cursor,    setCursor]      = useState(true);

  const charCountRef = useRef(0);
  const timerRef     = useRef<ReturnType<typeof setTimeout> | null>(null);
  const cursorRef    = useRef<ReturnType<typeof setInterval> | null>(null);

  const clearTimers = useCallback(() => {
    if (timerRef.current)  { clearTimeout(timerRef.current);  timerRef.current  = null; }
    if (cursorRef.current) { clearInterval(cursorRef.current); cursorRef.current = null; }
  }, []);

  const skipToFull = useCallback(() => {
    if (!narratorMessage) return;
    clearTimers();
    setDisplayed(narratorMessage);
    setDone(true);
  }, [narratorMessage, clearTimers]);

  useEffect(() => {
    if (!narratorMessage) {
      clearTimers();
      setDisplayed('');
      setDone(false);
      Animated.timing(opacity, { toValue: 0, duration: 200, useNativeDriver: true }).start();
      slideY.setValue(24);
      return;
    }

    setDisplayed('');
    setDone(false);
    charCountRef.current = 0;

    Animated.parallel([
      Animated.timing(opacity, { toValue: 1, duration: 320, useNativeDriver: true }),
      Animated.spring(slideY, { toValue: 0, useNativeDriver: true, tension: 90, friction: 14 }),
    ]).start();

    const pulse = Animated.loop(Animated.sequence([
      Animated.timing(borderPulse, { toValue: 1, duration: 1000, useNativeDriver: true }),
      Animated.timing(borderPulse, { toValue: 0.3, duration: 1000, useNativeDriver: true }),
    ]));
    pulse.start();

    cursorRef.current = setInterval(() => setCursor(c => !c), 530);

    let idx = 0;
    const type = () => {
      if (idx >= narratorMessage.length) {
        setDone(true);
        if (cursorRef.current) { clearInterval(cursorRef.current); cursorRef.current = null; }
        pulse.stop();
        return;
      }
      const ch = narratorMessage[idx];
      idx++;
      setDisplayed(narratorMessage.slice(0, idx));
      if (ch !== ' ' && ch !== '\n') {
        charCountRef.current++;
        if (charCountRef.current % TICK_EVERY === 0) playTick();
      }
      timerRef.current = setTimeout(type, textSpeed);
    };
    timerRef.current = setTimeout(type, textSpeed);

    return () => {
      clearTimers();
      pulse.stop();
    };
  }, [narratorMessage]);

  if (!narratorMessage) return null;

  return (
    <Animated.View style={[styles.container, { opacity, transform: [{ translateY: slideY }] }]}>
      <Animated.View style={[styles.accentLine, { opacity: borderPulse }]} />
      <View style={styles.header}>
        <View style={styles.narTagBox}>
          <Text style={styles.narTag}>◈ THE UNIVERSE SAYS</Text>
        </View>
        <Pressable onPress={done ? hideNarrator : skipToFull} style={styles.closeBtn}>
          <Text style={styles.closeBtnText}>✕</Text>
        </Pressable>
      </View>

      <Pressable onPress={done ? hideNarrator : skipToFull} style={styles.textArea}>
        <Text style={styles.text}>
          {displayed}
          {!done && <Text style={[styles.cursor, { opacity: cursor ? 1 : 0 }]}>▌</Text>}
        </Text>
        {done && (
          <Text style={styles.tapHint}>— tap anywhere to continue —</Text>
        )}
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    backgroundColor: 'rgba(2,0,8,0.97)',
    borderTopWidth: 2, borderTopColor: '#00FFFF55',
    maxHeight: '52%',
    zIndex: 100,
    elevation: 100,
  },
  accentLine: { height: 1, backgroundColor: '#00FFFF', width: '100%' },
  header: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 14, paddingVertical: 8,
    borderBottomWidth: 1, borderBottomColor: '#00FFFF18',
  },
  narTagBox: { flex: 1 },
  narTag: { fontFamily: 'SpaceMono_400Regular', fontSize: 12, color: '#00FFFF', letterSpacing: 1.5 },
  closeBtn: { padding: 4 },
  closeBtnText: { fontFamily: 'SpaceMono_400Regular', fontSize: 18, color: '#00FFFF88' },
  textArea: { padding: 16, gap: 12, flex: 1 },
  text: { fontFamily: 'SpaceMono_400Regular', fontSize: 15, color: '#FFFFFFCC', lineHeight: 26 },
  cursor: { fontFamily: 'SpaceMono_400Regular', fontSize: 15, color: '#00FFFF' },
  tapHint: { fontFamily: 'SpaceMono_400Regular', fontSize: 11, color: '#00FFFF33', textAlign: 'right', letterSpacing: 0.5 },
});
