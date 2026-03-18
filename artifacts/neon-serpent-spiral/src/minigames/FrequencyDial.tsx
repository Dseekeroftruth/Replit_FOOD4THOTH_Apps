import React, { useState, useEffect, useRef } from 'react';
import { useGameStore } from '../game/gameState';
import { playNote, playBloop } from '../audio/audioEngine';
import { motion } from 'framer-motion';

// Target: BASS=73, MID=28, COSMIC=88 (within tolerance of ±7)
const TARGET = { bass: 73, mid: 28, cosmic: 88 };
const TOLERANCE = 7;

const Oscilloscope = ({ f1, f2, f3 }: { f1: number; f2: number; f3: number }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const tRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const draw = () => {
      const { width, height } = canvas;
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, width, height);

      // Grid lines
      ctx.strokeStyle = '#002200';
      ctx.lineWidth = 1;
      for (let x = 0; x < width; x += 40) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, height); ctx.stroke(); }
      for (let y = 0; y < height; y += 20) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(width, y); ctx.stroke(); }

      tRef.current += 0.05;
      const t = tRef.current;

      // Draw three waves
      const waves = [
        { color: '#FF00FF', freq: f1 / 100 * 3 + 0.5, amp: 0.3 },
        { color: '#00FFFF', freq: f2 / 100 * 2 + 0.3, amp: 0.25 },
        { color: '#39FF14', freq: f3 / 100 * 4 + 0.8, amp: 0.2 },
      ];

      waves.forEach(wave => {
        ctx.strokeStyle = wave.color;
        ctx.lineWidth = 2;
        ctx.shadowColor = wave.color;
        ctx.shadowBlur = 6;
        ctx.beginPath();
        for (let x = 0; x < width; x++) {
          const y = height / 2 + Math.sin((x / width) * Math.PI * 4 * wave.freq + t) * height * wave.amp
            + Math.sin((x / width) * Math.PI * 2 * wave.freq * 1.3 + t * 0.7) * height * wave.amp * 0.5;
          x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.shadowBlur = 0;
      });

      // Composite signal when close to target
      const allClose = Math.abs(f1 - TARGET.bass) < TOLERANCE && Math.abs(f2 - TARGET.mid) < TOLERANCE && Math.abs(f3 - TARGET.cosmic) < TOLERANCE;
      if (allClose) {
        ctx.strokeStyle = '#FFFF00';
        ctx.lineWidth = 2;
        ctx.shadowColor = '#FFFF00';
        ctx.shadowBlur = 15;
        ctx.beginPath();
        for (let x = 0; x < width; x++) {
          const y = height / 2 + Math.sin((x / width) * Math.PI * 8 + t * 2) * height * 0.15;
          x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.shadowBlur = 0;
      }

      animRef.current = requestAnimationFrame(draw);
    };

    animRef.current = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(animRef.current);
  }, [f1, f2, f3]);

  return <canvas ref={canvasRef} width={520} height={120} className="w-full" style={{ imageRendering: 'pixelated' }} />;
};

const getDist = (bass: number, mid: number, cosmic: number) => {
  const d = Math.sqrt(
    Math.pow(bass - TARGET.bass, 2) +
    Math.pow(mid - TARGET.mid, 2) +
    Math.pow(cosmic - TARGET.cosmic, 2)
  );
  return Math.max(0, 100 - Math.round(d / 1.2));
};

