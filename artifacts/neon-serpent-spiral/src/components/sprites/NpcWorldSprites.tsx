import React from 'react';

interface WorldSpriteProps {
  width?: number;
  height?: number;
  className?: string;
  style?: React.CSSProperties;
}

export const ZephyrWorldSprite = ({ width = 64, height = 80, className, style }: WorldSpriteProps) => (
  <svg width={width} height={height} viewBox="0 0 64 80" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={style}>
    <defs>
      <filter id="zwGlow"><feGaussianBlur stdDeviation="1.5" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    </defs>
    {/* Wings */}
    <path d="M4 30 Q0 20 6 15 Q14 18 18 28 Z" fill="#00FFFF" opacity="0.5" />
    <path d="M60 30 Q64 20 58 15 Q50 18 46 28 Z" fill="#00FFFF" opacity="0.5" />
    <path d="M4 30 Q0 22 8 18 Q16 20 18 30" fill="none" stroke="#00FFFF" strokeWidth="0.8" opacity="0.6" />
    <path d="M60 30 Q64 22 56 18 Q48 20 46 30" fill="none" stroke="#00FFFF" strokeWidth="0.8" opacity="0.6" />
    {/* Body / robe */}
    <path d="M20 48 Q12 60 14 80 L50 80 Q52 60 44 48 Z" fill="#001520" stroke="#00FFFF" strokeWidth="1" />
    <path d="M22 50 Q20 62 22 80 L42 80 Q44 62 42 50 Z" fill="#00FFFF" opacity="0.1" />
    {/* Head */}
    <ellipse cx="32" cy="28" rx="16" ry="18" fill="#001520" stroke="#00FFFF" strokeWidth="1.5" />
    {/* Beak */}
    <polygon points="32,32 39,36 32,40 27,36" fill="#002233" stroke="#00FFFF" strokeWidth="0.6" />
    {/* Eyes */}
    <circle cx="25" cy="24" r="5" fill="#001520" stroke="#00FFFF" strokeWidth="1" />
    <circle cx="39" cy="24" r="5" fill="#001520" stroke="#00FFFF" strokeWidth="1" />
    <circle cx="25" cy="24" r="3" fill="#00FFFF" opacity="0.9" />
    <circle cx="39" cy="24" r="3" fill="#00FFFF" opacity="0.9" />
    <circle cx="26.2" cy="23" r="1.2" fill="#ffffff" opacity="0.9" />
    <circle cx="40.2" cy="23" r="1.2" fill="#ffffff" opacity="0.9" />
    {/* Feather crest */}
    <path d="M24 12 Q22 6 20 4 Q27 8 26 14" fill="#00FFFF" opacity="0.5" />
    <path d="M32 10 Q32 3 31 1 Q35 5 34 12" fill="#00FFFF" opacity="0.6" />
    <path d="M40 12 Q42 6 44 4 Q37 8 38 14" fill="#00FFFF" opacity="0.5" />
    {/* Clipboard arm */}
    <line x1="44" y1="50" x2="54" y2="62" stroke="#00FFFF" strokeWidth="1.5" />
    <rect x="50" y="60" width="12" height="16" rx="1" fill="#001520" stroke="#00FFFF" strokeWidth="0.8" />
    <line x1="52" y1="64" x2="60" y2="64" stroke="#00FFFF" strokeWidth="0.5" opacity="0.6" />
    <line x1="52" y1="67" x2="60" y2="67" stroke="#00FFFF" strokeWidth="0.5" opacity="0.6" />
    <line x1="52" y1="70" x2="58" y2="70" stroke="#00FFFF" strokeWidth="0.5" opacity="0.6" />
    {/* Lanyard */}
    <line x1="26" y1="44" x2="26" y2="54" stroke="#00FFFF" strokeWidth="0.8" />
    <rect x="22" y="52" width="8" height="5" rx="0.5" fill="#002233" stroke="#00FFFF" strokeWidth="0.6" />
    <text x="23" y="56" fontSize="2" fill="#00FFFF" fontFamily="monospace">MGMT</text>
    {/* Glow */}
    <ellipse cx="32" cy="28" rx="16" ry="18" fill="none" stroke="#00FFFF" strokeWidth="1" opacity="0.3" filter="url(#zwGlow)" />
  </svg>
);

