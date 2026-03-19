import React, { useEffect, useState } from 'react';
import { useGameStore } from '../../game/gameState';
import { ZONES } from '../../game/zones';
import { CheckerboardEffect } from '../../effects/CheckerboardEffect';
import { NeonMarble } from '../../effects/NeonMarble';

const NPC_BG_COLORS: Record<string, string> = {
  'zephyr': '#00FFFF', 'loco': '#FF6600', 'glitch': '#39FF14',
  'vyrex': '#FF00FF', 'moxie': '#0080FF', 'crunch': '#FF6600',
  'bloom': '#39FF14', 'zax': '#0080FF', 'oracle': '#FFFF00',
  'oracle-9': '#FFFF00', 'madame-neon': '#FF6600',
};

const NPC_BG_POS: Record<string, { top?: string; bottom?: string; left?: string; right?: string }> = {
  'zephyr':      { top: '8%',  right: '4%' },
  'loco':        { top: '8%',  left:  '4%' },
  'moxie':       { top: '8%',  right: '4%' },
  'glitch':      { top: '8%',  left:  '4%' },
  'vyrex':       { top: '6%',  right: '3%' },
  'bloom':       { top: '8%',  left:  '4%' },
  'crunch':      { top: '8%',  right: '4%' },
  'zax':         { top: '8%',  left:  '4%' },
  'oracle':      { top: '6%',  right: '3%' },
  'oracle-9':    { top: '6%',  right: '3%' },
  'madame-neon': { top: '8%',  right: '4%' },
};

const SVGPlant = ({ x, y, type, color = '#39FF14', delay = '0s', dur = '2s' }: { x: string; y: string; type: 'fern' | 'flower' | 'vine' | 'leaf' | 'sprout'; color?: string; delay?: string; dur?: string }) => {
  if (type === 'fern') return (
    <div className="absolute animate-bounce" style={{ left: x, bottom: y, animationDelay: delay, animationDuration: dur }}>
      <svg width="28" height="32" viewBox="0 0 28 32" fill="none" style={{ filter: `drop-shadow(0 0 6px ${color})` }}>
        <line x1="14" y1="32" x2="14" y2="10" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
        <path d="M14 20 Q10 16 6 18 Q8 22 14 22" fill={color} opacity="0.5" />
        <path d="M14 16 Q18 12 22 14 Q20 18 14 18" fill={color} opacity="0.5" />
        <path d="M14 12 Q11 8 8 10 Q10 14 14 14" fill={color} opacity="0.4" />
        <path d="M14 25 Q11 23 8 25 Q10 29 14 27" fill={color} opacity="0.35" />
      </svg>
    </div>
  );
  if (type === 'flower') return (
    <div className="absolute animate-bounce" style={{ left: x, bottom: y, animationDelay: delay, animationDuration: dur }}>
      <svg width="24" height="30" viewBox="0 0 24 30" fill="none" style={{ filter: `drop-shadow(0 0 7px ${color})` }}>
        <line x1="12" y1="30" x2="12" y2="12" stroke="#39FF14" strokeWidth="1.5" />
        {[0,60,120,180,240,300].map(a => {
          const rad = a * Math.PI / 180;
          return <ellipse key={a} cx={12 + Math.cos(rad) * 5} cy={12 + Math.sin(rad) * 5} rx="3" ry="4.5" fill={color} opacity="0.6" transform={`rotate(${a} ${12 + Math.cos(rad) * 5} ${12 + Math.sin(rad) * 5})`} />;
        })}
        <circle cx="12" cy="12" r="3.5" fill="#FFFF00" opacity="0.8" />
      </svg>
    </div>
  );
  if (type === 'sprout') return (
    <div className="absolute animate-bounce" style={{ left: x, bottom: y, animationDelay: delay, animationDuration: dur }}>
      <svg width="20" height="26" viewBox="0 0 20 26" fill="none" style={{ filter: `drop-shadow(0 0 5px ${color})` }}>
        <line x1="10" y1="26" x2="10" y2="14" stroke={color} strokeWidth="1.5" />
        <path d="M10 18 Q6 14 4 16 Q6 22 10 20" fill={color} opacity="0.55" />
        <path d="M10 14 Q14 10 16 12 Q14 18 10 16" fill={color} opacity="0.55" />
        <ellipse cx="10" cy="12" rx="4" ry="5" fill={color} opacity="0.45" />
        <circle cx="10" cy="9" r="2" fill="#FFFF00" opacity="0.6" />
      </svg>
    </div>
  );
  if (type === 'vine') return (
    <div className="absolute" style={{ left: x, bottom: y }}>
      <svg width="18" height="40" viewBox="0 0 18 40" fill="none" style={{ filter: `drop-shadow(0 0 5px ${color})` }}>
        <path d="M9 40 Q7 32 9 24 Q11 16 9 8 Q8 4 9 0" stroke={color} strokeWidth="1.2" fill="none" />
        {[0,1,2,3].map(i => (
          <ellipse key={i} cx={i % 2 === 0 ? 5 : 13} cy={8 + i * 9} rx="4" ry="3" fill={color} opacity="0.4" />
        ))}
      </svg>
    </div>
  );
  return (
    <div className="absolute animate-bounce" style={{ left: x, bottom: y, animationDelay: delay, animationDuration: dur }}>
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" style={{ filter: `drop-shadow(0 0 5px ${color})` }}>
        <path d="M11 2 Q15 8 11 11 Q7 8 11 2 Z" fill={color} opacity="0.6" />
        <path d="M3 8 Q8 10 11 8 Q9 4 3 8 Z" fill={color} opacity="0.5" />
        <path d="M19 8 Q14 10 11 8 Q13 4 19 8 Z" fill={color} opacity="0.5" />
        <line x1="11" y1="11" x2="11" y2="22" stroke={color} strokeWidth="1.2" />
      </svg>
    </div>
  );
};

