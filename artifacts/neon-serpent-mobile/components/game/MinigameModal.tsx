import React, { useState, useEffect, useRef } from 'react';
import { View, Text, Pressable, StyleSheet, Modal, Animated, ScrollView } from 'react-native';
import { useGameStore } from '../../game/gameState';
import { ItemSprite } from '../sprites/MobileSprites';
import { playToneMusic as playTone, playNoteMusic as playNote, playSuccessMusic as playSuccess, playErrorMusic as playError, FREQ } from '../../game/SoundEngine';

// ─── Rhythm Ritual ──────────────────────────────────────────────────────────

const BEAT_SEQUENCE = [1, 0, 1, 0, 1, 1, 0, 1, 1, 0, 0, 1, 0, 1, 1, 0];

function RhythmRitual({ onWin, onClose }: { onWin: () => void; onClose: () => void }) {
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [total, setTotal] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [feedbackColor, setFeedbackColor] = useState('#FFFF00');
  const pulse = useRef(new Animated.Value(1)).current;
  const glow = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    const gl = Animated.loop(Animated.sequence([
      Animated.timing(glow, { toValue: 0.9, duration: 800, useNativeDriver: true }),
      Animated.timing(glow, { toValue: 0.2, duration: 800, useNativeDriver: true }),
    ]));
    gl.start();
    return () => gl.stop();
  }, []);

  const animPulse = () => {
    Animated.sequence([
      Animated.timing(pulse, { toValue: 1.4, duration: 80, useNativeDriver: true }),
      Animated.timing(pulse, { toValue: 1, duration: 140, useNativeDriver: true }),
    ]).start();
  };

  const handleBeat = (hit: boolean) => {
    const expected = BEAT_SEQUENCE[step] === 1;
    const correct = hit === expected;
    if (correct) {
      setScore(s => s + 1);
      setFeedback('✓ LOCKED IN'); setFeedbackColor('#39FF14');
      playNote('TICK');
    } else {
      setFeedback('✗ WRONG GROOVE'); setFeedbackColor('#FF4444');
      playError();
    }
    animPulse();
    setTotal(t => t + 1);
    const next = step + 1;
    if (next >= BEAT_SEQUENCE.length) {
      const finalScore = score + (correct ? 1 : 0);
      setTimeout(() => {
        if (finalScore >= 10) { playSuccess(); onWin(); }
        else setFeedback(`${finalScore}/16 — the machine judges you fondly.`);
      }, 700);
    } else { setStep(next); }
  };

  const beat = BEAT_SEQUENCE[step];
  return (
    <View style={styles.minigame}>
      <Text style={styles.mgTitle}>◈ RHYTHM RITUAL</Text>
      <Text style={styles.mgSub}>Hit BEAT on ● — Rest on ○  ·  Score 10+ to earn the token</Text>
      <Text style={styles.progress}>{step + 1} / {BEAT_SEQUENCE.length}</Text>
      <Animated.View style={[styles.beatDisplay, { transform: [{ scale: pulse }], borderColor: beat ? '#39FF14' : '#FFFFFF33' }]}>
        <Animated.View style={[StyleSheet.absoluteFill, { backgroundColor: beat ? '#39FF14' : '#001500', opacity: glow, borderRadius: 50 }]} />
        <Text style={[styles.beatSymbol, beat ? styles.beatOn : styles.beatOff]}>{beat ? '●' : '○'}</Text>
      </Animated.View>
      <Text style={[styles.feedbackText, { color: feedbackColor }]}>{feedback}</Text>
      <View style={styles.beatButtons}>
        <Pressable style={({ pressed }) => [styles.beatBtn, { borderColor: '#39FF14', backgroundColor: pressed ? '#39FF1422' : 'transparent' }]} onPress={() => handleBeat(true)}>
          <Text style={[styles.beatBtnText, { color: '#39FF14' }]}>● BEAT</Text>
        </Pressable>
        <Pressable style={({ pressed }) => [styles.beatBtn, { borderColor: '#FF00FF', backgroundColor: pressed ? '#FF00FF22' : 'transparent' }]} onPress={() => handleBeat(false)}>
          <Text style={[styles.beatBtnText, { color: '#FF00FF' }]}>○ REST</Text>
        </Pressable>
      </View>
      <Text style={styles.mgScore}>Score: {score} / {total} hits</Text>
    </View>
  );
}

// ─── Frequency Dial ──────────────────────────────────────────────────────────

const FREQUENCIES = ['107.3', '88.5', '∞.FM', '0.00', '404.4', '∞.FM', '33.3'];
const FREQ_HZ     = [107.3,   88.5,   880,    40,    404.4,   880,    33.3];
const TARGET = '∞.FM';

