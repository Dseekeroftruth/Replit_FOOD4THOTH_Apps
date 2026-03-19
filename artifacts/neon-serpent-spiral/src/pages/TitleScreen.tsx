import React, { useEffect, useRef, useState } from 'react';
import { useGameStore } from '../game/gameState';
import { initAudio } from '../audio/audioEngine';
import { ScanlineOverlay } from '../effects/ScanlineOverlay';
import { motion, AnimatePresence } from 'framer-motion';

// Animated psychedelic title background using canvas
const TitleBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const tRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const COLORS = ['#FF00FF', '#00FFFF', '#39FF14', '#FFFF00', '#FF6600', '#0080FF'];

    const draw = () => {
      const { width, height } = canvas;
      tRef.current += 0.008;
      const t = tRef.current;

      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, width, height);

      // Checkerboard base layer
      const size = 40 + Math.sin(t * 0.3) * 10;
      const cols = Math.ceil(width / size) + 2;
      const rows = Math.ceil(height / size) + 2;
      const offsetX = (Math.sin(t * 0.2) * size * 0.5);
      const offsetY = (Math.cos(t * 0.15) * size * 0.3);

      ctx.save();
      ctx.globalAlpha = 0.07;
      for (let row = -1; row < rows; row++) {
        for (let col = -1; col < cols; col++) {
          if ((row + col) % 2 === 0) {
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(
              col * size + offsetX,
              row * size + offsetY,
              size, size
            );
          }
        }
      }
      ctx.restore();

      // Neon marble swirls
      const numSwirls = 5;
      for (let i = 0; i < numSwirls; i++) {
        const angle = (i / numSwirls) * Math.PI * 2 + t * (0.1 + i * 0.05);
        const radius = Math.min(width, height) * (0.2 + Math.sin(t * 0.2 + i) * 0.1);
        const cx = width / 2 + Math.cos(angle) * radius * 0.5;
        const cy = height / 2 + Math.sin(angle * 0.7) * radius * 0.5;
        const r = radius * (0.3 + Math.sin(t + i) * 0.1);

        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
        grad.addColorStop(0, COLORS[i % COLORS.length] + '22');
        grad.addColorStop(0.5, COLORS[(i + 2) % COLORS.length] + '11');
        grad.addColorStop(1, 'transparent');

        ctx.save();
        ctx.globalAlpha = 0.6;
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Spiral lines emanating from center
      ctx.save();
      ctx.globalAlpha = 0.15;
      for (let i = 0; i < 8; i++) {
        const startAngle = (i / 8) * Math.PI * 2 + t * 0.05;
        ctx.strokeStyle = COLORS[i % COLORS.length];
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let r = 0; r < Math.min(width, height) * 0.6; r += 2) {
          const angle = startAngle + r * 0.015 + Math.sin(t + r * 0.01) * 0.3;
          const x = width / 2 + Math.cos(angle) * r;
          const y = height / 2 + Math.sin(angle) * r;
          r === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      ctx.restore();

      // Floating particles
      ctx.save();
      for (let i = 0; i < 60; i++) {
        const seed = i * 127.1;
        const px = (Math.sin(seed + t * 0.2) * 0.5 + 0.5) * width;
        const py = (Math.cos(seed * 1.3 + t * 0.15) * 0.5 + 0.5) * height;
        const size2 = 1 + Math.sin(seed + t) * 0.5;
        ctx.globalAlpha = 0.3 + Math.sin(seed + t * 1.5) * 0.2;
        ctx.fillStyle = COLORS[i % COLORS.length];
        ctx.shadowColor = COLORS[i % COLORS.length];
        ctx.shadowBlur = 4;
        ctx.fillRect(px, py, size2, size2);
      }
      ctx.shadowBlur = 0;
      ctx.restore();

      animRef.current = requestAnimationFrame(draw);
    };

    animRef.current = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ opacity: 0.9 }}
    />
  );
};

const CREDITS = [
  "A MASSIVE PSYCHEDELIC ADVENTURE",
  "10 EXPLORABLE ZONES",
  "10 ORIGINAL CHARACTERS",
  "6 BRANCHING ENDINGS",
  "5 MINI-GAMES",
  "∞ SECRETS",
];