export const LocoWorldSprite = ({ width = 64, height = 80, className, style }: WorldSpriteProps) => (
  <svg width={width} height={height} viewBox="0 0 64 80" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={style}>
    {/* Tail */}
    <path d="M48 65 Q62 60 64 50 Q62 44 56 46 Q52 56 46 62 Z" fill="#1a0a00" stroke="#FF6600" strokeWidth="0.8" opacity="0.8" />
    {/* Body */}
    <path d="M16 80 Q14 60 20 52 Q32 46 44 52 Q50 60 48 80 Z" fill="#1a0800" stroke="#FF6600" strokeWidth="1" />
    <path d="M20 56 Q32 50 44 56" fill="none" stroke="#FF6600" strokeWidth="0.5" opacity="0.5" />
    {/* Head */}
    <ellipse cx="32" cy="28" rx="16" ry="18" fill="#1a0800" stroke="#FF6600" strokeWidth="1.5" />
    {/* Snout */}
    <path d="M22 32 Q32 40 42 32 Q42 42 32 46 Q22 42 22 32 Z" fill="#0d0500" stroke="#FF660044" strokeWidth="0.8" />
    <ellipse cx="32" cy="37" rx="7" ry="3.5" fill="#1a0800" />
    {/* Nose */}
    <ellipse cx="32" cy="33" rx="4" ry="2.5" fill="#FF6600" opacity="0.8" />
    <ellipse cx="31" cy="32" rx="1.5" ry="1" fill="#ffffff" opacity="0.3" />
    {/* Eyes */}
    <circle cx="24" cy="24" r="5" fill="#0d0500" stroke="#FF6600" strokeWidth="1" />
    <circle cx="40" cy="24" r="5" fill="#0d0500" stroke="#FF6600" strokeWidth="1" />
    <circle cx="24" cy="24" r="3" fill="#FF6600" opacity="0.9" />
    <circle cx="40" cy="24" r="3" fill="#FF6600" opacity="0.9" />
    <circle cx="25.2" cy="23" r="1.2" fill="#ffffff" opacity="0.9" />
    <circle cx="41.2" cy="23" r="1.2" fill="#ffffff" opacity="0.9" />
    {/* Ears */}
    <polygon points="18,16 14,2 24,12" fill="#1a0800" stroke="#FF6600" strokeWidth="1" />
    <polygon points="19,15 15,5 23,12" fill="#FF6600" opacity="0.3" />
    <polygon points="46,16 50,2 40,12" fill="#1a0800" stroke="#FF6600" strokeWidth="1" />
    <polygon points="45,15 49,5 41,12" fill="#FF6600" opacity="0.3" />
    {/* Legs */}
    <rect x="20" y="74" width="8" height="6" rx="2" fill="#1a0800" stroke="#FF660066" strokeWidth="0.8" />
    <rect x="36" y="74" width="8" height="6" rx="2" fill="#1a0800" stroke="#FF660066" strokeWidth="0.8" />
    {/* Glow */}
    <ellipse cx="32" cy="28" rx="16" ry="18" fill="none" stroke="#FF6600" strokeWidth="1" opacity="0.3" />
  </svg>
);

export const GlitchWorldSprite = ({ width = 64, height = 80, className, style }: WorldSpriteProps) => (
  <svg width={width} height={height} viewBox="0 0 64 80" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={style}>
    <defs>
      <filter id="gwGlow"><feGaussianBlur stdDeviation="1.5" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    </defs>
    {/* Antenna */}
    <line x1="32" y1="4" x2="24" y2="16" stroke="#39FF14" strokeWidth="2" strokeLinecap="round" />
    <line x1="32" y1="4" x2="40" y2="16" stroke="#39FF14" strokeWidth="2" strokeLinecap="round" />
    <circle cx="32" cy="4" r="2" fill="#39FF14" filter="url(#gwGlow)" />
    {/* Cables hanging down */}
    <path d="M16 60 Q10 65 8 75 Q10 80 14 80 L18 80 Q16 75 18 68 Q22 62 26 64" stroke="#39FF14" strokeWidth="1" fill="none" opacity="0.5" />
    <path d="M48 60 Q54 65 56 75 Q54 80 50 80 L46 80 Q48 75 46 68 Q42 62 38 64" stroke="#39FF14" strokeWidth="1" fill="none" opacity="0.5" />
    {/* Body */}
    <rect x="14" y="52" width="36" height="28" rx="3" fill="#001800" stroke="#39FF14" strokeWidth="1.2" />
    <line x1="14" y1="64" x2="50" y2="64" stroke="#39FF14" strokeWidth="0.4" opacity="0.4" />
    {/* Knob buttons on body */}
    <circle cx="20" cy="58" r="3" fill="#002200" stroke="#39FF14" strokeWidth="0.8" />
    <circle cx="30" cy="58" r="3" fill="#002200" stroke="#39FF14" strokeWidth="0.8" />
    <rect x="36" y="56" width="10" height="5" rx="1" fill="#002200" stroke="#39FF1466" strokeWidth="0.6" />
    {/* TV Head */}
    <rect x="10" y="16" width="44" height="36" rx="4" fill="#001800" stroke="#39FF14" strokeWidth="2" />
    <rect x="10" y="16" width="44" height="36" rx="4" fill="none" stroke="#39FF14" strokeWidth="1" opacity="0.4" filter="url(#gwGlow)" />
    {/* Screen */}
    <rect x="14" y="20" width="36" height="24" rx="2" fill="#000d00" />
    {/* Scan lines */}
    {[0,1,2,3,4,5].map(i => (
      <line key={i} x1="14" y1={22 + i * 4} x2="50" y2={22 + i * 4} stroke="#39FF14" strokeWidth="0.2" opacity="0.25" />
    ))}
    {/* Face on screen */}
    <rect x="18" y="23" width="9" height="7" rx="1" fill="#001800" stroke="#39FF14" strokeWidth="0.6" />
    <rect x="37" y="23" width="9" height="7" rx="1" fill="#001800" stroke="#39FF14" strokeWidth="0.6" />
    <rect x="20" y="25" width="5" height="3" rx="0.5" fill="#39FF14" opacity="0.7" />
    <rect x="39" y="25" width="5" height="3" rx="0.5" fill="#39FF14" opacity="0.7" />
    {/* Glitch mouth */}
    <rect x="16" y="34" width="32" height="5" rx="1" fill="#001800" stroke="#39FF1444" strokeWidth="0.4" />
    {[0,1,2,3,4,5,6,7].map(i => (
      <rect key={i} x={17 + i * 4} y={34.5} width={2.5} height={4} rx="0.3" fill="#39FF14" opacity={0.1 + (i % 3) * 0.2} />
    ))}
    {/* ON AIR */}
    <circle cx="52" cy="20" r="3" fill="#FF0000" opacity="0.9" />
  </svg>
);