function FrequencyDial({ onWin, onClose }: { onWin: () => void; onClose: () => void }) {
  const [index, setIndex] = useState(0);
  const [tries, setTries] = useState(0);
  const scanPulse = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const loop = Animated.loop(Animated.sequence([
      Animated.timing(scanPulse, { toValue: 1, duration: 600, useNativeDriver: true }),
      Animated.timing(scanPulse, { toValue: 0, duration: 600, useNativeDriver: true }),
    ]));
    loop.start();
    return () => loop.stop();
  }, []);

  const tune = (dir: number) => {
    const next = (index + dir + FREQUENCIES.length) % FREQUENCIES.length;
    setIndex(next);
    setTries(t => t + 1);
    playTone(Math.max(80, FREQ_HZ[next]), 0.18, 'sine', 0.28);
    if (FREQUENCIES[next] === TARGET && tries > 0) { setTimeout(() => { playSuccess(); onWin(); }, 500); }
  };

  const locked = FREQUENCIES[index] === TARGET;
  return (
    <View style={styles.minigame}>
      <Text style={styles.mgTitle}>◈ FREQUENCY DIAL</Text>
      <Text style={styles.mgSub}>Tune between stations until you find the impossible one.</Text>
      <View style={[styles.dialDisplay, { borderColor: locked ? '#39FF14' : '#FF00FF' }]}>
        <Text style={[styles.dialFreq, { color: locked ? '#39FF14' : '#FF00FF' }]}>{FREQUENCIES[index]}</Text>
        <Animated.Text style={[styles.dialUnit, locked && styles.targetFound, { opacity: locked ? 1 : scanPulse }]}>
          {locked ? '● SIGNAL LOCKED — ∞.FM' : '○ scanning...'}
        </Animated.Text>
      </View>
      <View style={styles.dialButtons}>
        <Pressable style={({ pressed }) => [styles.dialBtn, pressed && { backgroundColor: '#FF00FF22' }]} onPress={() => tune(-1)}>
          <Text style={styles.dialBtnText}>◄ —</Text>
        </Pressable>
        <Pressable style={({ pressed }) => [styles.dialBtn, pressed && { backgroundColor: '#FF00FF22' }]} onPress={() => tune(1)}>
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
const MARIMBA_FREQ  = [FREQ.MC, FREQ.ME, FREQ.MG, FREQ.MB];
const NOTE_COLORS = ['#FF00FF', '#00FFFF', '#39FF14', '#FFFF00'];
const NOTE_LABELS = ['LOW', 'MID', 'HIGH', 'COSMIC'];

function AlienMarimba({ onWin }: { onWin: () => void }) {
  const [played, setPlayed] = useState<number[]>([]);
  const [feedback, setFeedback] = useState('');
  const [feedbackColor, setFeedbackColor] = useState('#FFFF00');
  const [activeKey, setActiveKey] = useState<number | null>(null);

  const hitNote = (noteIdx: number) => {
    setActiveKey(noteIdx);
    setTimeout(() => setActiveKey(null), 200);
    playTone(MARIMBA_FREQ[noteIdx], 0.35, 'sine', 0.42);
    const next = [...played, noteIdx];
    setPlayed(next);
    const target = MARIMBA_TARGET.slice(0, next.length);
    if (JSON.stringify(next) === JSON.stringify(target)) {
      if (next.length === MARIMBA_TARGET.length) { setFeedback('✦ PERFECT SEQUENCE'); setFeedbackColor('#FFFF00'); playSuccess(); setTimeout(onWin, 700); }
      else { setFeedback('✓ keep going...'); setFeedbackColor('#39FF14'); }
    } else { setFeedback('✗ wrong note — reset'); setFeedbackColor('#FF4444'); playError(); setPlayed([]); }
  };

  return (
    <View style={styles.minigame}>
      <Text style={styles.mgTitle}>◈ ALIEN MARIMBA</Text>
      <Text style={styles.mgSub}>Sequence: {MARIMBA_TARGET.length} notes · The marimba remembers.</Text>
      <View style={styles.marimbaProgress}>
        {MARIMBA_TARGET.map((_, i) => (
          <View key={i} style={[styles.pip2, i < played.length && styles.pip2Filled, i < played.length && { borderColor: NOTE_COLORS[MARIMBA_TARGET[i]] }]} />
        ))}
      </View>
      <Text style={[styles.feedbackText, { color: feedbackColor }]}>{feedback}</Text>
      <View style={styles.marimbaKeys}>
        {MARIMBA_NOTES.map((note, i) => (
          <Pressable key={i} style={[styles.marimbaKey, { borderColor: NOTE_COLORS[i], backgroundColor: activeKey === i ? NOTE_COLORS[i] + '55' : NOTE_COLORS[i] + '11', transform: [{ scale: activeKey === i ? 0.95 : 1 }] }]} onPress={() => hitNote(i)}>
            <Text style={[styles.marimbaNote, { color: NOTE_COLORS[i] }]}>{note}</Text>
            <Text style={[styles.marimbaLabel, { color: NOTE_COLORS[i] + '88' }]}>{NOTE_LABELS[i]}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

// ─── Vending Machine ─────────────────────────────────────────────────────────

const VEND_ITEMS = [
  { id: 'temp-identity', label: 'TEMPORARY IDENTITY', sublabel: 'expiry: when you find a better one', cost: 2, color: '#FF00FF' },
  { id: 'crunch-snack', label: 'CRUNCH SNACK', sublabel: 'made of "probability leftovers"', cost: 1, color: '#FF6600' },
  { id: 'frequency-crystal', label: 'FREQUENCY CRYSTAL', sublabel: 'tuned to ∞.FM', cost: 3, color: '#00FFFF' },
];

function VendingMachine({ onClose }: { onClose: () => void }) {
  const { karma, addKarma, addItem, inventory, showNarrator } = useGameStore();
  const buy = (item: typeof VEND_ITEMS[0]) => {
    if (karma < item.cost) { playError(); showNarrator("Not enough karma for this one. The machine stares at you with quiet disappointment. Go do kind things. Come back."); onClose(); return; }
    if (inventory.includes(item.id)) { playNote('CLICK'); showNarrator("You already have one. The machine admires your restraint."); onClose(); return; }
    addKarma(-item.cost); addItem(item.id);
    playSuccess();
    showNarrator(`The machine dispenses: ${item.label}. It makes a sound like a slot machine having a spiritual experience.`);
    onClose();
  };
  return (
    <View style={styles.minigame}>
      <Text style={styles.mgTitle}>◈ STRANGE VENDING MACHINE</Text>
      <Text style={styles.mgSub}>Currency: Karma Points — you have {karma}{'\n'}The machine wants nothing except your best self.</Text>
      <View style={styles.vendList}>
        {VEND_ITEMS.map(item => {
          const owned = inventory.includes(item.id);
          return (
            <Pressable key={item.id} style={({ pressed }) => [styles.vendItem, { borderColor: item.color + '77', backgroundColor: pressed ? item.color + '11' : 'rgba(0,0,0,0.05)' }]} onPress={() => buy(item)}>
              <View style={[styles.vendIconBox, { borderColor: item.color + '44', backgroundColor: item.color + '0A' }]}>
                <ItemSprite itemId={item.id} size={36} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[styles.vendName, { color: item.color }]}>{item.label}</Text>
                <Text style={styles.vendSub}>{item.sublabel}</Text>
                <Text style={styles.vendCost}>COST: {item.cost} karma</Text>
              </View>
              {owned ? <Text style={[styles.owned, { color: '#39FF14' }]}>✓ HAD</Text> : <Text style={[styles.vendPrice, { color: item.color }]}>{item.cost}k</Text>}
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

// ─── Synth Console ────────────────────────────────────────────────────────────

const SYNTH_KEYS = [
  { note: 'C4', label: 'C',  color: '#00FFFF' }, { note: 'D4', label: 'D',  color: '#00DDFF' },
  { note: 'E4', label: 'E',  color: '#FF00FF' }, { note: 'F4', label: 'F',  color: '#FF44FF' },
  { note: 'G4', label: 'G',  color: '#39FF14' }, { note: 'A4', label: 'A',  color: '#FFFF00' },
  { note: 'B4', label: 'B',  color: '#FF6600' }, { note: 'C5', label: "C'", color: '#00FFFF' },
];

function SynthConsole({ onWin }: { onWin: () => void }) {
  const [pressed, setPressed] = useState<Set<number>>(new Set());
  const [lastKey, setLastKey] = useState<number | null>(null);
  const [done, setDone] = useState(false);

  const pressKey = (i: number) => {
    if (done) return;
    setLastKey(i);
    setTimeout(() => setLastKey(null), 200);
    playNote(SYNTH_KEYS[i].note, 0.5, 'sine');
    const next = new Set(pressed).add(i);
    setPressed(next);
    if (next.size >= 8 && !done) { setDone(true); setTimeout(() => { playSuccess(); onWin(); }, 600); }
  };

  return (
    <View style={styles.minigame}>
      <Text style={styles.mgTitle}>◈ COSMIC SYNTH CONSOLE</Text>
      <Text style={styles.mgSub}>Play all 8 keys to unlock the cosmic chord.{'\n'}Each note is a different dimension of the same feeling.</Text>
      <View style={styles.synthRow}>
        {SYNTH_KEYS.map((k, i) => (
          <Pressable key={i} onPress={() => pressKey(i)}
            style={[styles.synthKey, {
              borderColor: k.color,
              backgroundColor: pressed.has(i) ? k.color + '55' : lastKey === i ? k.color + '33' : k.color + '0A',
              transform: [{ scale: lastKey === i ? 0.9 : 1 }],
            }]}>
            <Text style={[styles.synthNote, { color: pressed.has(i) ? k.color : k.color + '88' }]}>{k.label}</Text>
            {pressed.has(i) && <View style={[styles.synthDot, { backgroundColor: k.color }]} />}
          </Pressable>
        ))}
      </View>
      <Text style={styles.mgScore}>{pressed.size}/8 keys activated</Text>
      {done && <Text style={[styles.feedbackText, { color: '#FFFF00' }]}>✦ COSMIC CHORD INITIATED</Text>}
    </View>
  );
}

// ─── Tarot Draw ──────────────────────────────────────────────────────────────

const TAROT_CARDS = [
  { name: 'THE WEIRD ONE', color: '#FF00FF', freq: 330 },
  { name: 'THE SIGNAL',    color: '#00FFFF', freq: 440 },
  { name: 'THE OPEN DOOR', color: '#FFFF00', freq: 528 },
];

function TarotDraw({ onWin }: { onWin: () => void }) {
  const [drawn, setDrawn] = useState<number | null>(null);
  const [done, setDone] = useState(false);

  const draw = (i: number) => {
    if (drawn !== null || done) return;
    setDrawn(i);
    setDone(true);
    playTone(TAROT_CARDS[i].freq, 0.6, 'sine', 0.35);
    setTimeout(() => { playSuccess(); onWin(); }, 1200);
  };

  return (
    <View style={styles.minigame}>
      <Text style={styles.mgTitle}>◈ COSMIC TAROT</Text>
      <Text style={styles.mgSub}>Three cards face down. The deck knew you were coming.{'\n'}Choose one. It will be correct regardless.</Text>
      <View style={styles.tarotRow}>
        {TAROT_CARDS.map((card, i) => (
          <Pressable key={i} style={[styles.tarotCard, {
            borderColor: drawn === i ? card.color : '#FFFFFF22',
            backgroundColor: drawn === i ? card.color + '22' : '#FFFFFF05',
          }]} onPress={() => draw(i)}>
            {drawn === i ? (
              <>
                <Text style={[styles.tarotStar, { color: card.color }]}>✦</Text>
                <Text style={[styles.tarotName, { color: card.color }]}>{card.name}</Text>
              </>
            ) : (
              <>
                <Text style={styles.tarotBack}>◈</Text>
                <Text style={styles.tarotBackLabel}>DRAW</Text>
              </>
            )}
          </Pressable>
        ))}
      </View>
    </View>
  );
}

// ─── Cactus Harp ─────────────────────────────────────────────────────────────

const HARP_STRINGS = [
  { freq: 'F3',    color: '#FF00FF', height: 90,  label: 'F' },
  { freq: 'A3',    color: '#00FFFF', height: 105, label: 'A' },
  { freq: 'Charp', color: '#39FF14', height: 80,  label: 'C' },
  { freq: 'Eharp', color: '#FFFF00', height: 115, label: 'E' },
  { freq: 'Gharp', color: '#FF6600', height: 95,  label: 'G' },
  { freq: 'Bharp', color: '#FF00FF', height: 85,  label: 'B' },
];

function CactusHarp({ onWin }: { onWin: () => void }) {
  const [plucks, setPlucks] = useState(0);
  const [active, setActive] = useState<number | null>(null);
  const [done, setDone] = useState(false);

  const pluck = (i: number) => {
    if (done) return;
    setActive(i);
    setTimeout(() => setActive(null), 220);
    playNote(HARP_STRINGS[i].freq, 0.55, 'sine');
    const next = plucks + 1;
    setPlucks(next);
    if (next >= 8 && !done) { setDone(true); setTimeout(() => { playSuccess(); onWin(); }, 500); }
  };

  return (
    <View style={styles.minigame}>
      <Text style={styles.mgTitle}>◈ CACTUS HARP</Text>
      <Text style={styles.mgSub}>The desert's instrument. Six strings, infinite patience.{'\n'}Pluck 8 times total to awaken it.</Text>
      <View style={styles.harpRow}>
        {HARP_STRINGS.map((str, i) => (
          <Pressable key={i} onPress={() => pluck(i)}>
            <View style={[styles.harpString, {
              height: str.height,
              backgroundColor: active === i ? str.color : str.color + '44',
              width: active === i ? 6 : 3,
              borderRadius: 3,
            }]} />
            <Text style={[styles.harpNote, { color: str.color }]}>{str.label}</Text>
          </Pressable>
        ))}
      </View>
      <Text style={styles.mgScore}>{plucks}/8 plucks · {done ? '✦ AWAKENED' : 'keep playing'}</Text>
    </View>
  );
}

// ─── Slot Machine ─────────────────────────────────────────────────────────────

const SLOT_SYMBOLS = ['★', '✦', '◈', '◆', '∞'];
const SLOT_COLORS  = ['#FFD700', '#00FFFF', '#FF00FF', '#39FF14', '#FF6600'];

function SlotMachine({ onWin, onClose }: { onWin: () => void; onClose: () => void }) {
  const { addKarma, addItem, inventory, showNarrator } = useGameStore();
  const [reels, setReels] = useState([0, 0, 0]);
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState('');
  const [spins, setSpins] = useState(0);
  const [done, setDone] = useState(false);

  const spin = () => {
    if (spinning || done) return;
    setSpinning(true); setResult('');
    const finalReels = [
      Math.floor(Math.random() * SLOT_SYMBOLS.length),
      Math.floor(Math.random() * SLOT_SYMBOLS.length),
      Math.floor(Math.random() * SLOT_SYMBOLS.length),
    ];
    // Spin tick sounds
    let tickCount = 0;
    const tickInterval = setInterval(() => {
      playTone(300 + tickCount * 20, 0.06, 'square', 0.18);
      tickCount++;
      if (tickCount > 10) clearInterval(tickInterval);
    }, 80);

    [0, 1, 2].forEach((col, ci) => {
      let t = 0;
      const interval = setInterval(() => {
        setReels(r => { const n = [...r]; n[ci] = Math.floor(Math.random() * SLOT_SYMBOLS.length); return n; });
        t++;
        if (t > 6 + ci * 3) {
          clearInterval(interval);
          setReels(r => { const n = [...r]; n[ci] = finalReels[ci]; return n; });
          if (ci === 2) {
            setSpinning(false); setSpins(s => s + 1);
            const allSame = finalReels[0] === finalReels[1] && finalReels[1] === finalReels[2];
            const twoSame = finalReels[0] === finalReels[1] || finalReels[1] === finalReels[2] || finalReels[0] === finalReels[2];
            if (allSame) {
              setResult('✦ JACKPOT — THREE OF A KIND');
              addKarma(5);
              if (!inventory.includes('crunch-snack')) addItem('crunch-snack');
              setDone(true);
              playSuccess();
              setTimeout(onWin, 1000);
            } else if (twoSame) {
              setResult('◈ PARTIAL MATCH — nice');
              addKarma(2);
              playTone(FREQ.TICK, 0.2, 'sine');
              setTimeout(() => { onClose(); showNarrator("Two match. The machine is impressed but not floored. It gives you 2 karma."); }, 800);
            } else {
              setResult('○ no match — the universe remains mysterious');
              playError();
              setTimeout(() => { onClose(); showNarrator("Nothing matched. The slot machine shrugs with all the gravity of a machine that technically doesn't have shoulders."); }, 800);
            }
          }
        }
      }, 60);
    });
  };

  return (
    <View style={styles.minigame}>
      <Text style={styles.mgTitle}>◈ KARMA SLOTS</Text>
      <Text style={styles.mgSub}>Three of a kind wins big. The machine has opinions.{'\n'}Spin count: {spins}</Text>
      <View style={styles.slotReels}>
        {reels.map((r, i) => (
          <View key={i} style={[styles.slotReel, { borderColor: spinning ? '#FFFFFF44' : SLOT_COLORS[r] }]}>
            <Text style={[styles.slotSymbol, { color: SLOT_COLORS[r] }]}>{SLOT_SYMBOLS[r]}</Text>
          </View>
        ))}
      </View>
      <Text style={[styles.feedbackText, { color: '#FFFF00' }]}>{result}</Text>
      {!done && (
        <Pressable style={({ pressed }) => [styles.spinBtn, pressed && { backgroundColor: '#FFD70022' }]} onPress={spin} disabled={spinning}>
          <Text style={styles.spinBtnText}>{spinning ? 'SPINNING...' : '▶ SPIN'}</Text>
        </Pressable>
      )}
    </View>
  );
}

// ─── Emotion Mixer ────────────────────────────────────────────────────────────

const EMOTIONS = [
  { name: 'JOY',       color: '#FFFF00', freq: 523 },
  { name: 'MELANCHOLY', color: '#0080FF', freq: 220 },
  { name: 'WONDER',    color: '#FF00FF', freq: 392 },
  { name: 'DREAD',     color: '#39FF14', freq: 130 },
];

function EmotionMixer({ onWin }: { onWin: () => void }) {
  const [values, setValues] = useState([1, 2, 1, 2]);
  const [done, setDone] = useState(false);
  const [feedback, setFeedback] = useState('adjust the mix until you feel it click');

  const adjust = (i: number, dir: number) => {
    if (done) return;
    const next = [...values];
    next[i] = Math.max(0, Math.min(4, next[i] + dir));
    setValues(next);
    playTone(EMOTIONS[i].freq, 0.15, 'sine', 0.25);
    const sum = next.reduce((a, b) => a + b, 0);
    const max = Math.max(...next);
    if (sum === 6 && max <= 2) {
      setFeedback('✦ PERFECT BALANCE ACHIEVED');
      setDone(true);
      setTimeout(() => { playSuccess(); onWin(); }, 700);
    } else if (sum < 6) setFeedback('too quiet — the universe needs more of you');
    else if (sum > 6)   setFeedback('too much — the universe is overwhelmed');
    else                setFeedback('close — keep adjusting');
  };

  return (
    <View style={styles.minigame}>
      <Text style={styles.mgTitle}>◈ EMOTION MIXER</Text>
      <Text style={styles.mgSub}>Balance all four emotions: total must equal 6, none exceeding 2.{'\n'}The universe is listening to your mix.</Text>
      {EMOTIONS.map((em, i) => (
        <View key={i} style={styles.mixRow}>
          <Text style={[styles.mixLabel, { color: em.color }]}>{em.name}</Text>
          <Pressable style={styles.mixBtn} onPress={() => adjust(i, -1)}><Text style={[styles.mixBtnText, { color: em.color }]}>−</Text></Pressable>
          <View style={styles.mixBar}>
            {[0,1,2,3,4].map(v => (
              <View key={v} style={[styles.mixPip, { backgroundColor: v < values[i] ? em.color : em.color + '22' }]} />
            ))}
          </View>
          <Pressable style={styles.mixBtn} onPress={() => adjust(i, 1)}><Text style={[styles.mixBtnText, { color: em.color }]}>+</Text></Pressable>
          <Text style={[styles.mixVal, { color: em.color }]}>{values[i]}</Text>
        </View>
      ))}
      <Text style={[styles.feedbackText, { color: done ? '#FFFF00' : '#FFFFFF55' }]}>{feedback}</Text>
    </View>
  );
}

// ─── Portal Oracle (Simon Says) ───────────────────────────────────────────────

const ORACLE_SYMBOLS = ['◈', '✦', '○', '◆'];
const ORACLE_COLORS  = ['#FF00FF', '#00FFFF', '#39FF14', '#FFFF00'];
const ORACLE_FREQS   = [FREQ.PO0, FREQ.PO1, FREQ.PO2, FREQ.PO3];

function PortalOracle({ onWin }: { onWin: () => void }) {
  const [phase, setPhase] = useState<'showing'|'input'|'feedback'>('showing');
  const [round, setRound] = useState(1);
  const [sequence, setSequence] = useState<number[]>([]);
  const [playerInput, setPlayerInput] = useState<number[]>([]);
  const [showIdx, setShowIdx] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [active, setActive] = useState<number|null>(null);

  useEffect(() => {
    const len = round + 1;
    const seq: number[] = [];
    for (let i = 0; i < len; i++) seq.push(Math.floor(Math.random() * 4));
    setSequence(seq); setPlayerInput([]); setShowIdx(0); setPhase('showing');
  }, [round]);

  useEffect(() => {
    if (phase !== 'showing') return;
    if (showIdx >= sequence.length) {
      setTimeout(() => { setActive(null); setPhase('input'); }, 400); return;
    }
    const t1 = setTimeout(() => { setActive(sequence[showIdx]); playTone(ORACLE_FREQS[sequence[showIdx]], 0.28, 'sine', 0.35); }, 200);
    const t2 = setTimeout(() => { setActive(null); setShowIdx(s => s + 1); }, 750);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [phase, showIdx, sequence]);

  const tap = (i: number) => {
    if (phase !== 'input') return;
    setActive(i); setTimeout(() => setActive(null), 150);
    playTone(ORACLE_FREQS[i], 0.22, 'sine', 0.35);
    const next = [...playerInput, i];
    setPlayerInput(next);
    if (next[next.length-1] !== sequence[next.length-1]) {
      setFeedback('✗ wrong — watch again'); playError(); setPhase('feedback');
      setTimeout(() => { setPlayerInput([]); setShowIdx(0); setPhase('showing'); setFeedback(''); }, 1200); return;
    }
    if (next.length === sequence.length) {
      if (round >= 3) { setFeedback('✦ ORACLE SEQUENCE COMPLETE'); setPhase('feedback'); playSuccess(); setTimeout(onWin, 700); }
      else { setFeedback(`✓ round ${round} clear`); setPhase('feedback'); setTimeout(() => { setFeedback(''); setRound(r => r + 1); }, 900); }
    }
  };

  return (
    <View style={styles.minigame}>
      <Text style={styles.mgTitle}>◈ PORTAL ORACLE</Text>
      <Text style={styles.mgSub}>Round {round}/3 · Watch the sequence then repeat it.{'\n'}{phase === 'showing' ? 'Memorize...' : phase === 'input' ? 'Your turn!' : feedback}</Text>
      <View style={styles.oracleGrid}>
        {ORACLE_SYMBOLS.map((sym, i) => (
          <Pressable key={i} onPress={() => tap(i)} style={[styles.oracleBtn, {
            borderColor: ORACLE_COLORS[i],
            backgroundColor: active === i ? ORACLE_COLORS[i] + '55' : ORACLE_COLORS[i] + '0A',
            transform: [{ scale: active === i ? 1.1 : 1 }],
          }]}>
            <Text style={[styles.oracleSym, { color: ORACLE_COLORS[i] }]}>{sym}</Text>
          </Pressable>
        ))}
      </View>
      <View style={styles.marimbaProgress}>
        {sequence.map((_, i) => (
          <View key={i} style={[styles.pip2, i < playerInput.length && styles.pip2Filled]} />
        ))}
      </View>
    </View>
  );
}

// ─── Glitch Mixer ─────────────────────────────────────────────────────────────

const STEMS = [
  { name: 'BASS DRONE', color: '#FF00FF', label: '⬡', freq: 80 },
  { name: 'MID GLITCH', color: '#39FF14', label: '◈', freq: 220 },
  { name: 'HI SIGNAL',  color: '#00FFFF', label: '✦', freq: 440 },
  { name: 'CHAOS LAYER', color: '#FF6600', label: '◆', freq: 700 },
];

function GlitchMixer({ onWin }: { onWin: () => void }) {
  const [active, setActive] = useState([false, false, false, false]);
  const [done, setDone] = useState(false);

  const toggle = (i: number) => {
    if (done) return;
    const next = [...active];
    next[i] = !next[i];
    setActive(next);
    if (next[i]) playTone(STEMS[i].freq, 0.4, next[i] && i % 2 === 0 ? 'triangle' : 'sine', 0.32);
    if (next.every(Boolean) && !done) { setDone(true); setTimeout(() => { playSuccess(); onWin(); }, 600); }
  };

  const allOn = active.every(Boolean);
  return (
    <View style={styles.minigame}>
      <Text style={styles.mgTitle}>◈ GLITCH MIXER</Text>
      <Text style={styles.mgSub}>Activate all four broadcast stems.{'\n'}The signal becomes complete. Something is listening.</Text>
      {STEMS.map((stem, i) => (
        <Pressable key={i} style={[styles.stemRow, { borderColor: active[i] ? stem.color : stem.color + '33', backgroundColor: active[i] ? stem.color + '18' : 'transparent' }]} onPress={() => toggle(i)}>
          <Text style={[styles.stemLabel, { color: stem.color }]}>{stem.label}</Text>
          <View style={{ flex: 1 }}>
            <Text style={[styles.stemName, { color: active[i] ? stem.color : stem.color + '77' }]}>{stem.name}</Text>
            <View style={[styles.stemBar, { backgroundColor: active[i] ? stem.color + '44' : stem.color + '11' }]}>
              {active[i] && <View style={[StyleSheet.absoluteFill, { backgroundColor: stem.color, opacity: 0.3 }]} />}
            </View>
          </View>
          <Text style={[styles.stemStatus, { color: active[i] ? stem.color : '#FFFFFF33' }]}>{active[i] ? '◉ ON' : '○ OFF'}</Text>
        </Pressable>
      ))}
      {allOn && <Text style={[styles.feedbackText, { color: '#39FF14' }]}>✦ BROADCAST COMPLETE</Text>}
    </View>
  );
}

// ─── Arcade Blast ─────────────────────────────────────────────────────────────

function ArcadeBlast({ onWin, onClose }: { onWin: () => void; onClose: () => void }) {
  const [round, setRound] = useState(0);
  const [score, setScore] = useState(0);
  const [targetPos, setTargetPos] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [feedbackColor, setFeedbackColor] = useState('#FFFF00');
  const [done, setDone] = useState(false);
  const TOTAL = 6;

  const nextRound = (currentScore: number, nextRound: number) => {
    setTargetPos(null);
    if (nextRound >= TOTAL) {
      setDone(true);
      setTimeout(() => { if (currentScore >= 4) { playSuccess(); onWin(); } else { playError(); onClose(); } }, 800);
    } else {
      setTimeout(() => {
        const pos = Math.floor(Math.random() * 4);
        setTargetPos(pos);
        setAnswered(false);
        setFeedback('');
      }, 500);
    }
  };

  useEffect(() => {
    const t = setTimeout(() => {
      const pos = Math.floor(Math.random() * 4);
      setTargetPos(pos); setAnswered(false);
    }, 600);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (targetPos === null || answered) return;
    const t = setTimeout(() => {
      if (!answered) {
        setAnswered(true);
        setFeedback('✗ TOO SLOW'); setFeedbackColor('#FF4444');
        playError();
        const r = round + 1;
        setRound(r);
        nextRound(score, r);
      }
    }, 1100);
    return () => clearTimeout(t);
  }, [targetPos, answered]);

  const hit = (pos: number) => {
    if (answered || targetPos === null || done) return;
    setAnswered(true);
    let newScore = score;
    if (pos === targetPos) {
      newScore = score + 1;
      setScore(newScore);
      setFeedback('✓ HIT'); setFeedbackColor('#39FF14');
      playTone(FREQ.TICK, 0.15, 'sine', 0.38);
    } else {
      setFeedback('✗ MISSED'); setFeedbackColor('#FF4444');
      playError();
    }
    setTargetPos(null);
    const r = round + 1;
    setRound(r);
    setTimeout(() => nextRound(newScore, r), 600);
  };

  const QUAD_COLORS = ['#FF00FF', '#00FFFF', '#39FF14', '#FFFF00'];
  return (
    <View style={styles.minigame}>
      <Text style={styles.mgTitle}>◈ ARCADE BLAST</Text>
      <Text style={styles.mgSub}>Tap the lit quadrant before it vanishes. Hit 4/6 to win.</Text>
      <Text style={styles.progress}>Round {Math.min(round+1,TOTAL)} / {TOTAL} · Score: {score}</Text>
      <View style={styles.arcadeGrid}>
        {[0,1,2,3].map(pos => (
          <Pressable key={pos} style={[styles.arcadeQuad, {
            borderColor: targetPos === pos ? QUAD_COLORS[pos] : '#FFFFFF22',
            backgroundColor: targetPos === pos ? QUAD_COLORS[pos] + '44' : '#FFFFFF05',
          }]} onPress={() => hit(pos)}>
            {targetPos === pos && <Text style={[styles.arcadeTarget, { color: QUAD_COLORS[pos] }]}>◉</Text>}
          </Pressable>
        ))}
      </View>
      <Text style={[styles.feedbackText, { color: feedbackColor }]}>{feedback}</Text>
      {done && <Text style={styles.mgScore}>{score >= 4 ? '✦ CABINET APPROVES' : 'the machine sighs electronically'}</Text>}
    </View>
  );
}

// ─── Beat Pad ─────────────────────────────────────────────────────────────────

const PAD_COLORS = ['#FF00FF','#00FFFF','#39FF14','#FFFF00','#FF6600','#FF00FF','#00FFFF','#39FF14',
                    '#FFFF00','#FF6600','#FF00FF','#00FFFF','#39FF14','#FFFF00','#FF6600','#FF00FF'];

function BeatPad({ onWin }: { onWin: () => void }) {
  const [pads, setPads] = useState<boolean[]>(new Array(16).fill(false));
  const [done, setDone] = useState(false);

  const toggle = (i: number) => {
    if (done) return;
    const next = [...pads];
    next[i] = !next[i];
    setPads(next);
    if (next[i]) playNote(`P${i}`, 0.22);
    const count = next.filter(Boolean).length;
    if (count >= 8 && !done) { setDone(true); setTimeout(() => { playSuccess(); onWin(); }, 500); }
  };

  const activeCount = pads.filter(Boolean).length;
  return (
    <View style={styles.minigame}>
      <Text style={styles.mgTitle}>◈ BEAT PAD</Text>
      <Text style={styles.mgSub}>Activate 8 or more pads to complete the ritual pattern.{'\n'}The arcade is listening. Make it interesting.</Text>
      <View style={styles.beatPadGrid}>
        {pads.map((on, i) => (
          <Pressable key={i} style={[styles.padCell, {
            borderColor: on ? PAD_COLORS[i] : '#FFFFFF22',
            backgroundColor: on ? PAD_COLORS[i] + '44' : '#FFFFFF05',
          }]} onPress={() => toggle(i)}>
            {on && <View style={[styles.padDot, { backgroundColor: PAD_COLORS[i] }]} />}
          </Pressable>
        ))}
      </View>
      <Text style={styles.mgScore}>{activeCount}/16 pads active · {activeCount < 8 ? `need ${8 - activeCount} more` : done ? '✦ RITUAL COMPLETE' : ''}</Text>
    </View>
  );
}

// ─── Portal Alignment ─────────────────────────────────────────────────────────

function PortalAlignment({ onWin }: { onWin: () => void }) {
  const [rings, setRings] = useState([3, 6, 2]);
  const [done, setDone] = useState(false);
  const STEPS = 8;
  const RING_FREQS = [261, 329, 392];

  const rotate = (i: number) => {
    if (done) return;
    const next = [...rings];
    next[i] = (next[i] + 1) % STEPS;
    setRings(next);
    playTone(RING_FREQS[i] * (next[i] === 0 ? 2 : 1), 0.15, 'sine', 0.3);
    if (next.every(v => v === 0) && !done) { setDone(true); setTimeout(() => { playSuccess(); onWin(); }, 700); }
  };

  const getArrow = (v: number) => ['↑','↗','→','↘','↓','↙','←','↖'][v];
  const RING_COLORS = ['#FF00FF', '#00FFFF', '#FFFF00'];
  const RING_LABELS = ['OUTER', 'MIDDLE', 'INNER'];

  return (
    <View style={styles.minigame}>
      <Text style={styles.mgTitle}>◈ PORTAL ALIGNMENT</Text>
      <Text style={styles.mgSub}>Rotate all three rings until every pointer faces NORTH (↑).{'\n'}Tap each ring to rotate it clockwise.</Text>
      {rings.map((r, i) => (
        <Pressable key={i} style={[styles.ringRow, { borderColor: RING_COLORS[i] + '55' }]} onPress={() => rotate(i)}>
          <Text style={[styles.ringLabel, { color: RING_COLORS[i] }]}>{RING_LABELS[i]}</Text>
          <Text style={[styles.ringArrow, { color: r === 0 ? '#39FF14' : RING_COLORS[i] }]}>{getArrow(r)}</Text>
          <Text style={[styles.ringStatus, { color: r === 0 ? '#39FF14' : '#FFFFFF33' }]}>{r === 0 ? '✓ NORTH' : 'TAP →'}</Text>
        </Pressable>
      ))}
      {done && <Text style={[styles.feedbackText, { color: '#FFFF00' }]}>✦ ALL RINGS ALIGNED — PORTALS NOTICE</Text>}
    </View>
  );
}

// ─── Oracle Arcade (Riddle Duel) ──────────────────────────────────────────────

const RIDDLES = [
  { q: "The Oracle asks: 'What is the sound of one bureaucracy clapping?'", opts: ["Paperwork.", "A filing cabinet sighing.", "The muted applause of resigned approval."], correct: 2, right: "Correct. The muted applause of resigned approval. You understand institutional existentialism.", wrong: "Wrong. The answer was: the muted applause of resigned approval. The Oracle marks this." },
  { q: "The Oracle asks: 'If the weird survive, what do the boring do?'", opts: ["They manage.", "They become management.", "They manage to become managers of the weird."], correct: 2, right: "Yes. They manage to become managers of the weird. The great irony of organizational cosmology.", wrong: "Wrong. They manage to become managers of the weird. More recursive than you think." },
  { q: "The Oracle asks: 'Complete: Art, Community, Music, Portal, ___'", opts: ["Purpose.", "Algorithm.", "The thing after the thing after the thing that starts it again."], correct: 2, right: "Accepted. The cycle is recognized. Your aura is filed.", wrong: "Wrong: the thing after the thing after the thing that starts it again. The Oracle updates its records." },
];

function OracleArcade({ onWin, onClose }: { onWin: () => void; onClose: () => void }) {
  const [round, setRound] = useState(0);
  const [score, setScore] = useState(0);
  const [chosen, setChosen] = useState<number | null>(null);
  const [fb, setFb] = useState('');
  const [done, setDone] = useState(false);

  const answer = (i: number) => {
    if (chosen !== null || done) return;
    setChosen(i);
    const correct = i === RIDDLES[round].correct;
    let ns = score;
    if (correct) { ns = score + 1; setScore(ns); setFb(RIDDLES[round].right); playTone(FREQ.TICK, 0.2, 'sine'); }
    else { setFb(RIDDLES[round].wrong); playError(); }
    setTimeout(() => {
      const nr = round + 1;
      if (nr >= RIDDLES.length) { setDone(true); setTimeout(() => { if (ns >= 2) { playSuccess(); onWin(); } else onClose(); }, 800); }
      else { setRound(nr); setChosen(null); setFb(''); }
    }, 1600);
  };

  const riddle = RIDDLES[round];
  return (
    <View style={styles.minigame}>
      <Text style={styles.mgTitle}>◈ ORACLE ARCADE — RIDDLE DUEL</Text>
      <Text style={styles.mgSub}>Round {round+1}/3 · Score {score} · Answer 2/3 to win.{'\n'}The Oracle has been waiting for someone interesting.</Text>
      <Text style={styles.riddleQ}>{riddle.q}</Text>
      {riddle.opts.map((opt, i) => (
        <Pressable key={i} style={[styles.riddleOpt, {
          borderColor: chosen === i ? (i === riddle.correct ? '#39FF14' : '#FF4444') : '#FFFFFF22',
          backgroundColor: chosen === i ? (i === riddle.correct ? '#39FF1422' : '#FF444422') : 'transparent',
        }]} onPress={() => answer(i)}>
          <Text style={[styles.riddleOptText, { color: chosen === i ? (i === riddle.correct ? '#39FF14' : '#FF4444') : '#FFFFFF88' }]}>
            {String.fromCharCode(65+i)}. {opt}
          </Text>
        </Pressable>
      ))}
      {fb !== '' && <Text style={styles.mgScore}>{fb}</Text>}
    </View>
  );
}

// ─── Chime Tree ───────────────────────────────────────────────────────────────

const CHIMES = [
  { name: 'GOLD',   color: '#FFD700', freq: FREQ.GOLD },
  { name: 'VIOLET', color: '#FF00FF', freq: FREQ.VIOLET },
  { name: 'GREEN',  color: '#39FF14', freq: FREQ.GREEN },
  { name: 'CYAN',   color: '#00FFFF', freq: FREQ.CYAN },
  { name: 'EMBER',  color: '#FF6600', freq: FREQ.EMBER },
];
const CHIME_TARGET = [0, 2, 4, 1, 3];

function ChimeTree({ onWin }: { onWin: () => void }) {
  const [played, setPlayed] = useState<number[]>([]);
  const [active, setActive] = useState<number | null>(null);
  const [feedback, setFeedback] = useState('');
  const [feedbackColor, setFeedbackColor] = useState('#FFFF00');

  const tap = (i: number) => {
    setActive(i); setTimeout(() => setActive(null), 220);
    playTone(CHIMES[i].freq, 0.55, 'sine', 0.38);
    const next = [...played, i];
    setPlayed(next);
    if (JSON.stringify(next) !== JSON.stringify(CHIME_TARGET.slice(0, next.length))) {
      setFeedback('✗ wrong order — reset'); setFeedbackColor('#FF4444');
      playError();
      setTimeout(() => { setPlayed([]); setFeedback(''); }, 700);
    } else if (next.length === CHIME_TARGET.length) {
      setFeedback('✦ PERFECT SEQUENCE'); setFeedbackColor('#39FF14');
      playSuccess();
      setTimeout(onWin, 700);
    } else {
      setFeedback(`✓ ${next.length}/${CHIME_TARGET.length}`); setFeedbackColor('#FFFF00');
    }
  };

  return (
    <View style={styles.minigame}>
      <Text style={styles.mgTitle}>◈ CHIME TREE</Text>
      <Text style={styles.mgSub}>The garden remembers: GOLD → GREEN → EMBER → VIOLET → CYAN{'\n'}Strike the chimes in the correct order.</Text>
      <View style={styles.marimbaProgress}>
        {CHIME_TARGET.map((c, i) => (
          <View key={i} style={[styles.pip2, i < played.length && styles.pip2Filled, i < played.length && { borderColor: CHIMES[CHIME_TARGET[i]].color }]} />
        ))}
      </View>
      <Text style={[styles.feedbackText, { color: feedbackColor }]}>{feedback}</Text>
      <View style={styles.chimeRow}>
        {CHIMES.map((ch, i) => (
          <Pressable key={i} style={[styles.chimeBar, {
            borderColor: ch.color,
            backgroundColor: active === i ? ch.color + '55' : ch.color + '0A',
            transform: [{ scale: active === i ? 0.93 : 1 }],
          }]} onPress={() => tap(i)}>
            <Text style={[styles.chimeName, { color: ch.color }]}>{ch.name}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

// ─── Growth Puzzle ────────────────────────────────────────────────────────────

const GROWTH_TARGET = [true,false,true,false,true,false,true,false,true];

function GrowthPuzzle({ onWin }: { onWin: () => void }) {
  const [grid, setGrid] = useState<boolean[]>(new Array(9).fill(false));
  const [done, setDone] = useState(false);
  const [feedback, setFeedback] = useState('');

  const tap = (i: number) => {
    if (done) return;
    const next = [...grid];
    next[i] = !next[i];
    setGrid(next);
    playTone(next[i] ? FREQ.GREEN : FREQ.ERROR, 0.12, 'sine', 0.25);
    if (JSON.stringify(next) === JSON.stringify(GROWTH_TARGET)) {
      setFeedback('✦ PATTERN COMPLETE — THE GARDEN RESPONDS');
      setDone(true);
      playSuccess();
      setTimeout(onWin, 700);
    }
  };

  return (
    <View style={styles.minigame}>
      <Text style={styles.mgTitle}>◈ GROWTH PUZZLE</Text>
      <Text style={styles.mgSub}>Match the growth pattern: corners and center planted.{'\n'}Tap cells to plant or uproot.</Text>
      <View style={styles.growthRow}>
        <View>
          <Text style={styles.mixLabel}>TARGET:</Text>
          <View style={styles.growthGrid}>
            {GROWTH_TARGET.map((v, i) => (
              <View key={i} style={[styles.growthCell, styles.growthSmall, { backgroundColor: v ? '#39FF1444' : 'transparent', borderColor: '#39FF1444' }]}>
                {v && <Text style={{ color: '#39FF14', fontSize: 8 }}>✦</Text>}
              </View>
            ))}
          </View>
        </View>
        <View style={{ width: 20 }} />
        <View>
          <Text style={styles.mixLabel}>YOURS:</Text>
          <View style={styles.growthGrid}>
            {grid.map((v, i) => (
              <Pressable key={i} style={[styles.growthCell, { backgroundColor: v ? '#39FF1433' : 'transparent', borderColor: v ? '#39FF14' : '#FFFFFF22' }]} onPress={() => tap(i)}>
                {v && <Text style={{ color: '#39FF14', fontSize: 12 }}>✦</Text>}
              </Pressable>
            ))}
          </View>
        </View>
      </View>
      <Text style={[styles.feedbackText, { color: '#39FF14' }]}>{feedback}</Text>
    </View>
  );
}

// ─── Jukebox Console ─────────────────────────────────────────────────────────

const JUKEBOX_TRACKS = [
  { title: 'Corridor Shuffle (Motel Mix)', color: '#FF6600', freq: 220 },
  { title: 'Ice Machine Lament',           color: '#00FFFF', freq: 247 },
  { title: 'Checkout Time: Never',         color: '#FF00FF', freq: 277 },
  { title: 'Room 104 (Extended Edit)',     color: '#FFD700', freq: 311 },
  { title: 'The Carpet Knows',             color: '#39FF14', freq: 349 },
  { title: 'Signal From Room 111',         color: '#FFFF00', freq: 392 },
];

function JukeboxConsole({ onWin }: { onWin: () => void }) {
  const [played, setPlayed] = useState<Set<number>>(new Set());
  const [current, setCurrent] = useState<number | null>(null);
  const [done, setDone] = useState(false);

  const play = (i: number) => {
    setCurrent(i);
    playTone(JUKEBOX_TRACKS[i].freq, 0.6, 'sine', 0.32);
    const next = new Set(played).add(i);
    setPlayed(next);
    if (next.size >= JUKEBOX_TRACKS.length && !done) { setDone(true); setTimeout(() => { playSuccess(); onWin(); }, 800); }
  };

  return (
    <View style={styles.minigame}>
      <Text style={styles.mgTitle}>◈ MOTEL JUKEBOX</Text>
      <Text style={styles.mgSub}>Play all 6 tracks to unlock the corridor's secret frequency.{'\n'}{played.size}/6 tracks played</Text>
      {JUKEBOX_TRACKS.map((t, i) => (
        <Pressable key={i} style={[styles.trackRow, {
          borderColor: played.has(i) ? t.color : '#FFFFFF22',
          backgroundColor: current === i ? t.color + '22' : 'transparent',
        }]} onPress={() => play(i)}>
          <Text style={[styles.trackNum, { color: played.has(i) ? t.color : '#FFFFFF33' }]}>{played.has(i) ? '▶' : String(i+1).padStart(2,'0')}</Text>
          <View style={{ flex: 1 }}>
            <Text style={[styles.trackTitle, { color: played.has(i) ? t.color : '#FFFFFF88' }]}>{t.title}</Text>
          </View>
          {played.has(i) && <Text style={{ color: t.color, fontSize: 9 }}>✓</Text>}
        </Pressable>
      ))}
    </View>
  );
}

// ─── Dream Maze ───────────────────────────────────────────────────────────────

const MAZE_NODES = [
  { text: "Room 111. Three doors: RED, BLUE, GOLD.", opts: ['RED DOOR', 'BLUE DOOR', 'GOLD DOOR'], correct: 2, wrongMsg: "Opens onto an identical room. You're back at the beginning. The corridor doesn't judge you.", rightMsg: "The gold door opens. Two exits: LEFT (crow feather) and RIGHT (spiral)." },
  { text: "The corridor forks. LEFT: crow feather. RIGHT: spiral. One is correct.", opts: ['GO LEFT', 'GO RIGHT', 'WAIT HERE'], correct: 1, wrongMsg: "The corridor loops back. The crow feather watches you try again. It approves of perseverance.", rightMsg: "Right. The spiral door. Beyond: final junction — UP, DOWN, THROUGH." },
  { text: "Final junction. UP (light), DOWN (sound), THROUGH (neither and both).", opts: ['UP', 'DOWN', 'THROUGH'], correct: 2, wrongMsg: "The stairs lead back. The maze isn't cruel — just precise.", rightMsg: "THROUGH. A dream key materializes. Room 111 releases you." },
];

function DreamMaze({ onWin, onClose }: { onWin: () => void; onClose: () => void }) {
  const [step, setStep] = useState(0);
  const [status, setStatus] = useState<'neutral'|'right'|'wrong'>('neutral');
  const [message, setMessage] = useState('');

  const choose = (i: number) => {
    const node = MAZE_NODES[step];
    if (i === node.correct) {
      setStatus('right'); setMessage(node.rightMsg);
      playTone(FREQ.TICK, 0.2, 'sine');
      if (step >= MAZE_NODES.length - 1) { setTimeout(() => { playSuccess(); onWin(); }, 1200); }
      else { setTimeout(() => { setStep(s => s+1); setStatus('neutral'); setMessage(''); }, 1400); }
    } else {
      setStatus('wrong'); setMessage(node.wrongMsg);
      playError();
      setTimeout(() => { setStatus('neutral'); setMessage(''); }, 1400);
    }
  };

  const node = MAZE_NODES[step];
  return (
    <View style={styles.minigame}>
      <Text style={styles.mgTitle}>◈ ROOM 111 — DREAM MAZE</Text>
      <Text style={styles.mgSub}>Node {step+1}/3 · Navigate to the exit.</Text>
      <Text style={styles.mazeText}>{status === 'neutral' ? node.text : message}</Text>
      {status === 'neutral' && node.opts.map((opt, i) => (
        <Pressable key={i} style={({ pressed }) => [styles.mazeOpt, pressed && { backgroundColor: '#FFFF0022' }]} onPress={() => choose(i)}>
          <Text style={styles.mazeOptText}>{opt}</Text>
        </Pressable>
      ))}
      {status !== 'neutral' && (
        <Text style={[styles.feedbackText, { color: status === 'right' ? '#39FF14' : '#FF4444' }]}>
          {status === 'right' ? '✓ correct path' : '✗ wrong path'}
        </Text>
      )}
    </View>
  );
}

// ─── Fog Drum ─────────────────────────────────────────────────────────────────

const FOG_PADS = [
  { name: 'SWAMP BASS',  color: '#0080FF', note: 'SWAMP' },
  { name: 'FOG HIT',     color: '#00FFFF', note: 'FOGHIT' },
  { name: 'MEMORY TAP',  color: '#FF00FF', note: 'MTAP'   },
  { name: 'DEEP PULSE',  color: '#39FF14', note: 'DPULSE' },
];

function FogDrum({ onWin }: { onWin: () => void }) {
  const [taps, setTaps] = useState(0);
  const [active, setActive] = useState<number | null>(null);
  const [done, setDone] = useState(false);

  const hit = (i: number) => {
    if (done) return;
    setActive(i); setTimeout(() => setActive(null), 160);
    playNote(FOG_PADS[i].note, 0.2, 'triangle');
    const next = taps + 1;
    setTaps(next);
    if (next >= 8 && !done) { setDone(true); setTimeout(() => { playSuccess(); onWin(); }, 500); }
  };

  return (
    <View style={styles.minigame}>
      <Text style={styles.mgTitle}>◈ FOG DRUM</Text>
      <Text style={styles.mgSub}>The swamp keeps its own time. Hit 8 times to sync with it.{'\n'}The fog drum has been waiting for a rhythm that matches.</Text>
      <View style={styles.fogPads}>
        {FOG_PADS.map((pad, i) => (
          <Pressable key={i} style={[styles.fogPad, {
            borderColor: pad.color,
            backgroundColor: active === i ? pad.color + '55' : pad.color + '11',
            transform: [{ scale: active === i ? 0.92 : 1 }],
          }]} onPress={() => hit(i)}>
            <Text style={[styles.fogPadName, { color: pad.color }]}>{pad.name}</Text>
          </Pressable>
        ))}
      </View>
      <Text style={styles.mgScore}>{taps}/8 beats · {done ? '✦ SWAMP SYNCED' : 'keep drumming'}</Text>
    </View>
  );
}

// ─── Memory Sequencer ─────────────────────────────────────────────────────────

const MEM_COLORS = ['#FF00FF', '#00FFFF', '#39FF14', '#FFFF00'];
const MEM_LABELS = ['◈', '✦', '○', '◆'];
const MEM_FREQS  = [FREQ.MEM_0, FREQ.MEM_1, FREQ.MEM_2, FREQ.MEM_3];

function MemorySequencer({ onWin, onClose }: { onWin: () => void; onClose: () => void }) {
  const [round, setRound] = useState(1);
  const [sequence, setSequence] = useState<number[]>([]);
  const [seqStep, setSeqStep] = useState(0);
  const [litPad, setLitPad] = useState<number | null>(null);
  const [phase, setPhase] = useState<'showing'|'input'|'feedback'>('showing');
  const [playerInput, setPlayerInput] = useState<number[]>([]);
  const [feedback, setFeedback] = useState('');
  const [score, setScore] = useState(0);

  const startRound = (r: number) => {
    const seq: number[] = [];
    for (let i = 0; i < r + 1; i++) seq.push(Math.floor(Math.random() * 4));
    setSequence(seq); setPlayerInput([]); setSeqStep(0); setLitPad(null); setPhase('showing'); setFeedback('');
  };

  useEffect(() => { startRound(1); }, []);

  useEffect(() => {
    if (phase !== 'showing' || sequence.length === 0) return;
    if (seqStep >= sequence.length) {
      const t = setTimeout(() => { setLitPad(null); setPhase('input'); }, 500);
      return () => clearTimeout(t);
    }
    const t1 = setTimeout(() => { const pad = sequence[seqStep]; setLitPad(pad); playTone(MEM_FREQS[pad], 0.3, 'sine', 0.35); }, 300);
    const t2 = setTimeout(() => { setLitPad(null); setSeqStep(s => s + 1); }, 860);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [phase, seqStep, sequence]);

  const tap = (i: number) => {
    if (phase !== 'input') return;
    setLitPad(i); setTimeout(() => setLitPad(l => l === i ? null : l), 160);
    playTone(MEM_FREQS[i], 0.22, 'sine', 0.35);
    const next = [...playerInput, i];
    setPlayerInput(next);
    if (next[next.length-1] !== sequence[next.length-1]) {
      setFeedback('✗ wrong — watching again'); playError(); setPhase('feedback');
      setTimeout(() => startRound(round), 1200); return;
    }
    if (next.length === sequence.length) {
      const ns = score + 1; setScore(ns);
      if (ns >= 3) { setFeedback('✦ ALL ROUNDS COMPLETE'); playSuccess(); setTimeout(onWin, 700); }
      else { setFeedback(`✓ round ${round} clear`); setPhase('feedback'); setTimeout(() => { const nr = round+1; setRound(nr); startRound(nr); }, 900); }
    }
  };

  return (
    <View style={styles.minigame}>
      <Text style={styles.mgTitle}>◈ MEMORY SEQUENCER</Text>
      <Text style={styles.mgSub}>Round {round}/3 · {phase === 'showing' ? 'memorize...' : phase === 'input' ? 'repeat it!' : feedback}</Text>
      <View style={styles.memPads}>
        {MEM_LABELS.map((sym, i) => (
          <Pressable key={i} style={[styles.memPad, {
            borderColor: MEM_COLORS[i],
            backgroundColor: litPad === i ? MEM_COLORS[i] + '55' : MEM_COLORS[i] + '0A',
            transform: [{ scale: litPad === i ? 1.1 : 1 }],
          }]} onPress={() => tap(i)}>
            <Text style={[styles.oracleSym, { color: MEM_COLORS[i] }]}>{sym}</Text>
          </Pressable>
        ))}
      </View>
      <View style={styles.marimbaProgress}>
        {sequence.map((_, i) => (
          <View key={i} style={[styles.pip2, i < playerInput.length && styles.pip2Filled]} />
        ))}
      </View>
      <Text style={styles.mgScore}>Score: {score}/3 rounds</Text>
    </View>
  );
}

// ─── Circuit Patcher ──────────────────────────────────────────────────────────

const PATCH_COLORS = ['#FF00FF', '#00FFFF', '#39FF14', '#FFFF00'];

function CircuitPatcher({ onWin }: { onWin: () => void }) {
  const [rightOrder] = useState(() => {
    const r = [0,1,2,3];
    for (let i = r.length-1; i > 0; i--) { const j = Math.floor(Math.random()*(i+1)); [r[i],r[j]] = [r[j],r[i]]; }
    return r;
  });
  const [selected, setSelected] = useState<number | null>(null);
  const [connections, setConnections] = useState<Record<number, number>>({});
  const [done, setDone] = useState(false);
  const PATCH_FREQS = [330, 440, 370, 494];

  const tapLeft = (i: number) => {
    if (!done) { setSelected(i); playTone(PATCH_FREQS[i], 0.15, 'sine', 0.28); }
  };
  const tapRight = (i: number) => {
    if (selected === null || done) return;
    const next = { ...connections, [selected]: i };
    setConnections(next);
    playTone(PATCH_FREQS[rightOrder[i]], 0.2, 'sine', 0.32);
    setSelected(null);
    if (Object.keys(next).length === 4) {
      const correct = Object.entries(next).every(([l, r]) => Number(l) === rightOrder[r]);
      if (correct) { setDone(true); playSuccess(); setTimeout(onWin, 700); }
      else { playError(); setTimeout(() => setConnections({}), 900); }
    }
  };

  return (
    <View style={styles.minigame}>
      <Text style={styles.mgTitle}>◈ CIRCUIT PATCHER</Text>
      <Text style={styles.mgSub}>Connect each left node to its matching color on the right.{'\n'}Select left, then tap matching right. All 4 correct = complete.</Text>
      <View style={styles.patchPanel}>
        <View style={styles.patchCol}>
          {PATCH_COLORS.map((c, i) => (
            <Pressable key={i} style={[styles.patchNode, {
              borderColor: c,
              backgroundColor: selected === i ? c + '44' : connections[i] !== undefined ? c + '22' : c + '08',
            }]} onPress={() => tapLeft(i)}>
              <View style={[styles.patchDot, { backgroundColor: c }]} />
            </Pressable>
          ))}
        </View>
        <View style={styles.patchLines}>
          {PATCH_COLORS.map((_, i) => (
            <View key={i} style={{ height: 30, justifyContent: 'center' }}>
              {connections[i] !== undefined && <View style={{ height: 1, backgroundColor: PATCH_COLORS[i] + '66', flex: 1 }} />}
            </View>
          ))}
        </View>
        <View style={styles.patchCol}>
          {rightOrder.map((colorIdx, i) => (
            <Pressable key={i} style={[styles.patchNode, {
              borderColor: PATCH_COLORS[colorIdx],
              backgroundColor: Object.values(connections).includes(i) ? PATCH_COLORS[colorIdx] + '22' : PATCH_COLORS[colorIdx] + '08',
            }]} onPress={() => tapRight(i)}>
              <View style={[styles.patchDot, { backgroundColor: PATCH_COLORS[colorIdx] }]} />
            </Pressable>
          ))}
        </View>
      </View>
      {done && <Text style={[styles.feedbackText, { color: '#FFFF00' }]}>✦ ALL CIRCUITS CONNECTED</Text>}
      {!done && Object.keys(connections).length === 4 && <Text style={[styles.feedbackText, { color: '#FF4444' }]}>✗ incorrect — resetting</Text>}
    </View>
  );
}

// ─── Feedback Organ ───────────────────────────────────────────────────────────

const ORGAN_KEYS = [
  { note: 'OM', color: '#FFFF00' }, { note: 'RE', color: '#FF6600' },
  { note: 'MI', color: '#FF00FF' }, { note: 'FA', color: '#00FFFF' },
  { note: 'SOL', color: '#39FF14' }, { note: 'LA', color: '#FFFF00' },
];

function FeedbackOrgan({ onWin }: { onWin: () => void }) {
  const [played, setPlayed] = useState<Set<number>>(new Set());
  const [active, setActive] = useState<number | null>(null);
  const [done, setDone] = useState(false);

  const press = (i: number) => {
    if (done) return;
    setActive(i); setTimeout(() => setActive(null), 280);
    playNote(ORGAN_KEYS[i].note, 0.7, 'sine');
    const next = new Set(played).add(i);
    setPlayed(next);
    if (next.size >= 6 && !done) { setDone(true); setTimeout(() => { playSuccess(); onWin(); }, 600); }
  };

  return (
    <View style={styles.minigame}>
      <Text style={styles.mgTitle}>◈ FEEDBACK ORGAN</Text>
      <Text style={styles.mgSub}>Play all six sacred drone tones.{'\n'}When the chord completes, the temple resonates.</Text>
      <View style={styles.organKeys}>
        {ORGAN_KEYS.map((k, i) => (
          <Pressable key={i} style={[styles.organKey, {
            borderColor: k.color,
            backgroundColor: played.has(i) ? k.color + '44' : active === i ? k.color + '33' : k.color + '0A',
            transform: [{ scale: active === i ? 0.9 : 1 }],
          }]} onPress={() => press(i)}>
            <Text style={[styles.organNote, { color: k.color }]}>{k.note}</Text>
            {played.has(i) && <View style={[styles.synthDot, { backgroundColor: k.color }]} />}
          </Pressable>
        ))}
      </View>
      <Text style={styles.mgScore}>{played.size}/6 tones · {done ? '✦ CHORD COMPLETE' : 'keep playing'}</Text>
    </View>
  );
}

// ─── Diner Jukebox ────────────────────────────────────────────────────────────

const DINER_TRACKS = [
  { title: 'Coffee at the Edge of Everything',    color: '#FF6600', freq: 261, special: false },
  { title: 'Pie Is Symbolic (But Tastes Real)',   color: '#FFD700', freq: 294, special: false },
  { title: 'Two Sugars, No Answers',              color: '#FF00FF', freq: 330, special: false },
  { title: 'The Waitress Knows',                  color: '#00FFFF', freq: 370, special: false },
  { title: 'Song of the Weird (Final Track)',      color: '#39FF14', freq: 880, special: true  },
];

function DinerJukebox({ onWin, onClose }: { onWin: () => void; onClose: () => void }) {
  const { addKarma, addWeirdness, showNarrator, setFlag } = useGameStore();
  const [played, setPlayed] = useState<Set<number>>(new Set());
  const [current, setCurrent] = useState<number | null>(null);
  const [specialPlayed, setSpecialPlayed] = useState(false);

  const play = (i: number) => {
    setCurrent(i);
    const track = DINER_TRACKS[i];
    playTone(track.freq, track.special ? 0.8 : 0.5, 'sine', 0.38);
    const next = new Set(played).add(i);
    setPlayed(next);
    if (track.special && !specialPlayed) {
      setSpecialPlayed(true);
      setFlag('weird_song_played', true);
      addKarma(3); addWeirdness(3);
      showNarrator("Song of the Weird plays. The diner flickers. Madame Neon looks up for exactly 1.5 seconds. Something about the ending of this story has just shifted.");
      setTimeout(() => { playSuccess(); onWin(); }, 1500);
    } else if (next.size >= DINER_TRACKS.length && !specialPlayed) {
      addWeirdness(2);
      showNarrator("All tracks played. The jukebox hums with satisfaction. It has been waiting for someone who would listen to all of them.");
      setTimeout(() => { playSuccess(); onWin(); }, 1000);
    }
  };

  return (
    <View style={styles.minigame}>
      <Text style={styles.mgTitle}>◈ DINER JUKEBOX</Text>
      <Text style={styles.mgSub}>The diner has five tracks. One of them changes things.{'\n'}{played.size}/5 played</Text>
      {DINER_TRACKS.map((t, i) => (
        <Pressable key={i} style={[styles.trackRow, {
          borderColor: played.has(i) ? t.color : '#FFFFFF22',
          backgroundColor: current === i ? t.color + '22' : 'transparent',
        }]} onPress={() => play(i)}>
          <Text style={[styles.trackNum, { color: played.has(i) ? t.color : '#FFFFFF33' }]}>{played.has(i) ? '▶' : String(i+1).padStart(2,'0')}</Text>
          <View style={{ flex: 1 }}>
            <Text style={[styles.trackTitle, { color: played.has(i) ? t.color : '#FFFFFF88' }]}>{t.title}</Text>
            {t.special && <Text style={{ fontFamily: 'SpaceMono_400Regular', fontSize: 7, color: '#39FF1466' }}>◈ special track</Text>}
          </View>
          {played.has(i) && <Text style={{ color: t.color, fontSize: 9 }}>✓</Text>}
        </Pressable>
      ))}
    </View>
  );
}

// ─── Pie Oracle ───────────────────────────────────────────────────────────────

const PIE_SLICES = [
  { name: 'THE HUMBLE PIE',              color: '#FF6600', freq: 330, msg: "You chose THE HUMBLE PIE. Flavor: correct choices you almost didn't make. Karma +2.", karma: 2, weird: 0 },
  { name: 'PIE OF INFINITE RECURSION',   color: '#FF00FF', freq: 440, msg: "You chose PIE OF INFINITE RECURSION. Flavor: the moment before an idea arrives, again and again. Weirdness +3.", karma: 0, weird: 3 },
  { name: 'THE COSMIC CLASSIC',          color: '#00FFFF', freq: 528, msg: "You chose THE COSMIC CLASSIC. Flavor: everything right about what you're doing. Karma +3, Weirdness +1.", karma: 3, weird: 1 },
  { name: 'PIE OF UNCERTAIN ORIGIN',     color: '#FFFF00', freq: 392, msg: "You chose PIE OF UNCERTAIN ORIGIN. Flavor: unclassifiable. The oracle says: 'yes.' Karma +2, Weirdness +2.", karma: 2, weird: 2 },
];

function PieOracle({ onClose }: { onClose: () => void }) {
  const { addKarma, addWeirdness, showNarrator } = useGameStore();
  const [chosen, setChosen] = useState<number | null>(null);

  const pick = (i: number) => {
    if (chosen !== null) return;
    setChosen(i);
    const slice = PIE_SLICES[i];
    playTone(slice.freq, 0.55, 'sine', 0.35);
    addKarma(slice.karma); addWeirdness(slice.weird);
    showNarrator(slice.msg);
    setTimeout(() => { playSuccess(); onClose(); }, 1200);
  };

  return (
    <View style={styles.minigame}>
      <Text style={styles.mgTitle}>◈ PIE ORACLE</Text>
      <Text style={styles.mgSub}>Four slices of cosmic pie. Each one is correct in its own way.{'\n'}The oracle will tell you what you chose, not what it means.</Text>
      {PIE_SLICES.map((slice, i) => (
        <Pressable key={i} style={[styles.trackRow, {
          borderColor: chosen === i ? slice.color : '#FFFFFF22',
          backgroundColor: chosen === i ? slice.color + '22' : 'transparent',
        }]} onPress={() => pick(i)}>
          <Text style={[styles.trackNum, { color: slice.color }]}>◆</Text>
          <Text style={[styles.trackTitle, { color: chosen === i ? slice.color : '#FFFFFF88' }]}>{slice.name}</Text>
          {chosen === i && <Text style={{ color: slice.color, fontSize: 9 }}>✓</Text>}
        </Pressable>
      ))}
    </View>
  );
}

// ─── Main Modal ───────────────────────────────────────────────────────────────

type WinConfig = { reward?: string; karma?: number; weirdness?: number; msg: string };

export default function MinigameModal() {
  const { activeMinigame, endMinigame, addItem, addKarma, addWeirdness, showNarrator } = useGameStore();

  const handleWin = (cfg: WinConfig) => {
    if (cfg.reward)    addItem(cfg.reward);
    if (cfg.karma)     addKarma(cfg.karma);
    if (cfg.weirdness) addWeirdness(cfg.weirdness);
    showNarrator(cfg.msg);
    endMinigame();
  };

  const WINS: Record<string, WinConfig> = {
    RhythmRitual:     { reward: 'ritual-token',      karma: 3,           msg: 'The Ritual Token materializes from inside the drum machine. It vibrates at exactly 120 BPM. You can feel it in your teeth. In a good way.' },
    FrequencyDial:    { reward: 'frequency-crystal',  karma: 3,           msg: "The frequency crystal shudders awake as ∞.FM locks in. It plays something that doesn't have a genre yet." },
    AlienMarimba:     { reward: 'frequency-crystal',  karma: 3,           msg: 'The marimba plays the sequence back as a gift. Something crystallizes from the resonance. Beautiful and slightly dangerous.' },
    SynthConsole:     { weirdness: 2, karma: 1,                          msg: "The synth plays back something that wasn't in any of your key presses — a chord that sounds like all eight dimensions of the same feeling simultaneously." },
    TarotDraw:        { reward: 'tarot-card',          karma: 2,          msg: "The drawn card activates in your inventory. It will keep changing its image until you understand what it's trying to show you." },
    CactusHarp:       { weirdness: 2,                                     msg: 'The cactus harp has made something of you. Something that resonates at A440 and holds. The desert nods. The nod lasts for several geological eras.' },
    EmotionMixer:     { karma: 3,                                         msg: 'BALANCE ACHIEVED. The mixer sighs with professional satisfaction. The emotional mix you produced is now the ambient atmosphere of this entire region.' },
    PortalOracle:     { karma: 3,                                         msg: "Oracle sequence complete. Your observational faculties are filed as 'above average.' That's the highest rating available. The portals know you now." },
    GlitchMixer:      { weirdness: 3, karma: 1,                          msg: 'All four stems combine. The broadcast now includes your frequency. Something is listening on the other end. It seems pleased.' },
    ArcadeBlast:      { karma: 3,                                         msg: "CABINET APPROVED. A score is logged in a dimension you'll never have access to. The score is good. The score will stand forever in that dimension." },
    BeatPad:          { weirdness: 2,                                     msg: 'The beat grid pulses as a unit. The floor of the arcade starts keeping time with your pattern. The machines appreciate it. This is their highest expression.' },
    PortalAlignment:  { karma: 4,                                         msg: 'All rings aligned. A chord of geometry resonates through the arcade. Every portal in every zone you haven\'t visited yet briefly turns toward you.' },
    OracleArcade:     { karma: 3,                                         msg: "The Oracle logs your performance as: VIABLE. POSSIBLY INTERESTING. WORTH WATCHING. This is the highest rating. The file stays open." },
    ChimeTree:        { karma: 2, weirdness: 1,                          msg: 'The chimes play back your sequence multiplied by ten. The garden brightens. Things that couldn\'t grow here before are reconsidering their positions.' },
    GrowthPuzzle:     { karma: 3,                                         msg: 'Pattern complete. The garden applauds in its only language: things grow visibly faster in your peripheral vision for the next 40 seconds.' },
    JukeboxConsole:   { weirdness: 2,                                     msg: 'All tracks play simultaneously in a way that shouldn\'t work but completely does. The motel corridor briefly opens onto a version of itself that is beautiful.' },
    DreamMaze:        { reward: 'dream-key', karma: 2,                   msg: "Room 111 releases you. You're holding a Dream Key that wasn't in your hand before. You know exactly what it opens." },
    FogDrum:          { weirdness: 3,                                     msg: 'The swamp shifts tempo to match your rhythm. Things in the phosphorescent water start surfacing in time with your beats. Very, very punctual.' },
    MemorySequencer:  { reward: 'beat-scroll', karma: 2,                 msg: 'The sequencer validates your memory. A Beat Scroll materializes from the pattern — a rhythm at the intersection of remembering and creating.' },
    CircuitPatcher:   { reward: 'glitch-patch', karma: 3,                msg: 'All circuits connected. A Glitch Patch Cable falls out of the panel, hot to the touch and ready for things that technically shouldn\'t be connected.' },
    FeedbackOrgan:    { weirdness: 3,                                     msg: 'The organ plays all your tones back as one enormous chord that lasts exactly as long as it needs to and not one millisecond more.' },
  };

  const slideY = useRef(new Animated.Value(300)).current;

  useEffect(() => {
    if (activeMinigame) {
      Animated.spring(slideY, { toValue: 0, useNativeDriver: true, tension: 60, friction: 12 }).start();
    } else { slideY.setValue(300); }
  }, [!!activeMinigame]);

  const w = (key: string) => () => handleWin(WINS[key]);

  return (
    <Modal visible={!!activeMinigame} transparent animationType="none" onRequestClose={endMinigame}>
      <View style={styles.overlay}>
        <Animated.View style={[styles.container, { transform: [{ translateY: slideY }] }]}>
          <View style={styles.accentBar} />
          <Pressable style={styles.closeArea} onPress={endMinigame}>
            <Text style={styles.closeText}>✕ EXIT RITUAL</Text>
          </Pressable>
          <ScrollView showsVerticalScrollIndicator={false} bounces={false}>
            {activeMinigame === 'RhythmRitual'    && <RhythmRitual    onWin={w('RhythmRitual')}    onClose={endMinigame} />}
            {activeMinigame === 'FrequencyDial'   && <FrequencyDial   onWin={w('FrequencyDial')}   onClose={endMinigame} />}
            {activeMinigame === 'AlienMarimba'    && <AlienMarimba    onWin={w('AlienMarimba')} />}
            {activeMinigame === 'VendingMachine'  && <VendingMachine  onClose={endMinigame} />}
            {activeMinigame === 'SynthConsole'    && <SynthConsole    onWin={w('SynthConsole')} />}
            {activeMinigame === 'TarotDraw'       && <TarotDraw       onWin={w('TarotDraw')} />}
            {activeMinigame === 'CactusHarp'      && <CactusHarp      onWin={w('CactusHarp')} />}
            {activeMinigame === 'SlotMachine'     && <SlotMachine     onWin={endMinigame}          onClose={endMinigame} />}
            {activeMinigame === 'EmotionMixer'    && <EmotionMixer    onWin={w('EmotionMixer')} />}
            {activeMinigame === 'PortalOracle'    && <PortalOracle    onWin={w('PortalOracle')} />}
            {activeMinigame === 'GlitchMixer'     && <GlitchMixer     onWin={w('GlitchMixer')} />}
            {activeMinigame === 'ArcadeBlast'     && <ArcadeBlast     onWin={w('ArcadeBlast')}     onClose={endMinigame} />}
            {activeMinigame === 'BeatPad'         && <BeatPad         onWin={w('BeatPad')} />}
            {activeMinigame === 'PortalAlignment' && <PortalAlignment onWin={w('PortalAlignment')} />}
            {activeMinigame === 'OracleArcade'    && <OracleArcade    onWin={w('OracleArcade')}    onClose={endMinigame} />}
            {activeMinigame === 'ChimeTree'       && <ChimeTree       onWin={w('ChimeTree')} />}
            {activeMinigame === 'GrowthPuzzle'    && <GrowthPuzzle    onWin={w('GrowthPuzzle')} />}
            {activeMinigame === 'JukeboxConsole'  && <JukeboxConsole  onWin={w('JukeboxConsole')} />}
            {activeMinigame === 'DreamMaze'       && <DreamMaze       onWin={w('DreamMaze')}       onClose={endMinigame} />}
            {activeMinigame === 'FogDrum'         && <FogDrum         onWin={w('FogDrum')} />}
            {activeMinigame === 'MemorySequencer' && <MemorySequencer onWin={w('MemorySequencer')} onClose={endMinigame} />}
            {activeMinigame === 'CircuitPatcher'  && <CircuitPatcher  onWin={w('CircuitPatcher')} />}
            {activeMinigame === 'FeedbackOrgan'   && <FeedbackOrgan   onWin={w('FeedbackOrgan')} />}
            {activeMinigame === 'DinerJukebox'    && <DinerJukebox    onWin={endMinigame}          onClose={endMinigame} />}
            {activeMinigame === 'PieOracle'       && <PieOracle       onClose={endMinigame} />}
          </ScrollView>
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.88)', justifyContent: 'flex-end' },
  container: { backgroundColor: '#03000a', maxHeight: '88%' },
  accentBar: { height: 2, backgroundColor: '#39FF14', width: '100%' },
  closeArea: { padding: 14, borderBottomWidth: 1, borderBottomColor: '#FFFFFF11', alignItems: 'flex-end' },
  closeText: { fontFamily: 'SpaceMono_400Regular', fontSize: 12, color: '#FFFFFF33', letterSpacing: 1 },
  minigame: { padding: 20, gap: 12, alignItems: 'center' },
  mgTitle: { fontFamily: 'SpaceMono_400Regular', fontSize: 18, color: '#39FF14', letterSpacing: 1, textAlign: 'center' },
  mgSub: { fontFamily: 'SpaceMono_400Regular', fontSize: 12, color: '#FFFFFF44', textAlign: 'center', lineHeight: 20 },
  progress: { fontFamily: 'SpaceMono_400Regular', fontSize: 15, color: '#FFFFFF66' },
  beatDisplay: { width: 100, height: 100, borderWidth: 2, borderRadius: 50, alignItems: 'center', justifyContent: 'center', backgroundColor: '#001a00', overflow: 'hidden' },
  beatSymbol: { fontSize: 38, zIndex: 1 },
  beatOn: { color: '#39FF14' },
  beatOff: { color: '#FFFFFF22' },
  feedbackText: { fontFamily: 'SpaceMono_400Regular', fontSize: 15, minHeight: 20, letterSpacing: 0.5, textAlign: 'center' },
  beatButtons: { flexDirection: 'row', gap: 18 },
  beatBtn: { borderWidth: 2, paddingVertical: 14, paddingHorizontal: 26 },
  beatBtnText: { fontFamily: 'SpaceMono_400Regular', fontSize: 19, letterSpacing: 1 },
  mgScore: { fontFamily: 'SpaceMono_400Regular', fontSize: 12, color: '#FFFFFF33', textAlign: 'center' },
  dialDisplay: { borderWidth: 2, padding: 22, alignItems: 'center', backgroundColor: '#0a0014', width: '80%' },
  dialFreq: { fontFamily: 'SpaceMono_400Regular', fontSize: 40, letterSpacing: 4 },
  dialUnit: { fontFamily: 'SpaceMono_400Regular', fontSize: 13, color: '#FFFFFF44', marginTop: 4 },
  targetFound: { color: '#39FF14' },
  dialButtons: { flexDirection: 'row', gap: 20 },
  dialBtn: { borderWidth: 1, borderColor: '#FF00FF', paddingVertical: 14, paddingHorizontal: 28, backgroundColor: '#0a0014' },
  dialBtnText: { fontFamily: 'SpaceMono_400Regular', fontSize: 22, color: '#FF00FF' },
  marimbaProgress: { flexDirection: 'row', gap: 6 },
  pip2: { width: 16, height: 16, borderRadius: 3, borderWidth: 1, borderColor: '#FFFF00', backgroundColor: 'transparent' },
  pip2Filled: { backgroundColor: '#FFFF0044' },
  marimbaKeys: { flexDirection: 'row', gap: 8 },
  marimbaKey: { width: 58, height: 110, borderWidth: 2, alignItems: 'center', justifyContent: 'center', borderRadius: 6, gap: 4 },
  marimbaNote: { fontFamily: 'SpaceMono_400Regular', fontSize: 30, letterSpacing: 1 },
  marimbaLabel: { fontFamily: 'SpaceMono_400Regular', fontSize: 9, letterSpacing: 0.5 },
  vendList: { width: '100%', gap: 8 },
  vendItem: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, padding: 10, gap: 10 },
  vendIconBox: { width: 44, height: 44, borderWidth: 1, borderRadius: 3, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  vendName: { fontFamily: 'SpaceMono_400Regular', fontSize: 12, letterSpacing: 0.5, marginBottom: 2 },
  vendSub: { fontFamily: 'SpaceMono_400Regular', fontSize: 10, color: '#FFFFFF33', lineHeight: 16 },
  vendCost: { fontFamily: 'SpaceMono_400Regular', fontSize: 11, color: '#FFFFFF44', marginTop: 2 },
  vendPrice: { fontFamily: 'SpaceMono_400Regular', fontSize: 16, letterSpacing: 0.5 },
  owned: { fontFamily: 'SpaceMono_400Regular', fontSize: 12 },
  synthRow: { flexDirection: 'row', gap: 4, flexWrap: 'wrap', justifyContent: 'center' },
  synthKey: { width: 34, height: 85, borderWidth: 1.5, alignItems: 'center', justifyContent: 'flex-end', paddingBottom: 6, borderRadius: 3 },
  synthNote: { fontFamily: 'SpaceMono_400Regular', fontSize: 12, letterSpacing: 0.5 },
  synthDot: { width: 6, height: 6, borderRadius: 3, marginTop: 3 },
  tarotRow: { flexDirection: 'row', gap: 12, justifyContent: 'center' },
  tarotCard: { width: 72, height: 112, borderWidth: 1.5, alignItems: 'center', justifyContent: 'center', gap: 6, borderRadius: 4 },
  tarotStar: { fontSize: 30 },
  tarotName: { fontFamily: 'SpaceMono_400Regular', fontSize: 10, textAlign: 'center', letterSpacing: 0.5 },
  tarotBack: { fontSize: 35, color: '#FFFFFF22' },
  tarotBackLabel: { fontFamily: 'SpaceMono_400Regular', fontSize: 10, color: '#FFFFFF33', letterSpacing: 1 },
  harpRow: { flexDirection: 'row', gap: 10, alignItems: 'flex-end', height: 130, paddingHorizontal: 10 },
  harpString: { borderRadius: 3 },
  harpNote: { fontFamily: 'SpaceMono_400Regular', fontSize: 11, marginTop: 4, textAlign: 'center' },
  slotReels: { flexDirection: 'row', gap: 10 },
  slotReel: { width: 64, height: 80, borderWidth: 2, alignItems: 'center', justifyContent: 'center', backgroundColor: '#0a0005' },
  slotSymbol: { fontSize: 28 },
  spinBtn: { borderWidth: 1.5, borderColor: '#FFD700', paddingVertical: 14, paddingHorizontal: 32 },
  spinBtnText: { fontFamily: 'SpaceMono_400Regular', fontSize: 19, color: '#FFD700', letterSpacing: 2 },
  mixRow: { flexDirection: 'row', alignItems: 'center', gap: 8, width: '100%' },
  mixLabel: { fontFamily: 'SpaceMono_400Regular', fontSize: 10, width: 64, letterSpacing: 0.5 },
  mixBtn: { width: 28, height: 28, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: '#FFFFFF22' },
  mixBtnText: { fontFamily: 'SpaceMono_400Regular', fontSize: 22 },
  mixBar: { flexDirection: 'row', gap: 3, flex: 1 },
  mixPip: { width: 12, height: 20, borderRadius: 1 },
  mixVal: { fontFamily: 'SpaceMono_400Regular', fontSize: 16, width: 20, textAlign: 'center' },
  oracleGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, justifyContent: 'center' },
  oracleBtn: { width: 68, height: 68, borderWidth: 2, alignItems: 'center', justifyContent: 'center', borderRadius: 4 },
  oracleSym: { fontSize: 35 },
  stemRow: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, padding: 10, gap: 10, width: '100%' },
  stemLabel: { fontSize: 24, width: 28 },
  stemName: { fontFamily: 'SpaceMono_400Regular', fontSize: 12, letterSpacing: 0.5 },
  stemBar: { height: 6, borderRadius: 3, marginTop: 4 },
  stemStatus: { fontFamily: 'SpaceMono_400Regular', fontSize: 12, letterSpacing: 0.5 },
  arcadeGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, width: 180 },
  arcadeQuad: { width: 82, height: 82, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  arcadeTarget: { fontSize: 32 },
  beatPadGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, width: 220, justifyContent: 'center' },
  padCell: { width: 46, height: 46, borderWidth: 1.5, alignItems: 'center', justifyContent: 'center' },
  padDot: { width: 10, height: 10, borderRadius: 5 },
  ringRow: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, padding: 14, gap: 14, width: '100%' },
  ringLabel: { fontFamily: 'SpaceMono_400Regular', fontSize: 12, letterSpacing: 0.5, width: 56 },
  ringArrow: { fontSize: 38, width: 44, textAlign: 'center' },
  ringStatus: { fontFamily: 'SpaceMono_400Regular', fontSize: 12, flex: 1 },
  riddleQ: { fontFamily: 'SpaceMono_400Regular', fontSize: 12, color: '#FFFF00', textAlign: 'center', lineHeight: 20, marginVertical: 6 },
  riddleOpt: { borderWidth: 1, padding: 10, width: '100%' },
  riddleOptText: { fontFamily: 'SpaceMono_400Regular', fontSize: 11, lineHeight: 19 },
  chimeRow: { flexDirection: 'row', gap: 8 },
  chimeBar: { width: 54, height: 100, borderWidth: 2, alignItems: 'center', justifyContent: 'center', borderRadius: 4 },
  chimeName: { fontFamily: 'SpaceMono_400Regular', fontSize: 9, letterSpacing: 0.5, transform: [{ rotate: '-90deg' }] },
  growthRow: { flexDirection: 'row', alignItems: 'flex-start' },
  growthGrid: { flexDirection: 'row', flexWrap: 'wrap', width: 90 },
  growthCell: { width: 28, height: 28, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  growthSmall: { width: 24, height: 24 },
  trackRow: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, padding: 10, gap: 8, width: '100%' },
  trackNum: { fontFamily: 'SpaceMono_400Regular', fontSize: 13, width: 24 },
  trackTitle: { fontFamily: 'SpaceMono_400Regular', fontSize: 11, letterSpacing: 0.5 },
  trackMood: { fontFamily: 'SpaceMono_400Regular', fontSize: 10, color: '#FFFFFF33', marginTop: 2 },
  mazeText: { fontFamily: 'SpaceMono_400Regular', fontSize: 12, color: '#FFFF00', textAlign: 'center', lineHeight: 20, marginVertical: 8 },
  mazeOpt: { borderWidth: 1, borderColor: '#FFFFFF22', padding: 12, width: '100%', marginBottom: 4 },
  mazeOptText: { fontFamily: 'SpaceMono_400Regular', fontSize: 12, color: '#FFFFFF88', letterSpacing: 0.5 },
  fogPads: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, justifyContent: 'center' },
  fogPad: { width: 120, height: 70, borderWidth: 2, alignItems: 'center', justifyContent: 'center', borderRadius: 4 },
  fogPadName: { fontFamily: 'SpaceMono_400Regular', fontSize: 11, letterSpacing: 0.5 },
  memPads: { flexDirection: 'row', gap: 10, flexWrap: 'wrap', justifyContent: 'center' },
  memPad: { width: 68, height: 68, borderWidth: 2, alignItems: 'center', justifyContent: 'center', borderRadius: 4 },
  patchPanel: { flexDirection: 'row', gap: 10, alignItems: 'center' },
  patchCol: { gap: 8 },
  patchLines: { width: 30, gap: 8 },
  patchNode: { width: 50, height: 26, borderWidth: 1.5, alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: 4, borderRadius: 3 },
  patchDot: { width: 8, height: 8, borderRadius: 4 },
  organKeys: { flexDirection: 'row', gap: 8, flexWrap: 'wrap', justifyContent: 'center' },
  organKey: { width: 52, height: 90, borderWidth: 1.5, alignItems: 'center', justifyContent: 'center', gap: 6, borderRadius: 3 },
  organNote: { fontFamily: 'SpaceMono_400Regular', fontSize: 13, letterSpacing: 0.5 },
});