export const TitleScreen = () => {
  const { setPhase, resetGame, karma, visitedZones } = useGameStore();
  const [creditIdx, setCreditIdx] = useState(0);
  const [showSecretMenu, setShowSecretMenu] = useState(false);
  const [clickCount, setClickCount] = useState(0);
  const hasSave = visitedZones.length > 0;

  useEffect(() => {
    const t = setInterval(() => setCreditIdx(i => (i + 1) % CREDITS.length), 2500);
    return () => clearInterval(t);
  }, []);

  const handleStart = () => {
    initAudio();
    resetGame();
    setPhase('exploration');
  };

  const handleContinue = () => {
    initAudio();
    setPhase('exploration');
  };

  const handleLogoClick = () => {
    const next = clickCount + 1;
    setClickCount(next);
    if (next >= 5) {
      setShowSecretMenu(true);
      setClickCount(0);
    }
  };

  return (
    <div className="relative min-h-screen w-full bg-black flex flex-col items-center justify-center p-4 overflow-hidden">
      {/* Animated background */}
      <TitleBackground />
      <ScanlineOverlay />

      {/* Main content */}
      <div className="relative z-10 text-center flex flex-col items-center gap-6 max-w-lg w-full">

        {/* Logo */}
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          onClick={handleLogoClick}
          className="cursor-pointer"
        >
          <img
            src={`${import.meta.env.BASE_URL}images/logo.png`}
            alt="The Neon Serpent Spiral"
            className="h-auto"
            style={{
              width: 'clamp(180px, 40vw, 280px)',
              filter: 'drop-shadow(0 0 20px #FF00FF) drop-shadow(0 0 40px #00FFFF88)',
            }}
          />
          {clickCount > 0 && clickCount < 5 && (
            <div className="text-xs text-white/20 font-display mt-1">
              {5 - clickCount} more...
            </div>
          )}
        </motion.div>

        {/* Title */}
        <div>
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-display leading-tight"
            style={{
              background: 'linear-gradient(90deg, #FF00FF, #00FFFF, #39FF14, #FF00FF)',
              backgroundSize: '200% auto',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              animation: 'shimmer 3s linear infinite',
              filter: 'drop-shadow(0 0 10px #FF00FF88)'
            }}>
            THE NEON SERPENT SPIRAL
          </h1>
          <p className="text-[#00FFFF] text-sm sm:text-base font-sans tracking-widest mt-3"
            style={{ textShadow: '0 0 8px #00FFFF' }}>
            A CULT-CLASSIC BROWSER MYSTERY FOR DEJAHN
          </p>
        </div>

        {/* Rotating credits */}
        <AnimatePresence mode="wait">
          <motion.div
            key={creditIdx}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            className="text-xs font-display tracking-widest text-white/30"
          >
            {CREDITS[creditIdx]}
          </motion.div>
        </AnimatePresence>

        {/* Buttons */}
        <div className="flex flex-col gap-3 w-full max-w-xs">
          <motion.button
            onClick={handleStart}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="relative px-8 py-4 bg-black border-2 border-[#39FF14] text-[#39FF14] font-display text-xl group"
            style={{ boxShadow: '0 0 15px #39FF1466' }}
          >
            <span className="absolute left-3 opacity-0 group-hover:opacity-100 transition-opacity text-[#39FF14]">▶</span>
            START JOURNEY
          </motion.button>

          {hasSave && (
            <motion.button
              onClick={handleContinue}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="px-8 py-4 bg-black border-2 border-[#00FFFF]/60 text-[#00FFFF]/80 font-display text-lg hover:border-[#00FFFF] hover:text-[#00FFFF] transition-all group relative"
            >
              <span className="absolute left-3 opacity-0 group-hover:opacity-100 transition-opacity">▶</span>
              CONTINUE
              <span className="text-xs ml-2 opacity-50">({visitedZones.length} zones visited)</span>
            </motion.button>
          )}

          {!hasSave && (
            <button
              onClick={handleContinue}
              className="px-8 py-4 bg-black border-2 border-white/20 text-white/30 font-display text-lg cursor-not-allowed"
              disabled
            >
              CONTINUE (NO SAVE)
            </button>
          )}
        </div>

        {/* Secret menu */}
        <AnimatePresence>
          {showSecretMenu && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="border border-[#FF00FF] p-4 bg-black/90 w-full max-w-xs text-center"
              style={{ boxShadow: '0 0 20px #FF00FF66' }}
            >
              <div className="font-display text-[#FF00FF] text-sm mb-3">◈ SECRET MENU ◈</div>
              <div className="flex flex-col gap-2">
                <button
                  onClick={() => { initAudio(); resetGame(); setPhase('exploration'); setShowSecretMenu(false); }}
                  className="text-xs font-display text-[#FF00FF]/70 hover:text-[#FF00FF] py-1"
                >
                  NEW GAME (MAX WEIRDNESS)
                </button>
                <button
                  onClick={() => { useGameStore.getState().triggerEnding('weird-goes-pro'); setShowSecretMenu(false); }}
                  className="text-xs font-display text-[#FF6600]/70 hover:text-[#FF6600] py-1"
                >
                  VIEW ALL ENDINGS
                </button>
                <p className="text-xs text-white/20 font-sans mt-2">
                  You found the secret menu. The Spiral expected this.
                </p>
              </div>
              <button onClick={() => setShowSecretMenu(false)}
                className="text-xs text-white/20 mt-2 hover:text-white/50">CLOSE</button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer */}
        <div className="text-white/10 text-xs font-sans">
          FOOD4THOTH INTERACTIVE DIVISION ◦ WHEN THE GOING GETS WEIRD, THE WEIRD GO PRO
        </div>
      </div>

      <style>{`
        @keyframes shimmer {
          0% { background-position: 0% 50%; }
          100% { background-position: 200% 50%; }
        }
      `}</style>
    </div>
  );
};