export const VyrexWorldSprite = ({ width = 64, height = 80, className, style }: WorldSpriteProps) => (
  <svg width={width} height={height} viewBox="0 0 64 80" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={style}>
    <defs>
      <filter id="vwGlow"><feGaussianBlur stdDeviation="2" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    </defs>
    {/* Aura rays */}
    {[...Array(8)].map((_, i) => {
      const angle = i * 45 * Math.PI / 180;
      return <line key={i} x1={32 + Math.cos(angle) * 20} y1={24 + Math.sin(angle) * 20} x2={32 + Math.cos(angle) * 30} y2={24 + Math.sin(angle) * 30} stroke="#FF00FF" strokeWidth="0.8" opacity="0.4" />;
    })}
    {/* Robe / cloak */}
    <path d="M12 80 Q10 56 18 48 Q32 42 46 48 Q54 56 52 80 Z" fill="#1a0020" stroke="#FF00FF" strokeWidth="1" />
    <path d="M20 52 Q32 46 44 52" fill="none" stroke="#FF00FF" strokeWidth="0.5" opacity="0.5" />
    {/* Geometric cloak patterns */}
    <line x1="24" y1="55" x2="40" y2="55" stroke="#FF00FF" strokeWidth="0.4" opacity="0.4" />
    <line x1="22" y1="62" x2="42" y2="62" stroke="#FF00FF" strokeWidth="0.4" opacity="0.4" />
    <line x1="20" y1="70" x2="44" y2="70" stroke="#FF00FF" strokeWidth="0.4" opacity="0.4" />
    {/* Head */}
    <ellipse cx="32" cy="26" rx="16" ry="18" fill="#1a0020" stroke="#FF00FF" strokeWidth="1.5" />
    <ellipse cx="32" cy="26" rx="13" ry="15" fill="#0a0015" />
    {/* Third eye */}
    <ellipse cx="32" cy="17" rx="3.5" ry="2.5" fill="#FF00FF" opacity="0.8" filter="url(#vwGlow)" />
    <ellipse cx="32" cy="17" rx="2" ry="1.5" fill="#ffffff" opacity="0.6" />
    {/* Eyes */}
    <circle cx="25" cy="25" r="4.5" fill="#0a0015" stroke="#FF00FF" strokeWidth="1" />
    <circle cx="39" cy="25" r="4.5" fill="#0a0015" stroke="#FF00FF" strokeWidth="1" />
    <circle cx="25" cy="25" r="2.8" fill="#FF00FF" opacity="0.9" />
    <circle cx="39" cy="25" r="2.8" fill="#FF00FF" opacity="0.9" />
    <circle cx="26.2" cy="23.8" r="1.1" fill="#ffffff" opacity="0.9" />
    <circle cx="40.2" cy="23.8" r="1.1" fill="#ffffff" opacity="0.9" />
    {/* Half-lid */}
    <path d="M21 23 Q25 21 29 23" fill="#1a0020" />
    <path d="M35 23 Q39 21 43 23" fill="#1a0020" />
    {/* Smile */}
    <path d="M26 33 Q32 38 38 33" stroke="#FF00FF" strokeWidth="1" fill="none" opacity="0.7" strokeLinecap="round" />
    {/* Crown */}
    <path d="M18 15 Q18 8 32 6 Q46 8 46 15" fill="none" stroke="#FF00FF" strokeWidth="1.2" opacity="0.5" />
    <circle cx="32" cy="6" r="2.5" fill="#FF00FF" opacity="0.8" filter="url(#vwGlow)" />
    {/* Staff */}
    <line x1="52" y1="48" x2="58" y2="80" stroke="#FF00FF" strokeWidth="1.5" />
    <circle cx="52" cy="46" r="4" fill="#1a0020" stroke="#FF00FF" strokeWidth="1" />
    <circle cx="52" cy="46" r="2" fill="#FF00FF" opacity="0.7" filter="url(#vwGlow)" />
    {/* Glow */}
    <ellipse cx="32" cy="26" rx="16" ry="18" fill="none" stroke="#FF00FF" strokeWidth="0.8" opacity="0.3" filter="url(#vwGlow)" />
  </svg>
);

