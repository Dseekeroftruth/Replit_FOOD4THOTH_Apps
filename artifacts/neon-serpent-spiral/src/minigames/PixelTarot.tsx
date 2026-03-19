import React, { useState } from 'react';
import { useGameStore } from '../game/gameState';
import { motion, AnimatePresence } from 'framer-motion';
import { playBloop, playGlitch } from '../audio/audioEngine';

const CARDS = [
  { 
    id: "tarot-the-weird",
    name: "THE WEIRD", 
    symbol: "∞",
    color: "#FF00FF",
    tagline: "THE SIGNAL IS THE STRANGE",
    description: "A figure made of pure signal, broadcasting outward in all directions. This is the card of creative power. The weird thing you're building is the point. The weird thing IS the point.",
    effect: (s: any) => { s.addWeirdness(5); s.addItem('tarot-the-weird'); s.setFlag('drew_the_weird', true); }
  },
  { 
    id: "tarot-the-glitch",
    name: "THE GLITCH", 
    symbol: "◈",
    color: "#39FF14",
    tagline: "CORRUPTED DATA, STILL BEAUTIFUL",
    description: "A figure made of corrupted data, still absolutely beautiful. The glitch is not the failure — the glitch is the texture. It means your path has more dimension than most.",
    effect: (s: any) => { s.addChaos(10); s.addItem('tarot-the-glitch'); }
  },
  { 
    id: "tarot-the-community",
    name: "THE COMMUNITY", 
    symbol: "⬡",
    color: "#39FF14",
    tagline: "SUSPENDED OVER NOTHING, TOGETHER",
    description: "Forty figures in neon colors, suspended over the void together. They chose to be here. The community is always built over nothing at first. That's the whole trick.",
    effect: (s: any) => { s.addKarma(5); s.addItem('tarot-the-community'); }
  },
  { 
    id: "tarot-the-void",
    name: "THE VOID", 
    symbol: "○",
    color: "#0080FF",
    tagline: "POTENTIAL WITHOUT DIRECTION",
    description: "Just darkness. But the darkness is listening. The Void is the space before creation. It waits for you to fill it. The void is patient. You are less patient. Begin anyway.",
    effect: (s: any) => { s.addWeirdness(7); s.addItem('tarot-the-void'); }
  },
  { 
    id: "tarot-the-fool",
    name: "THE FOOL", 
    symbol: "✦",
    color: "#00FFFF",
    tagline: "WILLING TO GO WITHOUT KNOWING",
    description: "A traveler at the edge of something enormous, about to step into it. The Fool doesn't mean foolish — it means willing. Willing to go. Willing to not know where it goes. Willing to begin.",
    effect: (s: any) => { s.addKarma(3); s.addWeirdness(3); s.addItem('tarot-the-fool'); }
  },
  { 
    id: "tarot-the-trickster",
    name: "THE TRICKSTER", 
    symbol: "⟳",
    color: "#FF6600",
    tagline: "CHAOS IN A USEFUL DIRECTION",
    description: "A figure in seventeen colors, making the chaos move. The Trickster doesn't destroy systems — the Trickster shows you which systems are worth keeping and which are just... habit.",
    effect: (s: any) => { s.addChaos(5); s.addKarma(3); s.addItem('tarot-the-trickster'); }
  },
  { 
    id: "tarot-the-spiral",
    name: "THE SPIRAL", 
    symbol: "◎",
    color: "#FF00FF",
    tagline: "YOU ARE EXACTLY WHERE YOU SHOULD BE",
    description: "The Neon Serpent itself, consuming itself joyfully, going somewhere new each time. The meta card. You are exactly where you're supposed to be in the Spiral. This is less circular than it sounds.",
    effect: (s: any) => { s.addWeirdness(3); s.addKarma(3); s.addItem('tarot-the-spiral'); }
  },
  { 
    id: "tarot-the-signal",
    name: "THE SIGNAL", 
    symbol: "◁▷",
    color: "#FFFF00",
    tagline: "REACHING FURTHER THAN YOU THINK",
    description: "A broadcast reaching everywhere. Work that reaches further than its creator believes it does. This is the card for: the thing you made that you thought went out into nothing. It did not go into nothing.",
    effect: (s: any) => { s.addKarma(4); s.addItem('tarot-the-signal'); }
  },
  { 
    id: "tarot-the-seed",
    name: "THE SEED", 
    symbol: "◆",
    color: "#39FF14",
    tagline: "SOMETHING ABOUT TO BECOME",
    description: "Something small with seventeen futures in it. This card means: begin. Plant the thing. The seed doesn't know it will become a tree. That's not its job. Its job is to be planted.",
    effect: (s: any) => { s.addKarma(3); s.addWeirdness(2); s.addItem('tarot-the-seed'); }
  },
  { 
    id: "tarot-the-bittersweet",
    name: "THE BITTERSWEET", 
    symbol: "◑",
    color: "#0080FF",
    tagline: "THE WHOLE PICTURE",
    description: "A figure leaving somewhere wonderful, because it's time. This card does not mean loss — it means: you are honest enough to see the complete shape of things. That honesty opens doors the optimistic miss.",
    effect: (s: any) => { s.addKarma(2); s.addWeirdness(2); s.addItem('tarot-the-bittersweet'); }
  },
];

