import React, { useState, useEffect, useRef } from 'react';
import { View, Text, Pressable, StyleSheet, Modal, Animated, Alert } from 'react-native';
import { useGameStore } from '../../game/gameState';

// ─── Rhythm Ritual ──────────────────────────────────────────────────────────

const BEAT_SEQUENCE = [1, 0, 1, 0, 1, 1, 0, 1, 1, 0, 0, 1, 0, 1, 1, 0];

function RhythmRitual({ onWin, onClose }: { onWin: () => void; onClose: () => void }) {
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [total, setTotal] = useState(0);
  const [feedback, setFeedback] = useState('');
  const pulse = useRef(new Animated.Value(1)).current;

  const animPulse = () => {
    Animated.sequence([
      Animated.timing(pulse, { toValue: 1.3, duration: 80, useNativeDriver: true }),
      Animated.timing(pulse, { toValue: 1, duration: 120, useNativeDriver: true }),
    ]).start();
  };

  const handleBeat = (hit: boolean) => {
    const expected = BEAT_SEQUENCE[step] === 1;
    const correct = hit === expected;
    if (correct) { setScore(s => s + 1); setFeedback('✓ CORRECT'); }
    else { setFeedback('✗ MISS'); }
    animPulse();
    setTotal(t => t + 1);
    const next = step + 1;
    if (next >= BEAT_SEQUENCE.length) {
      const finalScore = score + (correct ? 1 : 0);
      setTimeout(() => {
        if (finalScore >= 10) onWin();
        else setFeedback(`${finalScore}/16 — try again?`);
      }, 600);
    } else { setStep(next); }
  };

  const beat = BEAT_SEQUENCE[step];

  return (
    <View style={styles.minigame}>
      <Text style={styles.mgTitle}>◈ RHYTHM RITUAL</Text>
      <Text style={styles.mgSub}>Match the beat. Hit BEAT on ● — Rest on ○</Text>
      <Text style={styles.progress}>{step + 1} / {BEAT_SEQUENCE.length}</Text>
      <Animated.View style={[styles.beatDisplay, { transform: [{ scale: pulse }] }]}>
        <Text style={[styles.beatSymbol, beat ? styles.beatOn : styles.beatOff]}>{beat ? '●' : '○'}</Text>
      </Animated.View>
      <Text style={styles.feedbackText}>{feedback}</Text>
      <View style={styles.beatButtons}>
        <Pressable style={[styles.beatBtn, { borderColor: '#39FF14' }]} onPress={() => handleBeat(true)}>
          <Text style={[styles.beatBtnText, { color: '#39FF14' }]}>● BEAT</Text>
        </Pressable>
        <Pressable style={[styles.beatBtn, { borderColor: '#FF00FF' }]} onPress={() => handleBeat(false)}>
          <Text style={[styles.beatBtnText, { color: '#FF00FF' }]}>○ REST</Text>
        </Pressable>
      </View>
      <Text style={styles.mgScore}>Score: {score}/{total}</Text>
    </View>
  );
}

// ─── Frequency Dial ──────────────────────────────────────────────────────────

const FREQUENCIES = ['107.3', '88.5', '∞.FM', '0.00', '404.4', '∞.FM', '33.3'];
const TARGET = '∞.FM';

function FrequencyDial({ onWin, onClose }: { onWin: () => void; onClose: () => void }) {
  const [index, setIndex] = useState(0);
  const [tries, setTries] = useState(0);

  const tune = (dir: number) => {
    const next = (index + dir + FREQUENCIES.length) % FREQUENCIES.length;
    setIndex(next);
    setTries(t => t + 1);
    if (FREQUENCIES[next] === TARGET && tries > 0) {
      setTimeout(onWin, 400);
    }
  };

  return (
    <View style={styles.minigame}>
      <Text style={styles.mgTitle}>◈ FREQUENCY DIAL</Text>
      <Text style={styles.mgSub}>Find the correct frequency</Text>
      <View style={styles.dialDisplay}>
        <Text style={styles.dialFreq}>{FREQUENCIES[index]}</Text>
        <Text style={[styles.dialUnit, FREQUENCIES[index] === TARGET && styles.targetFound]}>
          {FREQUENCIES[index] === TARGET ? '● SIGNAL LOCKED' : '○ scanning...'}
        </Text>
      </View>
      <View style={styles.dialButtons}>
        <Pressable style={styles.dialBtn} onPress={() => tune(-1)}>
          <Text style={styles.dialBtnText}>◄ -</Text>
        </Pressable>
        <Pressable style={styles.dialBtn} onPress={() => tune(1)}>
          <Text style={styles.dialBtnText}>+ ►</Text>
        </Pressable>
      </View>
      <Text style={styles.mgScore}>Adjustments: {tries}</Text>
    </View>
  );
}

// ─── Alien Marimba ───────────────────────────────────────────────────────────

const MARIMBA_TARGET = [2, 0, 3, 1, 2, 3];
const MARIMBA_NOTES = ['C', 'E', 'G', 'B'];
const NOTE_COLORS = ['#FF00FF', '#00FFFF', '#39FF14', '#FFFF00'];