export const MoxieWorldSprite = ({ width = 64, height = 80, className, style }: WorldSpriteProps) => (
  <svg width={width} height={height} viewBox="0 0 64 80" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={style}>
    {/* Floating papers */}
    <rect x="2" y="14" width="8" height="10" rx="0.5" fill="#0020FF" opacity="0.2" stroke="#0080FF" strokeWidth="0.5" transform="rotate(-20 6 19)" />
    <rect x="54" y="10" width="8" height="10" rx="0.5" fill="#0020FF" opacity="0.2" stroke="#0080FF" strokeWidth="0.5" transform="rotate(15 58 15)" />
    {/* Body — suit */}
    <path d="M14 80 Q14 56 22 50 Q32 46 42 50 Q50 56 50 80 Z" fill="#001030" stroke="#0080FF" strokeWidth="1" />
    <polygon points="32,52 29,58 32,72 35,58" fill="#0080FF" opacity="0.4" />
    {/* Collar */}
    <polygon points="26,50 32,56 32,52" fill="#001030" stroke="#0080FF" strokeWidth="0.8" />
    <polygon points="38,50 32,56 32,52" fill="#001030" stroke="#0080FF" strokeWidth="0.8" />
    {/* Head */}
    <ellipse cx="32" cy="30" rx="16" ry="18" fill="#001030" stroke="#0080FF" strokeWidth="1.5" />
    <ellipse cx="32" cy="30" rx="13" ry="15" fill="#000818" />
    {/* Hair */}
    <path d="M18 22 Q16 12 22 9 Q30 6 34 11 Q42 8 48 14 Q50 22 47 24" fill="#001030" stroke="#0080FF" strokeWidth="0.8" />
    {/* Glasses */}
    <rect x="20" y="24" width="13" height="10" rx="3" fill="none" stroke="#0080FF" strokeWidth="1.2" />
    <rect x="31" y="24" width="13" height="10" rx="3" fill="none" stroke="#0080FF" strokeWidth="1.2" />
    <line x1="33" y1="29" x2="31" y2="29" stroke="#0080FF" strokeWidth="1" />
    <line x1="20" y1="29" x2="17" y2="27" stroke="#0080FF" strokeWidth="1" />
    <line x1="44" y1="29" x2="47" y2="27" stroke="#0080FF" strokeWidth="1" />
    <circle cx="26.5" cy="29" r="3.5" fill="#0080FF" opacity="0.8" />
    <circle cx="37.5" cy="29" r="3.5" fill="#0080FF" opacity="0.8" />
    <circle cx="27.8" cy="27.8" r="1.2" fill="#ffffff" opacity="0.8" />
    <circle cx="39" cy="27.8" r="1.2" fill="#ffffff" opacity="0.8" />
    {/* Mouth */}
    <path d="M27 39 Q32 41 37 39" stroke="#0080FF" strokeWidth="0.8" fill="none" opacity="0.6" />
    {/* Clipboard */}
    <rect x="46" y="46" width="14" height="20" rx="1" fill="#001030" stroke="#0080FF" strokeWidth="0.8" />
    <rect x="50" y="44" width="6" height="3" rx="0.5" fill="#0080FF" opacity="0.6" />
    {[0,1,2,3].map(i => <line key={i} x1="48" y1={51 + i * 4} x2="58" y2={51 + i * 4} stroke="#0080FF" strokeWidth="0.4" opacity="0.5" />)}
  </svg>
);