export const PixelTarot = () => {
  const state = useGameStore();
  const { endMinigame } = state;
  const [drawnIndex, setDrawnIndex] = useState<number | null>(null);
  const [isFlipping, setIsFlipping] = useState(false);
  const [hasDrawn, setHasDrawn] = useState(false);

  const drawCard = () => {
    if (hasDrawn) return;
    setIsFlipping(true);
    playBloop();
    setTimeout(() => {
      // Check if player already has THE WEIRD card; weight toward it if not
      const alreadyHasWeird = state.inventory.includes('tarot-the-weird');
      let idx: number;
      if (!alreadyHasWeird && Math.random() < 0.15) {
        idx = 0; // THE WEIRD with 15% bonus chance
      } else {
        idx = Math.floor(Math.random() * CARDS.length);
      }
      setDrawnIndex(idx);
      CARDS[idx].effect(state);
      state.setFlag('won_slots', true);
      setHasDrawn(true);
      setIsFlipping(false);
      playBloop();
    }, 800);
  };

  const card = drawnIndex !== null ? CARDS[drawnIndex] : null;

  return (
    <div className="fixed inset-0 z-[60] bg-black/95 flex flex-col items-center justify-center p-4">
      {/* Background effect */}
      <div className="absolute inset-0 opacity-20">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              color: ['#FF00FF', '#00FFFF', '#39FF14', '#FFFF00'][i % 4],
              fontSize: '12px',
              fontFamily: 'monospace',
              animationDelay: `${Math.random() * 3}s`
            }}
          >
            ✦
          </div>
        ))}
      </div>

      <div className="relative z-10 flex flex-col items-center gap-8 w-full max-w-lg">
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-display text-[#FF6600] mb-2"
            style={{ textShadow: '0 0 20px #FF6600' }}>
            COSMIC TAROT
          </h2>
          <p className="text-sm text-white/50 font-sans tracking-widest">LOCO'S PHILOSOPHICAL DRAW</p>
        </div>

        <AnimatePresence mode="wait">
          {!hasDrawn && !isFlipping ? (
            <motion.button
              key="draw-btn"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              onClick={drawCard}
              className="relative cursor-pointer group"
              style={{ width: 176, height: 288 }}
              whileHover={{ scale: 1.05, y: -4 }}
              whileTap={{ scale: 0.95 }}
            >
              {/* Tarot card back image */}
              <img
                src={`${import.meta.env.BASE_URL}images/tarot-back.png`}
                alt="Draw a card"
                className="w-full h-full object-cover rounded-sm"
                style={{ boxShadow: '0 0 30px #FF00FF88, 0 0 60px #00FFFF44' }}
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 flex flex-col items-center justify-end pb-6 opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.8) 40%, transparent)' }}>
                <span className="text-white font-display text-sm tracking-widest"
                  style={{ textShadow: '0 0 10px #FF00FF' }}>
                  ▼ DRAW CARD
                </span>
              </div>
              <div className="absolute -inset-1 border border-[#FF00FF]/40 animate-pulse rounded-sm" />
            </motion.button>
          ) : isFlipping ? (
            <motion.div
              key="flip"
              animate={{ rotateY: [0, 90, 0], scale: [1, 1.1, 1] }}
              transition={{ duration: 0.8 }}
              className="overflow-hidden rounded-sm"
              style={{ width: 176, height: 288, boxShadow: '0 0 40px #FF00FF88' }}
            >
              <img
                src={`${import.meta.env.BASE_URL}images/tarot-back.png`}
                alt="Flipping..."
                className="w-full h-full object-cover"
              />
            </motion.div>
          ) : card ? (
            <motion.div
              key="card-reveal"
              initial={{ opacity: 0, scale: 0, rotateY: -180 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              transition={{ type: "spring", damping: 15 }}
              className="w-60 border-4 flex flex-col items-center p-6 gap-4"
              style={{ 
                borderColor: card.color, 
                boxShadow: `0 0 40px ${card.color}88`,
                background: `radial-gradient(circle, ${card.color}11, #000000)`
              }}
            >
              <div className="text-5xl" style={{ color: card.color, textShadow: `0 0 20px ${card.color}` }}>
                {card.symbol}
              </div>
              <h3 className="text-xl font-display text-center" style={{ color: card.color }}>
                {card.name}
              </h3>
              <p className="text-xs tracking-widest text-center" style={{ color: card.color + '99' }}>
                {card.tagline}
              </p>
              <div className="w-full h-px" style={{ background: card.color + '44' }} />
              <p className="text-sm text-white/80 text-center leading-relaxed font-sans">
                {card.description}
              </p>
            </motion.div>
          ) : null}
        </AnimatePresence>

        <button 
          onClick={endMinigame}
          className="px-8 py-3 border-2 border-white/30 text-white/70 hover:border-white hover:text-white transition-all font-display text-sm"
        >
          LEAVE THE TABLE
        </button>
      </div>
    </div>
  );
};
