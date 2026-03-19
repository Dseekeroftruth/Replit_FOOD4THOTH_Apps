import React, { useState, useCallback } from 'react';
import { useGameStore } from '../game/gameState';
import { playNote, playBloop, playGlitch } from '../audio/audioEngine';
import { motion, AnimatePresence } from 'framer-motion';

const BARS = [
  { color: '#FF00FF', freq: 110, note: 'A', height: 100, label: 'VOID-A' },
  { color: '#CC00FF', freq: 130.81, note: 'C', height: 93, label: 'DEEP-C' },
  { color: '#00FFFF', freq: 146.83, note: 'D', height: 87, label: 'DRIFT-D' },
  { color: '#0099FF', freq: 164.81, note: 'E', height: 80, label: 'BLUE-E' },
  { color: '#39FF14', freq: 174.61, note: 'F', height: 74, label: 'GROW-F' },
  { color: '#FFFF00', freq: 196.00, note: 'G', height: 67, label: 'SUN-G' },
  { color: '#FF9900', freq: 220.00, note: 'A', height: 60, label: 'FIRE-A' },
  { color: '#FF6600', freq: 246.94, note: 'B', height: 54, label: 'EDGE-B' },
  { color: '#FF3300', freq: 261.63, note: 'C', height: 47, label: 'PEAK-C' },
];

// Secret melody: A D G A F C (indices 0, 2, 5, 0, 4, 1)
const SECRET_MELODY = [0, 2, 5, 0, 4, 1];

export const AlienMarimba = () => {
  const { endMinigame, addWeirdness, addItem, setFlag, flags, addKarma } = useGameStore();
  const [hit, setHit] = useState<number | null>(null);
  const [played, setPlayed] = useState<number[]>([]);
  const [secretFound, setSecretFound] = useState(!!flags['marimba_secret']);
  const [message, setMessage] = useState('');

  const checkSecret = useCallback((seq: number[]) => {
    if (seq.length < SECRET_MELODY.length) return false;
    const last = seq.slice(-SECRET_MELODY.length);
    return SECRET_MELODY.every((v, i) => v === last[i]);
  }, []);

  const hitBar = useCallback((idx: number) => {
    const bar = BARS[idx];
    playNote(bar.freq);
    setHit(idx);
    setTimeout(() => setHit(null), 300);

    const newPlayed = [...played, idx];
    setPlayed(newPlayed);

    if (!secretFound && checkSecret(newPlayed)) {
      setSecretFound(true);
      setFlag('marimba_secret', true);
      addWeirdness(3);
      addKarma(2);
      addItem('memory-fragment-2');
      playBloop();
      setTimeout(() => { playNote(165); playNote(220); playNote(262); }, 200);
      setMessage("◈ SECRET MELODY UNLOCKED ◈ The bone marimba resonates impossibly. A Memory Fragment shakes loose from the overtones and falls into your pocket. You feel something unlock in the back of your memory.");
    }
  }, [played, secretFound, checkSecret, addWeirdness, addKarma, addItem, setFlag]);

  const playDemoMelody = () => {
    SECRET_MELODY.forEach((idx, i) => {
      setTimeout(() => {
        playNote(BARS[idx].freq);
        setHit(idx);
        setTimeout(() => setHit(null), 200);
      }, i * 350);
    });
    setMessage("The marimba plays a fragment of something... familiar. Like a signal from forty thousand years ago.");
  };

  return (
    <div className="fixed inset-0 z-[60] bg-black/95 flex flex-col items-center justify-center p-4">
      <div className="border-4 border-[#FFFF00] bg-black w-full max-w-2xl p-5 flex flex-col gap-5"
        style={{ boxShadow: '0 0 30px #FFFF0066' }}>

        <div className="text-center">
          <h2 className="text-2xl font-display text-[#FFFF00] mb-1" style={{ textShadow: '0 0 15px #FFFF00' }}>
            BONE MARIMBA
          </h2>
          <p className="text-xs text-white/40 font-sans">
            Click the bars to play. Find the secret melody to unlock a Memory Fragment.
          </p>
        </div>

        {/* Marimba bars */}
        <div className="flex items-end justify-center gap-2 h-52 pb-2 px-4 border-b-2 border-white/10">
          {BARS.map((bar, idx) => (
            <motion.button
              key={idx}
              onClick={() => hitBar(idx)}
              animate={{ scaleY: hit === idx ? 0.92 : 1, brightness: hit === idx ? 2 : 1 }}
              transition={{ duration: 0.1 }}
              className="relative flex-1 max-w-[56px] cursor-pointer rounded-t-sm flex items-end justify-center pb-1"
              style={{
                height: `${bar.height}%`,
                backgroundColor: bar.color,
                boxShadow: hit === idx ? `0 0 20px ${bar.color}, 0 0 40px ${bar.color}` : `0 0 8px ${bar.color}66`,
                filter: hit === idx ? 'brightness(1.5)' : 'brightness(1)',
              }}
              whileHover={{ scaleY: 1.03 }}
              whileTap={{ scaleY: 0.9 }}
            >
              <span className="text-black text-xs font-display opacity-60 writing-mode-vertical" style={{ fontSize: '9px' }}>
                {bar.note}
              </span>
              {hit === idx && (
                <motion.div
                  initial={{ opacity: 1, y: 0, scale: 1 }}
                  animate={{ opacity: 0, y: -40, scale: 1.5 }}
                  transition={{ duration: 0.5 }}
                  className="absolute -top-6 text-lg pointer-events-none"
                  style={{ color: bar.color, textShadow: `0 0 8px ${bar.color}` }}
                >
                  ◈
                </motion.div>
              )}
            </motion.button>
          ))}
        </div>

        {/* Bar labels */}
        <div className="flex justify-center gap-2 px-4">
          {BARS.map((bar, idx) => (
            <div key={idx} className="flex-1 max-w-[56px] text-center text-[8px] font-display opacity-30" style={{ color: bar.color }}>
              {bar.label}
            </div>
          ))}
        </div>

        {/* Message */}
        <AnimatePresence mode="wait">
          {message && (
            <motion.div key={message} initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
              className="border p-3 text-sm text-center font-sans"
              style={{ borderColor: secretFound ? '#39FF14' : '#FFFF00', color: secretFound ? '#39FF14' : '#FFFF00' }}>
              {message}
            </motion.div>
          )}
        </AnimatePresence>

        {secretFound && (
          <div className="text-center text-[#39FF14] font-display text-sm animate-pulse">
            ◉ MEMORY FRAGMENT (2/5) OBTAINED ◉
          </div>
        )}

        {/* Recent sequence */}
        {played.length > 0 && (
          <div className="flex gap-1 justify-center flex-wrap">
            {played.slice(-12).map((idx, i) => (
              <div key={i} className="w-5 h-5 flex items-center justify-center text-xs font-display border"
                style={{ borderColor: BARS[idx].color, color: BARS[idx].color }}>
                {BARS[idx].note}
              </div>
            ))}
          </div>
        )}

        <div className="flex justify-between gap-3">
          <button onClick={endMinigame}
            className="px-4 py-2 border border-white/30 text-white/50 hover:text-white font-display text-xs">
            WALK AWAY
          </button>
          <div className="flex gap-2">
            <button onClick={playDemoMelody}
              className="px-4 py-2 border border-[#FFFF00]/50 text-[#FFFF00]/70 hover:text-[#FFFF00] font-display text-xs">
              ▶ PLAY ECHO
            </button>
            <button onClick={() => setPlayed([])}
              className="px-4 py-2 border border-white/20 text-white/30 hover:text-white font-display text-xs">
              CLEAR
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