const ZONE_VISUAL_ELEMENTS: Record<string, React.ReactNode> = {
  "cosmic-bus-stop": (
    <div className="absolute inset-0 pointer-events-none">
      {/* Ground glow */}
      <div className="absolute bottom-0 left-0 right-0 h-32 animate-pulse"
        style={{ background: 'linear-gradient(to top, #00FFFF11, transparent)' }} />
      {/* Stars */}
      {[...Array(30)].map((_, i) => (
        <div key={i} className="absolute w-1 h-1 rounded-full animate-pulse"
          style={{
            left: `${(i * 37.3) % 100}%`, top: `${(i * 29.7) % 60}%`,
            background: '#00FFFF', animationDelay: `${(i * 0.4) % 3}s`,
            boxShadow: '0 0 4px #00FFFF'
          }} />
      ))}
      {/* Bus sign — sits below the StatusBar header */}
      <div className="absolute left-8 border-2 border-[#00FFFF] px-4 py-3 bg-black/80 font-display text-xs text-[#00FFFF]"
        style={{ top: 'calc(44px + env(safe-area-inset-top) + 16px)', boxShadow: '0 0 10px #00FFFF44' }}>
        <div>NEXT BUS: EVENTUALLY</div>
        <div className="text-[#00FFFF88] text-[10px] mt-1">Previous: [DATA REDACTED]</div>
      </div>
      {/* Zone label */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 font-display text-center">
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
      {/* SVG cacti */}
      <SVGPlant x="8%" y="20%" type="sprout" color="#FF00FF" delay="0.2s" dur="2.5s" />
      <SVGPlant x="62%" y="22%" type="fern" color="#FF00FF" delay="0.5s" dur="3s" />
      <SVGPlant x="88%" y="25%" type="sprout" color="#00FFFF" delay="0.8s" dur="2.2s" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 font-display text-center">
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
      {/* SVG mall plants */}
      <SVGPlant x="44%" y="28%" type="flower" color="#FF00FF" delay="0.1s" dur="2.8s" />
      <SVGPlant x="48%" y="28%" type="sprout" color="#FF00FF" delay="0.6s" dur="2.2s" />
      <div className="absolute left-1/2 -translate-x-1/2 font-display text-center"
        style={{ top: 'calc(44px + env(safe-area-inset-top) + 14px)' }}>
        <div className="text-[#FF00FF] text-2xl md:text-3xl" style={{ textShadow: '0 0 20px #FF00FF' }}>
          ◦ THE CHECKERBOARD DREAM MALL ◦
        </div>
      </div>
    </div>
  ),
  "space-tv": (
    <div className="absolute inset-0 pointer-events-none">
      {/* Space stars */}
      {[...Array(40)].map((_, i) => (
        <div key={i} className="absolute w-1 h-1 rounded-full"
          style={{ left: `${(i * 41.7) % 100}%`, top: `${(i * 33.1) % 100}%`,
            background: '#39FF14', opacity: (i % 5) * 0.2 + 0.2,
            boxShadow: '0 0 3px #39FF14' }} />
      ))}
      {/* ON AIR light */}
      <div className="absolute right-8 border-2 border-red-500 px-4 py-2 font-display text-xs text-red-500 animate-pulse"
        style={{ top: 'calc(44px + env(safe-area-inset-top) + 12px)', boxShadow: '0 0 15px #ff000066' }}>
        ● ON AIR (40,000 YRS)
      </div>
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 font-display text-center">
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
      {/* Score display */}
      <div className="absolute left-1/2 -translate-x-1/2 border border-[#39FF14] px-6 py-2 font-display text-[#39FF14] text-sm"
        style={{ top: 'calc(44px + env(safe-area-inset-top) + 12px)', boxShadow: '0 0 10px #39FF1444' }}>
        HIGH SCORE: ∞ | AURA: SCANNING...
      </div>
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 font-display text-center">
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
      {/* SVG floating plants — replacing emojis */}
      <SVGPlant x="12%" y="22%" type="fern"   color="#39FF14" delay="0s"   dur="2.2s" />
      <SVGPlant x="26%" y="26%" type="flower" color="#FF00FF" delay="0.4s" dur="2.8s" />
      <SVGPlant x="40%" y="24%" type="sprout" color="#39FF14" delay="0.8s" dur="2.5s" />
      <SVGPlant x="55%" y="28%" type="leaf"   color="#00FFFF" delay="0.2s" dur="3s" />
      <SVGPlant x="70%" y="22%" type="flower" color="#39FF14" delay="0.6s" dur="2.4s" />
      <SVGPlant x="83%" y="25%" type="fern"   color="#FFFF00" delay="1s"   dur="2.1s" />
      {/* Hanging vines */}
      <SVGPlant x="20%" y="50%" type="vine" color="#39FF14" />
      <SVGPlant x="75%" y="50%" type="vine" color="#39FF14" />
      {/* Floating spores */}
      {[...Array(8)].map((_, i) => (
        <div key={i} className="absolute rounded-full animate-pulse"
          style={{
            left: `${(i * 13 + 5)}%`, top: `${(i * 11 + 10)}%`,
            width: `${4 + i % 4}px`, height: `${4 + i % 4}px`,
            background: '#39FF14', opacity: 0.3,
            boxShadow: '0 0 8px #39FF14',
            animationDelay: `${i * 0.4}s`,
          }} />
      ))}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 font-display text-center">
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
          <div key={i} className="absolute border-2 flex flex-col items-center justify-end pb-2"
            style={{ left: `${x}%`, top: '35%', width: '13%', height: '45%',
              borderColor: colors[i] + '88', boxShadow: `0 0 15px ${colors[i]}44`,
              background: `${colors[i]}11` }}>
            {/* Door handle */}
            <div className="w-1.5 h-1.5 rounded-full mb-4 self-end mr-2"
              style={{ background: colors[i], boxShadow: `0 0 4px ${colors[i]}` }} />
            <div className="text-xs font-display" style={{ color: colors[i] + '88' }}>
              {['104', '107', '108', '111', '113'][i]}
            </div>
          </div>
        );
      })}
      {/* Ceiling light strips */}
      <div className="absolute top-0 left-0 right-0 h-1"
        style={{ background: 'linear-gradient(90deg, transparent, #FF6600, transparent)', opacity: 0.4 }} />
      <div className="absolute left-1/2 -translate-x-1/2 font-display text-center"
        style={{ top: 'calc(44px + env(safe-area-inset-top) + 12px)' }}>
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
          style={{ left: `${(i * 7.3 + 2) % 98}%`, bottom: `${(i * 4.1 + 2) % 40}%`,
            width: `${10 + (i % 5) * 5}px`, height: `${10 + (i % 5) * 5}px`,
            background: '#0080FF', opacity: 0.3,
            boxShadow: '0 0 15px #0080FF', animationDelay: `${i * 0.3}s` }} />
      ))}
      {/* Swamp plants — SVG */}
      <SVGPlant x="5%" y="20%" type="vine" color="#0080FF" />
      <SVGPlant x="90%" y="20%" type="vine" color="#0080FF" />
      <SVGPlant x="30%" y="18%" type="fern" color="#0080FF" delay="0.3s" dur="3s" />
      <SVGPlant x="65%" y="20%" type="leaf" color="#0080FF" delay="0.7s" dur="2.5s" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 font-display text-center">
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
        <polygon points="50,10 80,65 20,65" fill="none" stroke="#FFFF00" strokeWidth="0.2" />
        <polygon points="50,90 80,35 20,35" fill="none" stroke="#FF00FF" strokeWidth="0.15" />
      </svg>
      {/* Corner pillars */}
      {[10, 82].map((x, i) => (
        <div key={i} className="absolute border border-[#FFFF00]/40"
          style={{ left: `${x}%`, bottom: '20%', width: '6%', height: '55%',
            background: 'linear-gradient(to top, #FFFF0022, transparent)',
            boxShadow: '0 0 10px #FFFF0033' }} />
      ))}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 font-display text-center">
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
      {/* Stars */}
      {[...Array(50)].map((_, i) => (
        <div key={i} className="absolute rounded-full"
          style={{ left: `${(i * 2 + i % 7) % 100}%`, top: `${(i * 3 + i % 11) % 70}%`,
            width: '2px', height: '2px',
            background: i % 3 === 0 ? '#FF6600' : '#FFFFFF',
            opacity: 0.4 + (i % 3) * 0.2 }} />
      ))}
      {/* Counter element */}
      <div className="absolute bottom-1/4 left-1/2 -translate-x-1/2 border border-[#FF6600]/40 px-8 py-2 font-display text-[#FF6600] text-xs"
        style={{ boxShadow: '0 0 10px #FF660044' }}>
        ∞ COFFEE ◦ SYMBOLIC PIE ◦ GOOD CONVERSATION
      </div>
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 font-display text-center">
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

      {/* NPC PNG portraits — background characters using real images */}
      {zone.npcs.map((npcId) => {
        const color = NPC_BG_COLORS[npcId] || '#ffffff';
        const pos = NPC_BG_POS[npcId] || { top: '8%', right: '4%' };
        const pngName = npcId === 'oracle' ? 'oracle-9' : npcId;
        const src = `${import.meta.env.BASE_URL}images/${pngName}.png`;
        return (
          <div
            key={`bg-npc-${npcId}`}
            className="absolute pointer-events-none"
            style={{
              ...pos,
              zIndex: 1,
              filter: `drop-shadow(0 0 10px ${color}) drop-shadow(0 0 20px ${color}66)`,
            }}
          >
            <div style={{ position: 'relative', width: 90, height: 110 }}>
              <img
                src={src}
                alt={npcId}
                style={{
                  width: 90,
                  height: 110,
                  objectFit: 'cover',
                  objectPosition: 'top',
                  display: 'block',
                  borderRadius: 8,
                  border: `1px solid ${color}66`,
                }}
              />
              {/* Scanline overlay */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  borderRadius: 8,
                  background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.18) 2px, rgba(0,0,0,0.18) 4px)',
                }}
              />
              {/* Neon border glow */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  borderRadius: 8,
                  boxShadow: `inset 0 0 8px ${color}44`,
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
};
