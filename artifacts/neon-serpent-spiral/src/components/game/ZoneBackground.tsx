import React, { useEffect, useState } from 'react';
import { useGameStore } from '../../game/gameState';
import { ZONES } from '../../game/zones';
import { CheckerboardEffect } from '../../effects/CheckerboardEffect';
import { NeonMarble } from '../../effects/NeonMarble';

const HEADER_OFFSET = 'calc(44px + env(safe-area-inset-top) + 12px)';

const ZONE_VISUAL_ELEMENTS: Record<string, React.ReactNode> = {
  "cosmic-bus-stop": (
    <div className="absolute inset-0 pointer-events-none">
      {/* Ground that breathes */}
      <div className="absolute bottom-0 left-0 right-0 h-32 animate-pulse"
        style={{ background: 'linear-gradient(to top, #00FFFF11, transparent)' }} />
      {/* Stars */}
      {[...Array(30)].map((_, i) => (
        <div key={i} className="absolute w-1 h-1 rounded-full animate-pulse"
          style={{ 
            left: `${Math.random() * 100}%`, top: `${Math.random() * 60}%`,
            background: '#00FFFF', animationDelay: `${Math.random() * 3}s`,
            boxShadow: '0 0 4px #00FFFF'
          }} />
      ))}
      {/* Bus sign — below header */}
      <div className="absolute left-8 border-2 border-[#00FFFF] px-4 py-3 bg-black/80 font-display text-xs text-[#00FFFF]"
        style={{ top: HEADER_OFFSET, boxShadow: '0 0 10px #00FFFF44' }}>
        <div>NEXT BUS: EVENTUALLY</div>
        <div className="text-[#00FFFF88] text-[10px] mt-1">Previous: [DATA REDACTED]</div>
      </div>
      {/* Zone label — below header */}
      <div className="absolute left-1/2 -translate-x-1/2 font-display text-center" style={{ top: HEADER_OFFSET }}>
        <div className="text-[#00FFFF] text-2xl md:text-4xl" style={{ textShadow: '0 0 20px #00FFFF' }}>
          ◦ THE BREATHING BUS STOP ◦
        </div>
      </div>
    </div>
  ),
  "neon-desert": (
    <div className="absolute inset-0 pointer-events-none">
      {/* Sand gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-48"
        style={{ background: 'linear-gradient(to top, #FF00FF22, transparent)' }} />
      {/* Monoliths */}
      {[15, 48, 78].map((x, i) => (
        <div key={i} className="absolute"
          style={{ left: `${x}%`, bottom: '25%', width: '12%', height: '45%',
            background: `linear-gradient(to top, #FF00FF44, #00FFFF22)`,
            border: `1px solid ${['#FF00FF', '#00FFFF', '#39FF14'][i]}44`,
            boxShadow: `0 0 20px ${['#FF00FF', '#00FFFF', '#39FF14'][i]}44`
          }} />
      ))}
      {/* Zone label — below header */}
      <div className="absolute left-1/2 -translate-x-1/2 font-display text-center" style={{ top: HEADER_OFFSET }}>
        <div className="text-[#FF00FF] text-2xl md:text-4xl" style={{ textShadow: '0 0 20px #FF00FF' }}>
          ◦ THE NEON MARBLED DESERT ◦
        </div>
      </div>
    </div>
  ),
  "dream-mall": (
    <div className="absolute inset-0 pointer-events-none">
      {/* Floor */}
      <div className="absolute bottom-0 left-0 right-0 h-40"
        style={{ background: 'repeating-linear-gradient(90deg, #FF00FF11 0px, #FF00FF11 40px, transparent 40px, transparent 80px)' }} />
      {/* Storefronts */}
      {[5, 70].map((x, i) => (
        <div key={i} className="absolute border border-[#FF00FF]/40 bg-black/60 px-4 py-3 font-display text-xs"
          style={{ left: `${x}%`, top: '30%', width: '22%',
            color: '#FF00FF', boxShadow: '0 0 10px #FF00FF44', borderColor: '#FF00FF' }}>
          {i === 0 ? 'FEELINGS DEPOT\nEmotions & Accessories' : 'PORTAL EMPORIUM\nDestinations Unknown'}
        </div>
      ))}
      {/* Zone label — below header */}
      <div className="absolute left-1/2 -translate-x-1/2 font-display text-center" style={{ top: HEADER_OFFSET }}>
        <div className="text-[#FF00FF] text-2xl md:text-3xl" style={{ textShadow: '0 0 20px #FF00FF' }}>
          ◦ THE CHECKERBOARD DREAM MALL ◦
        </div>
      </div>
    </div>
  ),
  "space-tv": (
    <div className="absolute inset-0 pointer-events-none">
      {/* Space */}
      {[...Array(40)].map((_, i) => (
        <div key={i} className="absolute w-1 h-1 rounded-full"
          style={{ left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%`,
            background: '#39FF14', opacity: Math.random() * 0.8 + 0.2,
            boxShadow: '0 0 3px #39FF14' }} />
      ))}
      {/* ON AIR light — below header */}
      <div className="absolute right-8 border-2 border-red-500 px-4 py-2 font-display text-xs text-red-500 animate-pulse"
        style={{ top: HEADER_OFFSET, boxShadow: '0 0 15px #ff000066' }}>
        ● ON AIR (40,000 YRS)
      </div>
      {/* Zone label — below header */}
      <div className="absolute left-1/2 -translate-x-1/2 font-display text-center" style={{ top: HEADER_OFFSET }}>
        <div className="text-[#39FF14] text-2xl md:text-3xl" style={{ textShadow: '0 0 20px #39FF14' }}>
          ◦ PIRATE PUBLIC ACCESS TV ◦
        </div>
      </div>
    </div>
  ),
  "ritual-arcade": (
    <div className="absolute inset-0 pointer-events-none">
      {/* Arcade glow */}
      <div className="absolute inset-0 opacity-20"
        style={{ background: 'repeating-linear-gradient(0deg, #39FF1411 0px, transparent 2px, transparent 20px)' }} />
      {/* Score display — below header */}
      <div className="absolute left-1/2 -translate-x-1/2 border border-[#39FF14] px-6 py-2 font-display text-[#39FF14] text-sm whitespace-nowrap"
        style={{ top: HEADER_OFFSET, boxShadow: '0 0 10px #39FF1444' }}>
        HIGH SCORE: ∞ | AURA: SCANNING...
      </div>
      {/* Zone label — below header */}
      <div className="absolute left-1/2 -translate-x-1/2 font-display text-center" style={{ top: HEADER_OFFSET }}>
        <div className="text-[#39FF14] text-2xl md:text-3xl" style={{ textShadow: '0 0 20px #39FF14' }}>
          ◦ THE RITUAL ARCADE ◦
        </div>
      </div>
    </div>
  ),
  "solarpunk-garden": (
    <div className="absolute inset-0 pointer-events-none">
      {/* Garden glow */}
      <div className="absolute bottom-0 left-0 right-0 h-64"
        style={{ background: 'linear-gradient(to top, #39FF1422, transparent)' }} />
      {/* Floating plants */}
      {['🌿', '🌺', '🌱', '✦', '🌸'].map((plant, i) => (
        <div key={i} className="absolute animate-bounce text-2xl"
          style={{ left: `${15 + i * 16}%`, bottom: `${25 + (i % 3) * 10}%`,
            animationDelay: `${i * 0.4}s`, animationDuration: `${2 + i * 0.3}s`,
            filter: 'drop-shadow(0 0 8px #39FF14)' }}>
          {plant}
        </div>
      ))}
      {/* Zone label — below header */}
      <div className="absolute left-1/2 -translate-x-1/2 font-display text-center" style={{ top: HEADER_OFFSET }}>
        <div className="text-[#39FF14] text-2xl md:text-3xl" style={{ textShadow: '0 0 20px #39FF14' }}>
          ◦ THE FLOATING GARDEN ◦
        </div>
      </div>
    </div>
  ),
  "motel-corridor": (
    <div className="absolute inset-0 pointer-events-none">
      {/* Doors */}
      {[15, 32, 50, 68, 84].map((x, i) => {
        const colors = ['#FFD700', '#0080FF', '#888888', '#FF0000', '#39FF14'];
        return (
          <div key={i} className="absolute border-2 flex items-end justify-center pb-2"
            style={{ left: `${x}%`, top: '35%', width: '13%', height: '45%',
              borderColor: colors[i] + '88', boxShadow: `0 0 15px ${colors[i]}44`,
              background: `${colors[i]}11` }}>
            <div className="text-xs font-display" style={{ color: colors[i] + '88' }}>
              {['104', '107', '108', '111', '113'][i]}
            </div>
          </div>
        );
      })}
      {/* Zone label — below header */}
      <div className="absolute left-1/2 -translate-x-1/2 font-display text-center" style={{ top: HEADER_OFFSET }}>
        <div className="text-[#FF6600] text-2xl md:text-3xl" style={{ textShadow: '0 0 20px #FF6600' }}>
          ◦ THE MOTEL OF BROKEN REALITIES ◦
        </div>
      </div>
    </div>
  ),
  "memory-swamp": (
    <div className="absolute inset-0 pointer-events-none">
      {/* Swamp glow */}
      {[...Array(15)].map((_, i) => (
        <div key={i} className="absolute rounded-full animate-pulse"
          style={{ left: `${Math.random() * 100}%`, bottom: `${Math.random() * 40}%`,
            width: `${10 + Math.random() * 20}px`, height: `${10 + Math.random() * 20}px`,
            background: '#0080FF', opacity: 0.3 + Math.random() * 0.4,
            boxShadow: '0 0 15px #0080FF', animationDelay: `${Math.random() * 3}s` }} />
      ))}
      {/* Zone label — below header */}
      <div className="absolute left-1/2 -translate-x-1/2 font-display text-center" style={{ top: HEADER_OFFSET }}>
        <div className="text-[#0080FF] text-xl md:text-2xl" style={{ textShadow: '0 0 20px #0080FF' }}>
          ◦ PHOSPHORESCENT MEMORY SWAMP ◦
        </div>
      </div>
    </div>
  ),
  "digital-temple": (
    <div className="absolute inset-0 pointer-events-none">
      {/* Sacred geometry lines */}
      <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 100 100" preserveAspectRatio="none">
        {[...Array(8)].map((_, i) => (
          <line key={i} x1="50" y1="50"
            x2={50 + Math.cos(i * Math.PI / 4) * 60}
            y2={50 + Math.sin(i * Math.PI / 4) * 60}
            stroke="#FFFF00" strokeWidth="0.2" />
        ))}
        <circle cx="50" cy="50" r="20" fill="none" stroke="#FF00FF" strokeWidth="0.2" />
        <circle cx="50" cy="50" r="35" fill="none" stroke="#FFFF00" strokeWidth="0.15" />
      </svg>
      {/* Zone label — below header */}
      <div className="absolute left-1/2 -translate-x-1/2 font-display text-center" style={{ top: HEADER_OFFSET }}>
        <div className="text-[#FFFF00] text-2xl md:text-3xl" style={{ textShadow: '0 0 20px #FFFF00' }}>
          ◦ THE DIGITAL TEMPLE ◦
        </div>
      </div>
    </div>
  ),
  "cosmic-diner": (
    <div className="absolute inset-0 pointer-events-none">
      {/* Diner glow */}
      <div className="absolute bottom-0 left-0 right-0 h-48"
        style={{ background: 'linear-gradient(to top, #FF660022, transparent)' }} />
      {/* Stars at the edge */}
      {[...Array(50)].map((_, i) => (
        <div key={i} className="absolute rounded-full"
          style={{ left: `${Math.random() * 100}%`, top: `${Math.random() * 70}%`,
            width: '2px', height: '2px',
            background: i % 3 === 0 ? '#FF6600' : '#FFFFFF',
            opacity: 0.5 + Math.random() * 0.5 }} />
      ))}
      {/* Counter element */}
      <div className="absolute bottom-1/4 left-1/2 -translate-x-1/2 border border-[#FF6600]/40 px-8 py-2 font-display text-[#FF6600] text-xs"
        style={{ boxShadow: '0 0 10px #FF660044' }}>
        ∞ COFFEE ◦ SYMBOLIC PIE ◦ GOOD CONVERSATION
      </div>
      {/* Zone label — below header */}
      <div className="absolute left-1/2 -translate-x-1/2 font-display text-center" style={{ top: HEADER_OFFSET }}>
        <div className="text-[#FF6600] text-2xl md:text-4xl" style={{ textShadow: '0 0 20px #FF6600' }}>
          ◦ THE DINER AT THE EDGE ◦
        </div>
      </div>
    </div>
  )
};

export const ZoneBackground = () => {
  const currentZone = useGameStore((s) => s.currentZone);
  const zone = ZONES[currentZone];
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(false);
    const t = setTimeout(() => setMounted(true), 50);
    return () => clearTimeout(t);
  }, [currentZone]);

  if (!zone) return <div className="fixed inset-0 bg-black" />;

  return (
    <div 
      className="fixed inset-0 z-0 transition-opacity duration-700"
      style={{ opacity: mounted ? 1 : 0 }}
    >
      {/* Background effect layer */}
      {zone.effectType === 'checkerboard' && (
        <CheckerboardEffect color1={zone.effectColors[0]} color2={zone.effectColors[1]} />
      )}
      {zone.effectType === 'marble' && (
        <NeonMarble color1={zone.effectColors[0]} color2={zone.effectColors[1]} />
      )}
      {zone.effectType === 'void' && (
        <div 
          className="w-full h-full"
          style={{ background: `radial-gradient(ellipse at 50% 70%, ${zone.effectColors[1]}22 0%, ${zone.effectColors[0]} 70%)` }}
        />
      )}
      
      {/* Zone-specific visual elements */}
      {ZONE_VISUAL_ELEMENTS[currentZone]}
    </div>
  );
};