export const CrunchWorldSprite = ({ width = 64, height = 80, className, style }: WorldSpriteProps) => (
  <svg width={width} height={height} viewBox="0 0 64 80" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={style}>
    <defs>
      <filter id="cwGlow"><feGaussianBlur stdDeviation="1.5" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    </defs>
    {/* Machine body */}
    <rect x="6" y="12" width="52" height="66" rx="4" fill="#0d0600" stroke="#FF6600" strokeWidth="2" />
    <rect x="8" y="14" width="48" height="62" rx="3" fill="none" stroke="#FF660033" strokeWidth="0.6" />
    {/* Face screen */}
    <rect x="10" y="16" width="44" height="28" rx="2" fill="#001400" stroke="#FF6600" strokeWidth="1" />
    {/* Scan lines */}
    {[...Array(7)].map((_, i) => (
      <line key={i} x1="10" y1={18 + i * 4} x2="54" y2={18 + i * 4} stroke="#FF6600" strokeWidth="0.2" opacity="0.2" />
    ))}
    {/* Eyes — display squares */}
    <rect x="14" y="20" width="12" height="9" rx="1.5" fill="#1a0900" stroke="#FF6600" strokeWidth="0.8" />
    <rect x="38" y="20" width="12" height="9" rx="1.5" fill="#1a0900" stroke="#FF6600" strokeWidth="0.8" />
    <rect x="16" y="22" width="8" height="5" rx="1" fill="#FF6600" opacity="0.6" />
    <rect x="40" y="22" width="8" height="5" rx="1" fill="#FF6600" opacity="0.6" />
    <ellipse cx="17" cy="24.5" rx="1.5" ry="1.5" fill="#ffffff" opacity="0.6" />
    <ellipse cx="41" cy="24.5" rx="1.5" ry="1.5" fill="#ffffff" opacity="0.6" />
    {/* Mouth display */}
    <rect x="12" y="33" width="40" height="7" rx="1" fill="#1a0900" stroke="#FF660066" strokeWidth="0.6" />
    <text x="32" y="38" textAnchor="middle" fontSize="4.5" fill="#FF6600" fontFamily="monospace" fontWeight="bold">CRUNCH</text>
    {/* Product window */}
    <rect x="10" y="48" width="44" height="22" rx="2" fill="#0d0500" stroke="#FF660066" strokeWidth="0.8" />
    {[0,1,2,3].map(i => (
      <rect key={i} x={12 + i * 11} y={50} width={9} height={18} rx="0.8" fill="#1a0900" stroke="#FF6600" strokeWidth="0.5" />
    ))}
    <text x="13" y="62" fontSize="2.5" fill="#FF6600" fontFamily="monospace" opacity="0.7">VLD</text>
    <text x="24" y="62" fontSize="2.5" fill="#FF6600" fontFamily="monospace" opacity="0.7">JOY</text>
    <text x="35" y="62" fontSize="2.5" fill="#FF6600" fontFamily="monospace" opacity="0.7">???</text>
    <text x="46" y="62" fontSize="2.5" fill="#FF6600" fontFamily="monospace" opacity="0.7">SNK</text>
    {/* Coin slot */}
    <rect x="20" y="73" width="24" height="4" rx="1" fill="#0d0500" stroke="#FF6600" strokeWidth="0.6" />
    <text x="32" y="76.5" textAnchor="middle" fontSize="2" fill="#FF6600" fontFamily="monospace">FEELING SLOT</text>
    {/* Buttons */}
    <circle cx="10" cy="48" r="3" fill="#FF6600" opacity="0.6" />
    {/* Glow */}
    <rect x="6" y="12" width="52" height="66" rx="4" fill="none" stroke="#FF6600" strokeWidth="0.8" opacity="0.3" filter="url(#cwGlow)" />
  </svg>
);