export const FrequencyDial = () => {
  const { endMinigame, addWeirdness, addItem, setFlag, flags } = useGameStore();
  const [f1, setF1] = useState(50);
  const [f2, setF2] = useState(50);
  const [f3, setF3] = useState(50);
  const [locked, setLocked] = useState(!!flags['radio_tuned']);
  const [signal, setSignal] = useState('');

  const resonance = getDist(f1, f2, f3);

  useEffect(() => {
    // Emit tone as sliders move
    const freq = 80 + (f1 / 100) * 200 + (f2 / 100) * 100;
    // Only play on interaction - handled by onChange
  }, [f1, f2, f3]);

  const handleSlider = (setter: (v: number) => void, v: number) => {
    setter(v);
    playNote(80 + v * 3);
  };

  const lockSignal = () => {
    if (resonance >= 85) {
      setLocked(true);
      setFlag('radio_tuned', true);
      addWeirdness(3);
      addItem('frequency-crystal');
      setSignal('▽△ SIGNAL LOCKED ▽△ THE VOID SPEAKS IN CRYSTALLINE FREQUENCIES. A crystal condenses from the interference pattern and falls into your hand.');
      playNote(110);
      setTimeout(() => playNote(165), 200);
      setTimeout(() => playNote(220), 400);
    } else if (resonance >= 60) {
      setSignal(`PARTIAL LOCK (${resonance}% resonance). Something stirs but doesn't commit. Like a universe that's thinking about it.`);
      playNote(80);
    } else {
      setSignal(`STATIC NOISE (${resonance}% resonance). The signal is out there. You are not in there yet. Try different frequencies.`);
    }
  };

  const signalColor = resonance >= 85 ? '#39FF14' : resonance >= 60 ? '#FFFF00' : resonance >= 30 ? '#FF6600' : '#FF0000';

  return (
    <div className="fixed inset-0 z-[60] bg-black/95 flex flex-col items-center justify-center p-4">
      <div className="border-4 border-[#39FF14] bg-black w-full max-w-xl p-5 flex flex-col gap-4"
        style={{ boxShadow: '0 0 30px #39FF1466' }}>

        <div className="text-center">
          <h2 className="text-2xl font-display text-[#39FF14] mb-1" style={{ textShadow: '0 0 15px #39FF14' }}>
            VOID FREQUENCY TUNER
          </h2>
          <p className="text-xs text-white/40 font-sans">Tune three resonance bands to lock the cosmic signal</p>
        </div>

        {/* Oscilloscope */}
        <div className="border border-[#39FF14]/40 bg-black overflow-hidden">
          <Oscilloscope f1={f1} f2={f2} f3={f3} />
        </div>

        {/* Signal strength */}
        <div className="flex items-center gap-3">
          <span className="text-xs font-display text-white/40">RESONANCE:</span>
          <div className="flex-1 h-3 bg-white/10 rounded-sm overflow-hidden">
            <motion.div className="h-full rounded-sm" animate={{ width: `${resonance}%` }}
              style={{ backgroundColor: signalColor, boxShadow: `0 0 8px ${signalColor}` }} />
          </div>
          <span className="text-sm font-display w-10 text-right" style={{ color: signalColor }}>{resonance}%</span>
        </div>

        {/* Sliders */}
        {[
          { label: 'BASS RESONANCE', val: f1, set: (v: number) => handleSlider(setF1, v), color: '#FF00FF' },
          { label: 'MID VOID', val: f2, set: (v: number) => handleSlider(setF2, v), color: '#00FFFF' },
          { label: 'COSMIC STATIC', val: f3, set: (v: number) => handleSlider(setF3, v), color: '#FFFF00' },
        ].map(({ label, val, set, color }) => (
          <div key={label}>
            <div className="flex justify-between mb-1">
              <label className="text-sm font-display" style={{ color }}>{label}</label>
              <span className="text-xs font-display opacity-50" style={{ color }}>{val}</span>
            </div>
            <input type="range" min="0" max="100" value={val}
              onChange={e => set(+e.target.value)}
              className="w-full h-2 appearance-none bg-white/10 rounded cursor-pointer"
              style={{ accentColor: color }} />
          </div>
        ))}

        {/* Message */}
        {signal && (
          <div className="border p-3 text-sm font-sans text-center" style={{ borderColor: signalColor + '60', color: signalColor }}>
            {signal}
          </div>
        )}

        {locked && (
          <div className="text-center text-[#39FF14] font-display text-sm animate-pulse">
            ◉ FREQUENCY CRYSTAL OBTAINED ◉
          </div>
        )}

        <div className="flex justify-between gap-3">
          <button onClick={endMinigame}
            className="px-4 py-2 border border-white/30 text-white/50 hover:text-white font-display text-xs">
            POWER OFF
          </button>
          {!locked ? (
            <button onClick={lockSignal}
              className="px-6 py-2 font-display text-sm text-black transition-all"
              style={{ backgroundColor: signalColor, boxShadow: `0 0 15px ${signalColor}66` }}>
              LOCK SIGNAL
            </button>
          ) : (
            <button onClick={endMinigame}
              className="px-6 py-2 bg-[#39FF14] text-black font-display text-sm">
              TAKE CRYSTAL & LEAVE
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