function AlienMarimba({ onWin }: { onWin: () => void }) {
  const [played, setPlayed] = useState<number[]>([]);
  const [feedback, setFeedback] = useState('');

  const playNote = (noteIdx: number) => {
    const next = [...played, noteIdx];
    setPlayed(next);
    const target = MARIMBA_TARGET.slice(0, next.length);
    if (JSON.stringify(next) === JSON.stringify(target)) {
      if (next.length === MARIMBA_TARGET.length) { setFeedback('✦ PERFECT'); setTimeout(onWin, 600); }
      else { setFeedback('✓ keep going...'); }
    } else {
      setFeedback('✗ wrong note'); setPlayed([]);
    }
  };

  const progress = played.length;

  return (
    <View style={styles.minigame}>
      <Text style={styles.mgTitle}>◈ ALIEN MARIMBA</Text>
      <Text style={styles.mgSub}>Play the correct sequence ({MARIMBA_TARGET.length} notes)</Text>
      <View style={styles.marimbaProgress}>
        {MARIMBA_TARGET.map((_, i) => (
          <View key={i} style={[styles.pip2, i < progress && styles.pip2Filled]} />
        ))}
      </View>
      <Text style={styles.feedbackText}>{feedback}</Text>
      <View style={styles.marimbaKeys}>
        {MARIMBA_NOTES.map((note, i) => (
          <Pressable key={i} style={({ pressed }) => [styles.marimbaKey, { borderColor: NOTE_COLORS[i], backgroundColor: pressed ? NOTE_COLORS[i] + '44' : 'transparent' }]} onPress={() => playNote(i)}>
            <Text style={[styles.marimbaNote, { color: NOTE_COLORS[i] }]}>{note}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

// ─── Vending Machine ─────────────────────────────────────────────────────────

const VEND_ITEMS = [
  { id: 'temp-identity', label: 'TEMPORARY IDENTITY', icon: '🪪', cost: 2, color: '#FF00FF' },
  { id: 'crunch-snack', label: 'CRUNCH SNACK', icon: '🍫', cost: 1, color: '#FF6600' },
  { id: 'frequency-crystal', label: 'FREQUENCY CRYSTAL', icon: '💎', cost: 3, color: '#00FFFF' },
];

function VendingMachine({ onClose }: { onClose: () => void }) {
  const { karma, addKarma, addItem, inventory, showNarrator } = useGameStore();

  const buy = (item: typeof VEND_ITEMS[0]) => {
    if (karma < item.cost) { showNarrator("Not enough karma for this item. Do kind things in the world first."); onClose(); return; }
    if (inventory.includes(item.id)) { showNarrator("You already have this. The machine is impressed by your restraint."); onClose(); return; }
    addKarma(-item.cost);
    addItem(item.id);
    showNarrator(`The machine dispenses: ${item.label}. A strange choice. An interesting choice. Yours.`);
    onClose();
  };

  return (
    <View style={styles.minigame}>
      <Text style={styles.mgTitle}>◈ STRANGE VENDING MACHINE</Text>
      <Text style={styles.mgSub}>Currency: Karma Points (you have {karma})</Text>
      <View style={styles.vendList}>
        {VEND_ITEMS.map(item => (
          <Pressable key={item.id} style={({ pressed }) => [styles.vendItem, { borderColor: item.color + '88' }, pressed && { opacity: 0.7 }]} onPress={() => buy(item)}>
            <Text style={styles.vendIcon}>{item.icon}</Text>
            <View style={{ flex: 1 }}>
              <Text style={[styles.vendName, { color: item.color }]}>{item.label}</Text>
              <Text style={styles.vendCost}>COST: {item.cost} karma</Text>
            </View>
            {inventory.includes(item.id) && <Text style={styles.owned}>✓</Text>}
          </Pressable>
        ))}
      </View>
    </View>
  );
}

// ─── Main Modal ───────────────────────────────────────────────────────────────

export default function MinigameModal() {
  const { activeMinigame, endMinigame, addItem, addKarma, showNarrator } = useGameStore();

  const handleWin = (reward: string, message: string) => {
    addItem(reward);
    addKarma(3);
    showNarrator(message);
    endMinigame();
  };

  const WINS: Record<string, { reward: string; msg: string }> = {
    RhythmRitual: { reward: 'ritual-token', msg: 'The Ritual Token materializes from the drum machine. You earned it with pure rhythm. It vibrates at 120 BPM.' },
    FrequencyDial: { reward: 'frequency-crystal', msg: 'The frequency crystal resonates as the dial locks. ∞.FM plays something perfect and untranslatable.' },
    AlienMarimba: { reward: 'frequency-crystal', msg: 'The marimba plays the sequence back to you as a gift. Something crystallizes.' },
  };

  return (
    <Modal visible={!!activeMinigame} transparent animationType="slide" onRequestClose={endMinigame}>
      <View style={styles.overlay}>
        <View style={styles.container}>
          <Pressable style={styles.closeArea} onPress={endMinigame}>
            <Text style={styles.closeText}>✕ EXIT</Text>
          </Pressable>

          {activeMinigame === 'RhythmRitual' && (
            <RhythmRitual
              onWin={() => handleWin(WINS.RhythmRitual.reward, WINS.RhythmRitual.msg)}
              onClose={endMinigame}
            />
          )}
          {activeMinigame === 'FrequencyDial' && (
            <FrequencyDial
              onWin={() => handleWin(WINS.FrequencyDial.reward, WINS.FrequencyDial.msg)}
              onClose={endMinigame}
            />
          )}
          {activeMinigame === 'AlienMarimba' && (
            <AlienMarimba onWin={() => handleWin(WINS.AlienMarimba.reward, WINS.AlienMarimba.msg)} />
          )}
          {activeMinigame === 'VendingMachine' && (
            <VendingMachine onClose={endMinigame} />
          )}
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.88)', justifyContent: 'flex-end' },
  container: { backgroundColor: '#05000a', borderTopWidth: 2, borderTopColor: '#39FF14', minHeight: '55%', maxHeight: '80%' },
  closeArea: { padding: 14, borderBottomWidth: 1, borderBottomColor: '#FFFFFF11', alignItems: 'flex-end' },
  closeText: { fontFamily: 'SpaceMono_400Regular', fontSize: 10, color: '#FFFFFF44', letterSpacing: 1 },
  minigame: { padding: 20, gap: 12, alignItems: 'center' },
  mgTitle: { fontFamily: 'SpaceMono_400Regular', fontSize: 14, color: '#39FF14', letterSpacing: 1, textAlign: 'center' },
  mgSub: { fontFamily: 'SpaceMono_400Regular', fontSize: 9, color: '#FFFFFF55', textAlign: 'center', lineHeight: 14 },
  progress: { fontFamily: 'SpaceMono_400Regular', fontSize: 11, color: '#FFFFFF66' },
  beatDisplay: { width: 100, height: 100, borderWidth: 2, borderColor: '#39FF14', borderRadius: 50, alignItems: 'center', justifyContent: 'center', backgroundColor: '#001a00' },
  beatSymbol: { fontSize: 40 },
  beatOn: { color: '#39FF14' },
  beatOff: { color: '#FFFFFF33' },
  feedbackText: { fontFamily: 'SpaceMono_400Regular', fontSize: 12, color: '#FFFF00', minHeight: 20 },
  beatButtons: { flexDirection: 'row', gap: 16 },
  beatBtn: { borderWidth: 2, paddingVertical: 14, paddingHorizontal: 24 },
  beatBtnText: { fontFamily: 'SpaceMono_400Regular', fontSize: 14, letterSpacing: 1 },
  mgScore: { fontFamily: 'SpaceMono_400Regular', fontSize: 9, color: '#FFFFFF44' },
  dialDisplay: { borderWidth: 2, borderColor: '#FF00FF', padding: 20, alignItems: 'center', backgroundColor: '#1a0014', width: '80%' },
  dialFreq: { fontFamily: 'SpaceMono_400Regular', fontSize: 32, color: '#FF00FF', letterSpacing: 4 },
  dialUnit: { fontFamily: 'SpaceMono_400Regular', fontSize: 10, color: '#FFFFFF44', marginTop: 4 },
  targetFound: { color: '#39FF14' },
  dialButtons: { flexDirection: 'row', gap: 20 },
  dialBtn: { borderWidth: 1, borderColor: '#FF00FF', paddingVertical: 14, paddingHorizontal: 28, backgroundColor: '#1a0014' },
  dialBtnText: { fontFamily: 'SpaceMono_400Regular', fontSize: 16, color: '#FF00FF' },
  marimbaProgress: { flexDirection: 'row', gap: 6 },
  pip2: { width: 14, height: 14, borderRadius: 2, borderWidth: 1, borderColor: '#FFFF00', backgroundColor: 'transparent' },
  pip2Filled: { backgroundColor: '#FFFF00' },
  marimbaKeys: { flexDirection: 'row', gap: 10 },
  marimbaKey: { width: 60, height: 100, borderWidth: 2, alignItems: 'center', justifyContent: 'center', borderRadius: 4 },
  marimbaNote: { fontFamily: 'SpaceMono_400Regular', fontSize: 22, letterSpacing: 1 },
  vendList: { width: '100%', gap: 8 },
  vendItem: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, padding: 12, gap: 10, backgroundColor: 'rgba(255,255,255,0.03)' },
  vendIcon: { fontSize: 24 },
  vendName: { fontFamily: 'SpaceMono_400Regular', fontSize: 10, letterSpacing: 0.5 },
  vendCost: { fontFamily: 'SpaceMono_400Regular', fontSize: 8, color: '#FFFFFF44', marginTop: 2 },
  owned: { fontFamily: 'SpaceMono_400Regular', fontSize: 14, color: '#39FF14' },
});