export const BloomWorldSprite = ({ width = 64, height = 80, className, style }: WorldSpriteProps) => (
  <svg width={width} height={height} viewBox="0 0 64 80" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={style}>
    {/* Floating spores */}
    {[{x:4,y:12},{x:58,y:8},{x:6,y:40},{x:60,y:35}].map((p, i) => (
      <circle key={i} cx={p.x} cy={p.y} r={2 + i * 0.5} fill="#39FF14" opacity="0.3" />
    ))}
    {/* Flower crown */}
    {[...Array(7)].map((_, i) => {
      const angle = (-60 + i * 20) * Math.PI / 180;
      const cx = 32 + Math.cos(angle) * 18;
      const cy = 12 + Math.sin(angle) * 10;
      return (
        <g key={i}>
          <ellipse cx={cx} cy={cy} rx="4" ry="6" fill="#39FF14" opacity="0.5" transform={`rotate(${-60 + i * 20} ${cx} ${cy})`} />
          <circle cx={cx} cy={cy} r="2" fill="#FFFF00" opacity="0.7" />
        </g>
      );
    })}
    {/* Body / overalls */}
    <path d="M14 80 Q12 58 20 50 Q32 44 44 50 Q52 58 50 80 Z" fill="#001a08" stroke="#39FF14" strokeWidth="1" />
    <path d="M22 52 Q32 46 42 52" fill="none" stroke="#39FF14" strokeWidth="0.5" opacity="0.5" />
    {/* Pocket */}
    <rect x="26" y="58" width="12" height="10" rx="1" fill="#002210" stroke="#39FF1466" strokeWidth="0.6" />
    {/* Head */}
    <ellipse cx="32" cy="30" rx="16" ry="18" fill="#001a08" stroke="#39FF14" strokeWidth="1.5" />
    <ellipse cx="32" cy="30" rx="13" ry="15" fill="#000d04" />
    {/* Eyes */}
    <circle cx="25" cy="26" r="5" fill="#000d04" stroke="#39FF14" strokeWidth="1" />
    <circle cx="39" cy="26" r="5" fill="#000d04" stroke="#39FF14" strokeWidth="1" />
    <circle cx="25" cy="26" r="3" fill="#39FF14" opacity="0.9" />
    <circle cx="39" cy="26" r="3" fill="#39FF14" opacity="0.9" />
    <circle cx="26.2" cy="24.8" r="1.2" fill="#ffffff" opacity="0.9" />
    <circle cx="40.2" cy="24.8" r="1.2" fill="#ffffff" opacity="0.9" />
    {/* Nose */}
    <path d="M30 32 Q32 34 34 32" stroke="#39FF14" strokeWidth="0.6" fill="none" opacity="0.5" />
    {/* Smile */}
    <path d="M24 38 Q32 44 40 38" stroke="#39FF14" strokeWidth="1.2" fill="none" opacity="0.8" strokeLinecap="round" />
    {/* Vines from hands */}
    <path d="M14 60 Q8 65 6 72 Q8 76 12 74" stroke="#39FF14" strokeWidth="1" fill="none" opacity="0.5" />
    <path d="M50 60 Q56 65 58 72 Q56 76 52 74" stroke="#39FF14" strokeWidth="1" fill="none" opacity="0.5" />
    <ellipse cx="6" cy="68" rx="4" ry="2.5" fill="#39FF14" opacity="0.3" transform="rotate(-30 6 68)" />
    <ellipse cx="58" cy="68" rx="4" ry="2.5" fill="#39FF14" opacity="0.3" transform="rotate(30 58 68)" />
    {/* Glow */}
    <ellipse cx="32" cy="30" rx="16" ry="18" fill="none" stroke="#39FF14" strokeWidth="0.8" opacity="0.3" />
  </svg>
);

export const ZaxWorldSprite = ({ width = 64, height = 80, className, style }: WorldSpriteProps) => (
  <svg width={width} height={height} viewBox="0 0 64 80" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={style}>
    {/* Data lines */}
    <line x1="2" y1="20" x2="16" y2="20" stroke="#0080FF" strokeWidth="0.5" opacity="0.3" />
    <line x1="48" y1="35" x2="62" y2="35" stroke="#0080FF" strokeWidth="0.5" opacity="0.3" />
    {/* Robe */}
    <path d="M14 80 Q13 56 20 50 Q32 44 44 50 Q51 56 50 80 Z" fill="#001020" stroke="#0080FF" strokeWidth="1" />
    {/* Book */}
    <rect x="44" y="44" width="16" height="22" rx="1" fill="#001020" stroke="#0080FF" strokeWidth="1" />
    <rect x="46" y="46" width="12" height="18" rx="0.5" fill="#00101a" />
    {[0,1,2,3,4].map(i => <line key={i} x1="47" y1={49 + i * 3} x2="57" y2={49 + i * 3} stroke="#0080FF" strokeWidth="0.3" opacity="0.5" />)}
    <line x1="44" y1="48" x2="44" y2="66" stroke="#0080FF" strokeWidth="1.5" />
    {/* Head */}
    <ellipse cx="30" cy="30" rx="16" ry="18" fill="#001020" stroke="#0080FF" strokeWidth="1.5" />
    <ellipse cx="30" cy="30" rx="13" ry="15" fill="#000818" />
    {/* Big round glasses */}
    <circle cx="24" cy="28" r="7" fill="none" stroke="#0080FF" strokeWidth="1.5" />
    <circle cx="36" cy="28" r="7" fill="none" stroke="#0080FF" strokeWidth="1.5" />
    <line x1="31" y1="28" x2="29" y2="28" stroke="#0080FF" strokeWidth="1.5" />
    <line x1="17" y1="26" x2="14" y2="24" stroke="#0080FF" strokeWidth="1" />
    <line x1="43" y1="26" x2="46" y2="24" stroke="#0080FF" strokeWidth="1" />
    <circle cx="24" cy="28" r="4" fill="#0080FF" opacity="0.7" />
    <circle cx="36" cy="28" r="4" fill="#0080FF" opacity="0.7" />
    <circle cx="25.5" cy="26.5" r="1.5" fill="#ffffff" opacity="0.8" />
    <circle cx="37.5" cy="26.5" r="1.5" fill="#ffffff" opacity="0.8" />
    {/* Data-hair */}
    <path d="M18 20 Q15 10 20 7 Q28 5 30 12" stroke="#0080FF" strokeWidth="0.8" fill="none" opacity="0.5" />
    {/* Mouth */}
    <path d="M24 38 Q30 40 36 38" stroke="#0080FF" strokeWidth="0.8" fill="none" opacity="0.5" />
    {/* Glitch lines on body */}
    <line x1="16" y1="58" x2="36" y2="58" stroke="#0080FF" strokeWidth="0.5" opacity="0.3" />
    <line x1="16" y1="64" x2="30" y2="64" stroke="#0080FF" strokeWidth="0.5" opacity="0.3" />
  </svg>
);

export const Oracle9WorldSprite = ({ width = 64, height = 80, className, style }: WorldSpriteProps) => (
  <svg width={width} height={height} viewBox="0 0 64 80" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={style}>
    <defs>
      <filter id="owGlow"><feGaussianBlur stdDeviation="2" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    </defs>
    {/* Sacred geometry rays */}
    {[...Array(8)].map((_, i) => {
      const angle = i * 45 * Math.PI / 180;
      return <line key={i} x1={32} y1={28} x2={32 + Math.cos(angle) * 30} y2={28 + Math.sin(angle) * 30} stroke="#FFFF00" strokeWidth="0.3" opacity="0.2" />;
    })}
    {/* Body — ancient stone/metal pillar */}
    <rect x="18" y="50" width="28" height="30" rx="3" fill="#1a1400" stroke="#FFFF00" strokeWidth="1.2" />
    {/* Geometric patterns on body */}
    <line x1="18" y1="58" x2="46" y2="58" stroke="#FFFF00" strokeWidth="0.4" opacity="0.4" />
    <line x1="18" y1="66" x2="46" y2="66" stroke="#FFFF00" strokeWidth="0.4" opacity="0.4" />
    {[0,1].map(i => (
      <rect key={i} x={22 + i * 10} y={60} width={8} height={5} rx="0.5" fill="#0d0a00" stroke="#FFFF0044" strokeWidth="0.5" />
    ))}
    {/* Head — hexagonal mechanical oracle */}
    <polygon points="32,10 46,16 50,32 44,48 20,48 14,32 18,16" fill="#1a1400" stroke="#FFFF00" strokeWidth="2" />
    <polygon points="32,10 46,16 50,32 44,48 20,48 14,32 18,16" fill="none" stroke="#FFFF00" strokeWidth="0.8" opacity="0.3" filter="url(#owGlow)" />
    {/* Inner face circle */}
    <circle cx="32" cy="30" r="14" fill="#0d0a00" stroke="#FFFF00" strokeWidth="0.8" />
    <circle cx="32" cy="30" r="10" fill="none" stroke="#FFFF0044" strokeWidth="0.4" strokeDasharray="2,1" />
    {/* Hex eyes */}
    <polygon points="25,25 28,23 30,25 28,29 25,29 23,27" fill="#1a1400" stroke="#FFFF00" strokeWidth="0.7" />
    <polygon points="39,25 42,23 44,25 42,29 39,29 37,27" fill="#1a1400" stroke="#FFFF00" strokeWidth="0.7" />
    <circle cx="26.5" cy="26" r="2.5" fill="#FFFF00" opacity="0.9" filter="url(#owGlow)" />
    <circle cx="40.5" cy="26" r="2.5" fill="#FFFF00" opacity="0.9" filter="url(#owGlow)" />
    <circle cx="27.3" cy="25.2" r="0.8" fill="#ffffff" opacity="0.8" />
    <circle cx="41.3" cy="25.2" r="0.8" fill="#ffffff" opacity="0.8" />
    {/* Mouth data display */}
    <rect x="24" y="34" width="16" height="6" rx="1" fill="#0d0a00" stroke="#FFFF0044" strokeWidth="0.5" />
    <text x="32" y="38.5" textAnchor="middle" fontSize="3.5" fill="#FFFF00" fontFamily="monospace">9-9-9</text>
    {/* Central eye on forehead */}
    <circle cx="32" cy="18" r="3" fill="#FFFF00" opacity="0.7" filter="url(#owGlow)" />
    <circle cx="32" cy="18" r="1.5" fill="#ffffff" opacity="0.5" />
    {/* Glow */}
    <polygon points="32,10 46,16 50,32 44,48 20,48 14,32 18,16" fill="none" stroke="#FFFF00" strokeWidth="0.5" opacity="0.3" filter="url(#owGlow)" />
  </svg>
);

export const MadameNeonWorldSprite = ({ width = 64, height = 80, className, style }: WorldSpriteProps) => (
  <svg width={width} height={height} viewBox="0 0 64 80" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={style}>
    <defs>
      <filter id="mnwGlow"><feGaussianBlur stdDeviation="1.5" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    </defs>
    {/* Hat */}
    <ellipse cx="32" cy="14" rx="26" ry="5" fill="#FF6600" opacity="0.6" />
    <rect x="16" y="4" width="32" height="11" rx="2" fill="#1a0500" stroke="#FF6600" strokeWidth="1" />
    <text x="32" y="11" textAnchor="middle" fontSize="3.5" fill="#FF6600" fontFamily="monospace">MADAME</text>
    <ellipse cx="32" cy="14" rx="28" ry="6" fill="#FF6600" opacity="0.4" />
    {/* Clown collar pom-poms */}
    {[...Array(8)].map((_, i) => {
      const angle = (-60 + i * 17) * Math.PI / 180;
      return <circle key={i} cx={32 + Math.cos(angle) * 18} cy={52 + Math.sin(angle) * 7} r="4" fill={i % 2 === 0 ? '#FF6600' : '#FF00FF'} opacity="0.6" />;
    })}
    {/* Body */}
    <path d="M14 80 Q12 56 20 48 Q32 42 44 48 Q52 56 50 80 Z" fill="#1a0500" stroke="#FF6600" strokeWidth="1" />
    {/* Stripe pattern on body */}
    {[0,1,2].map(i => <line key={i} x1="16" y1={56 + i * 8} x2="48" y2={56 + i * 8} stroke="#FF6600" strokeWidth="0.5" opacity="0.3" />)}
    {/* Head */}
    <ellipse cx="32" cy="34" rx="16" ry="18" fill="#1a0500" stroke="#FF6600" strokeWidth="1.5" />
    <ellipse cx="32" cy="34" rx="13" ry="15" fill="#0d0300" />
    {/* Face paint — white patches */}
    <ellipse cx="32" cy="34" rx="11" ry="13" fill="#ffffff" opacity="0.06" />
    {/* Nose */}
    <circle cx="32" cy="34" r="4" fill="#FF0000" opacity="0.9" filter="url(#mnwGlow)" />
    <circle cx="31" cy="33" r="1.2" fill="#ffffff" opacity="0.4" />
    {/* Eyes — dramatic */}
    <circle cx="24" cy="27" r="6" fill="#0d0300" stroke="#FF6600" strokeWidth="1.2" />
    <circle cx="40" cy="27" r="6" fill="#0d0300" stroke="#FF6600" strokeWidth="1.2" />
    <path d="M19 24 Q24 21 29 24" fill="#FF6600" opacity="0.7" />
    <path d="M35 24 Q40 21 45 24" fill="#FF6600" opacity="0.7" />
    <circle cx="24" cy="28" r="3.5" fill="#FF6600" opacity="0.9" />
    <circle cx="40" cy="28" r="3.5" fill="#FF6600" opacity="0.9" />
    <circle cx="25.5" cy="26.5" r="1.5" fill="#ffffff" opacity="0.9" />
    <circle cx="41.5" cy="26.5" r="1.5" fill="#ffffff" opacity="0.9" />
    {/* Huge painted grin */}
    <path d="M18 42 Q32 56 46 42" stroke="#FF6600" strokeWidth="2.5" fill="none" strokeLinecap="round" />
    {/* Star cheek */}
    <polygon points="20,36 21,39 24,39 22,41 23,44 20,42 17,44 18,41 16,39 19,39" fill="#FF6600" opacity="0.6" />
    {/* Glow */}
    <ellipse cx="32" cy="34" rx="16" ry="18" fill="none" stroke="#FF6600" strokeWidth="0.8" opacity="0.3" filter="url(#mnwGlow)" />
  </svg>
);

const NPC_WORLD_SPRITES: Record<string, React.FC<WorldSpriteProps>> = {
  'zephyr': ZephyrWorldSprite,
  'loco': LocoWorldSprite,
  'glitch': GlitchWorldSprite,
  'vyrex': VyrexWorldSprite,
  'moxie': MoxieWorldSprite,
  'crunch': CrunchWorldSprite,
  'bloom': BloomWorldSprite,
  'zax': ZaxWorldSprite,
  'oracle-9': Oracle9WorldSprite,
  'oracle': Oracle9WorldSprite,
  'madame-neon': MadameNeonWorldSprite,
};

export const NpcWorldSprite = ({ npcId, width = 64, height = 80, className, style }: { npcId: string } & WorldSpriteProps) => {
  const Component = NPC_WORLD_SPRITES[npcId];
  if (!Component) {
    return (
      <svg width={width} height={height} viewBox="0 0 64 80" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={style}>
        <ellipse cx="32" cy="32" rx="20" ry="22" fill="none" stroke="#ffffff33" strokeWidth="1.5" />
        <text x="32" y="38" textAnchor="middle" fontSize="20" fill="#ffffff44">◈</text>
      </svg>
    );
  }
  return <Component width={width} height={height} className={className} style={style} />;
};
