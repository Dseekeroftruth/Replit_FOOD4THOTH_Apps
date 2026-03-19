import React from 'react';

interface PortraitProps {
  size?: number;
  className?: string;
  style?: React.CSSProperties;
}

export const ZephyrPortrait = ({ size = 80, className, style }: PortraitProps) => (
  <svg width={size} height={size} viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={style}>
    <defs>
      <radialGradient id="zpBg" cx="50%" cy="60%">
        <stop offset="0%" stopColor="#001520" />
        <stop offset="100%" stopColor="#000810" />
      </radialGradient>
      <filter id="zpGlow"><feGaussianBlur stdDeviation="2" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    </defs>
    <rect width="80" height="80" fill="url(#zpBg)" />
    {/* Body / robe */}
    <path d="M15 80 Q15 55 30 50 Q40 47 50 50 Q65 55 65 80 Z" fill="#00FFFF" opacity="0.15" />
    <path d="M20 80 Q20 58 30 52 Q40 49 50 52 Q60 58 60 80 Z" fill="#00FFFF" opacity="0.25" />
    {/* Crow head - large and imposing */}
    <ellipse cx="40" cy="32" rx="20" ry="22" fill="#001a22" stroke="#00FFFF" strokeWidth="1.5" />
    {/* Black feather texture */}
    <ellipse cx="40" cy="32" rx="18" ry="20" fill="#00111a" />
    {/* Beak */}
    <polygon points="40,38 48,42 40,46 34,42" fill="#003344" stroke="#00FFFF" strokeWidth="0.8" />
    <polygon points="40,38 48,42 40,41" fill="#004455" />
    {/* Eyes — sharp, intelligent */}
    <ellipse cx="33" cy="28" rx="5" ry="5.5" fill="#000d14" stroke="#00FFFF" strokeWidth="1.2" />
    <ellipse cx="47" cy="28" rx="5" ry="5.5" fill="#000d14" stroke="#00FFFF" strokeWidth="1.2" />
    <circle cx="33" cy="28" r="3" fill="#00FFFF" opacity="0.8" />
    <circle cx="47" cy="28" r="3" fill="#00FFFF" opacity="0.8" />
    <circle cx="34.5" cy="27" r="1.2" fill="#ffffff" opacity="0.9" />
    <circle cx="48.5" cy="27" r="1.2" fill="#ffffff" opacity="0.9" />
    <circle cx="32" cy="29.5" r="0.6" fill="#ffffff" opacity="0.5" />
    {/* Feather crest */}
    <path d="M30 14 Q28 8 26 6 Q32 10 32 16" fill="#00FFFF" opacity="0.4" />
    <path d="M40 12 Q40 4 38 2 Q42 6 42 14" fill="#00FFFF" opacity="0.5" />
    <path d="M50 14 Q52 8 54 6 Q48 10 48 16" fill="#00FFFF" opacity="0.4" />
    {/* Lanyard / clipboard */}
    <line x1="40" y1="52" x2="40" y2="64" stroke="#00FFFF" strokeWidth="1.5" />
    <rect x="32" y="60" width="16" height="12" rx="1" fill="#001a22" stroke="#00FFFF" strokeWidth="1" />
    <line x1="34" y1="64" x2="46" y2="64" stroke="#00FFFF" strokeWidth="0.6" opacity="0.6" />
    <line x1="34" y1="67" x2="46" y2="67" stroke="#00FFFF" strokeWidth="0.6" opacity="0.6" />
    <line x1="34" y1="70" x2="40" y2="70" stroke="#00FFFF" strokeWidth="0.6" opacity="0.6" />
    <text x="34" y="63" fontSize="2.5" fill="#00FFFF" fontFamily="monospace">MGMT</text>
    {/* Rim lighting */}
    <ellipse cx="40" cy="32" rx="20" ry="22" fill="none" stroke="#00FFFF" strokeWidth="1" opacity="0.3" filter="url(#zpGlow)" />
    {/* Wing hints */}
    <path d="M20 42 Q10 38 8 48 Q12 52 20 50 Z" fill="#001a22" stroke="#00FFFF" strokeWidth="0.8" opacity="0.6" />
    <path d="M60 42 Q70 38 72 48 Q68 52 60 50 Z" fill="#001a22" stroke="#00FFFF" strokeWidth="0.8" opacity="0.6" />
  </svg>
);

export const LocoPortrait = ({ size = 80, className, style }: PortraitProps) => (
  <svg width={size} height={size} viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={style}>
    <defs>
      <radialGradient id="lcBg" cx="50%" cy="60%">
        <stop offset="0%" stopColor="#1a0800" />
        <stop offset="100%" stopColor="#0d0400" />
      </radialGradient>
      <filter id="lcGlow"><feGaussianBlur stdDeviation="2" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    </defs>
    <rect width="80" height="80" fill="url(#lcBg)" />
    {/* Desert dust haze */}
    <ellipse cx="40" cy="75" rx="30" ry="10" fill="#FF6600" opacity="0.08" />
    {/* Body */}
    <path d="M18 80 Q18 58 28 52 Q40 48 52 52 Q62 58 62 80 Z" fill="#FF6600" opacity="0.2" />
    {/* Coyote head */}
    <ellipse cx="40" cy="35" rx="19" ry="20" fill="#1a0d00" stroke="#FF6600" strokeWidth="1.5" />
    {/* Snout */}
    <path d="M28 38 Q40 46 52 38 Q52 50 40 54 Q28 50 28 38 Z" fill="#0d0700" stroke="#FF660066" strokeWidth="1" />
    <ellipse cx="40" cy="42" rx="8" ry="4" fill="#1a0a00" />
    {/* Nose */}
    <ellipse cx="40" cy="38" rx="4" ry="2.5" fill="#FF6600" opacity="0.8" />
    <ellipse cx="39" cy="37" rx="1.5" ry="1" fill="#ffffff" opacity="0.3" />
    {/* Eyes — twinkling, knowing */}
    <ellipse cx="31" cy="29" rx="5" ry="5" fill="#0d0700" stroke="#FF6600" strokeWidth="1.2" />
    <ellipse cx="49" cy="29" rx="5" ry="5" fill="#0d0700" stroke="#FF6600" strokeWidth="1.2" />
    <circle cx="31" cy="29" r="3" fill="#FF6600" opacity="0.9" />
    <circle cx="49" cy="29" r="3" fill="#FF6600" opacity="0.9" />
    <circle cx="32.5" cy="27.5" r="1.2" fill="#ffffff" opacity="0.9" />
    <circle cx="50.5" cy="27.5" r="1.2" fill="#ffffff" opacity="0.9" />
    {/* One eye squinting / winking */}
    <path d="M26 28 Q31 25 36 28" stroke="#FF6600" strokeWidth="0.8" fill="none" opacity="0.5" />
    {/* Ears */}
    <polygon points="24,20 20,6 30,16" fill="#1a0d00" stroke="#FF6600" strokeWidth="1" />
    <polygon points="25,19 22,9 29,16" fill="#FF6600" opacity="0.3" />
    <polygon points="56,20 60,6 50,16" fill="#1a0d00" stroke="#FF6600" strokeWidth="1" />
    <polygon points="55,19 58,9 51,16" fill="#FF6600" opacity="0.3" />
    {/* Scruff / neck fur */}
    <path d="M25 50 Q22 56 20 62 Q30 60 35 58 Q40 60 45 58 Q50 60 60 62 Q58 56 55 50 Q40 58 25 50 Z" fill="#1a0d00" stroke="#FF660044" strokeWidth="0.8" />
    {/* Hat hint — the hustler vibe */}
    <path d="M22 20 Q22 16 40 15 Q58 16 58 20" stroke="#FF6600" strokeWidth="1.5" fill="none" opacity="0.4" strokeLinecap="round" />
    {/* Rim glow */}
    <ellipse cx="40" cy="35" rx="19" ry="20" fill="none" stroke="#FF6600" strokeWidth="1" opacity="0.3" filter="url(#lcGlow)" />
  </svg>
);

export const GlitchPortrait = ({ size = 80, className, style }: PortraitProps) => (
  <svg width={size} height={size} viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={style}>
    <defs>
      <filter id="glGlow"><feGaussianBlur stdDeviation="2" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    </defs>
    <rect width="80" height="80" fill="#000d00" />
    {/* TV scan lines bg */}
    {[...Array(20)].map((_, i) => (
      <line key={i} x1="0" y1={i * 4} x2="80" y2={i * 4} stroke="#39FF14" strokeWidth="0.15" opacity="0.2" />
    ))}
    {/* Antenna */}
    <line x1="40" y1="5" x2="30" y2="18" stroke="#39FF14" strokeWidth="2" strokeLinecap="round" />
    <line x1="40" y1="5" x2="50" y2="18" stroke="#39FF14" strokeWidth="2" strokeLinecap="round" />
    <circle cx="40" cy="5" r="2" fill="#39FF14" opacity="0.8" filter="url(#glGlow)" />
    {/* TV body */}
    <rect x="12" y="18" width="56" height="46" rx="6" fill="#001800" stroke="#39FF14" strokeWidth="2" />
    <rect x="12" y="18" width="56" height="46" rx="6" fill="none" stroke="#39FF14" strokeWidth="1" opacity="0.4" filter="url(#glGlow)" />
    {/* Screen */}
    <rect x="16" y="22" width="48" height="34" rx="3" fill="#000d00" />
    {/* Glitch bars */}
    <rect x="16" y="26" width="48" height="4" fill="#39FF14" opacity="0.1" />
    <rect x="16" y="38" width="28" height="3" fill="#39FF14" opacity="0.15" />
    <rect x="40" y="38" width="24" height="3" fill="#FF0000" opacity="0.1" />
    <rect x="16" y="50" width="48" height="2" fill="#39FF14" opacity="0.08" />
    {/* Face on screen */}
    {/* Eyes — flickering screens within screen */}
    <rect x="22" y="28" width="12" height="10" rx="2" fill="#001800" stroke="#39FF14" strokeWidth="0.8" />
    <rect x="46" y="28" width="12" height="10" rx="2" fill="#001800" stroke="#39FF14" strokeWidth="0.8" />
    <rect x="24" y="30" width="8" height="6" rx="1" fill="#39FF14" opacity="0.3" />
    <rect x="48" y="30" width="8" height="6" rx="1" fill="#39FF14" opacity="0.3" />
    <rect x="26" y="31" width="4" height="4" rx="0.5" fill="#39FF14" opacity="0.7" />
    <rect x="50" y="31" width="4" height="4" rx="0.5" fill="#39FF14" opacity="0.7" />
    {/* Static/corrupted mouth */}
    <rect x="24" y="43" width="32" height="5" rx="1" fill="#001800" stroke="#39FF1466" strokeWidth="0.5" />
    {[...Array(8)].map((_, i) => (
      <rect key={i} x={25 + i * 4} y={43.5} width={2.5} height={4} rx="0.3" fill="#39FF14" opacity={0.2 + (i % 3) * 0.2} />
    ))}
    {/* Knobs on TV */}
    <circle cx="24" cy="68" r="4" fill="#001800" stroke="#39FF14" strokeWidth="1" />
    <circle cx="36" cy="68" r="4" fill="#001800" stroke="#39FF14" strokeWidth="1" />
    <line x1="24" y1="65" x2="24" y2="71" stroke="#39FF14" strokeWidth="1" />
    <line x1="33" y1="68" x2="39" y2="68" stroke="#39FF14" strokeWidth="1" />
    {/* ON AIR light */}
    <circle cx="62" cy="66" r="3" fill="#FF0000" opacity="0.9" />
    <text x="56" y="66.5" fontSize="3" fill="#FF0000" fontFamily="monospace" textAnchor="end">AIR</text>
  </svg>
);

export const VyrexPortrait = ({ size = 80, className, style }: PortraitProps) => (
  <svg width={size} height={size} viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={style}>
    <defs>
      <radialGradient id="vyBg" cx="50%" cy="50%">
        <stop offset="0%" stopColor="#1a0020" />
        <stop offset="100%" stopColor="#0a0010" />
      </radialGradient>
      <filter id="vyGlow"><feGaussianBlur stdDeviation="2.5" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    </defs>
    <rect width="80" height="80" fill="url(#vyBg)" />
    {/* Aura rays */}
    {[...Array(12)].map((_, i) => {
      const angle = i * 30 * Math.PI / 180;
      const r1 = 22, r2 = 36;
      return <line key={i} x1={40 + Math.cos(angle) * r1} y1={32 + Math.sin(angle) * r1} x2={40 + Math.cos(angle) * r2} y2={32 + Math.sin(angle) * r2} stroke="#FF00FF" strokeWidth="0.6" opacity={0.3 + (i % 3) * 0.15} />;
    })}
    {/* Shaman robe */}
    <path d="M14 80 Q14 52 25 46 Q40 42 55 46 Q66 52 66 80 Z" fill="#FF00FF" opacity="0.12" />
    <path d="M18 80 Q20 56 30 50 Q40 46 50 50 Q60 56 62 80 Z" fill="#FF00FF" opacity="0.2" />
    {/* Head */}
    <ellipse cx="40" cy="32" rx="19" ry="21" fill="#1a0020" stroke="#FF00FF" strokeWidth="1.5" />
    {/* Face glow */}
    <ellipse cx="40" cy="32" rx="16" ry="18" fill="#0d0015" />
    {/* Third eye on forehead */}
    <ellipse cx="40" cy="22" rx="4" ry="3" fill="#FF00FF" opacity="0.7" filter="url(#vyGlow)" />
    <ellipse cx="40" cy="22" rx="2.5" ry="2" fill="#ffffff" opacity="0.6" />
    <ellipse cx="40.5" cy="21.5" rx="0.8" ry="0.8" fill="#FF00FF" opacity="0.9" />
    {/* Regular eyes — half-lidded, knowing */}
    <ellipse cx="32" cy="31" rx="5" ry="4.5" fill="#0d0015" stroke="#FF00FF" strokeWidth="1" />
    <ellipse cx="48" cy="31" rx="5" ry="4.5" fill="#0d0015" stroke="#FF00FF" strokeWidth="1" />
    <circle cx="32" cy="31" r="3" fill="#FF00FF" opacity="0.85" />
    <circle cx="48" cy="31" r="3" fill="#FF00FF" opacity="0.85" />
    <circle cx="33.5" cy="29.5" r="1.2" fill="#ffffff" opacity="0.8" />
    <circle cx="49.5" cy="29.5" r="1.2" fill="#ffffff" opacity="0.8" />
    {/* Half-lid */}
    <path d="M27 30 Q32 27 37 30" fill="#1a0020" />
    <path d="M43 30 Q48 27 53 30" fill="#1a0020" />
    {/* Nose */}
    <path d="M38 36 Q40 40 42 36" stroke="#FF00FF" strokeWidth="0.8" fill="none" opacity="0.5" />
    {/* Mouth — slight smile, mysterious */}
    <path d="M33 41 Q40 46 47 41" stroke="#FF00FF" strokeWidth="1" fill="none" opacity="0.7" strokeLinecap="round" />
    {/* Headdress / crown thing */}
    <path d="M22 18 Q22 8 40 6 Q58 8 58 18" stroke="#FF00FF" strokeWidth="1.5" fill="none" opacity="0.5" />
    <circle cx="40" cy="6" r="3" fill="#FF00FF" opacity="0.7" filter="url(#vyGlow)" />
    <circle cx="28" cy="10" r="2" fill="#FF00FF" opacity="0.5" />
    <circle cx="52" cy="10" r="2" fill="#FF00FF" opacity="0.5" />
    {/* Aura outer glow */}
    <ellipse cx="40" cy="32" rx="19" ry="21" fill="none" stroke="#FF00FF" strokeWidth="1" opacity="0.3" filter="url(#vyGlow)" />
  </svg>
);

export const MoxiePortrait = ({ size = 80, className, style }: PortraitProps) => (
  <svg width={size} height={size} viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={style}>
    <defs>
      <radialGradient id="mxBg" cx="50%" cy="60%">
        <stop offset="0%" stopColor="#001020" />
        <stop offset="100%" stopColor="#000814" />
      </radialGradient>
    </defs>
    <rect width="80" height="80" fill="url(#mxBg)" />
    {/* Floating paperwork chaos */}
    {[{x:8,y:12,r:-15},{x:56,y:8,r:20},{x:62,y:45,r:-8},{x:5,y:50,r:10}].map((p, i) => (
      <rect key={i} x={p.x} y={p.y} width="10" height="14" rx="1" fill="#0080FF" opacity="0.15" stroke="#0080FF" strokeWidth="0.5" transform={`rotate(${p.r} ${p.x+5} ${p.y+7})`} />
    ))}
    {/* Body — bureaucratic suit */}
    <path d="M16 80 Q16 54 27 48 Q40 44 53 48 Q64 54 64 80 Z" fill="#0020FF" opacity="0.15" />
    <path d="M20 80 Q22 58 30 52 Q40 48 50 52 Q58 58 60 80 Z" fill="#0080FF" opacity="0.2" />
    {/* Neck tie */}
    <polygon points="40,54 37,62 40,76 43,62" fill="#0080FF" opacity="0.5" />
    {/* Head */}
    <ellipse cx="40" cy="33" rx="18" ry="20" fill="#001220" stroke="#0080FF" strokeWidth="1.5" />
    <ellipse cx="40" cy="33" rx="15" ry="17" fill="#000d18" />
    {/* Hair — swept back, chaotic */}
    <path d="M25 20 Q22 10 30 8 Q38 4 42 10 Q50 6 55 12 Q58 20 55 22" fill="#001220" stroke="#0080FF" strokeWidth="1" />
    <path d="M42 10 Q48 4 55 8" stroke="#0080FF" strokeWidth="0.6" fill="none" opacity="0.5" />
    {/* Eyes — wide, slightly manic */}
    <ellipse cx="32" cy="30" rx="6" ry="6" fill="#000d18" stroke="#0080FF" strokeWidth="1.2" />
    <ellipse cx="48" cy="30" rx="6" ry="6" fill="#000d18" stroke="#0080FF" strokeWidth="1.2" />
    <circle cx="32" cy="30" r="4" fill="#0080FF" opacity="0.9" />
    <circle cx="48" cy="30" r="4" fill="#0080FF" opacity="0.9" />
    <circle cx="33.5" cy="28.5" r="1.5" fill="#ffffff" opacity="0.9" />
    <circle cx="49.5" cy="28.5" r="1.5" fill="#ffffff" opacity="0.9" />
    {/* Glasses */}
    <rect x="25" y="24" width="16" height="12" rx="3" fill="none" stroke="#0080FF" strokeWidth="1.2" />
    <rect x="39" y="24" width="16" height="12" rx="3" fill="none" stroke="#0080FF" strokeWidth="1.2" />
    <line x1="41" y1="30" x2="39" y2="30" stroke="#0080FF" strokeWidth="1" />
    <line x1="25" y1="30" x2="20" y2="28" stroke="#0080FF" strokeWidth="1" />
    <line x1="55" y1="30" x2="60" y2="28" stroke="#0080FF" strokeWidth="1" />
    {/* Mouth — thin, bureaucratic smirk */}
    <path d="M33 41 Q40 43 47 41" stroke="#0080FF" strokeWidth="1" fill="none" opacity="0.7" strokeLinecap="round" />
    {/* Clipboard */}
    <rect x="54" y="44" width="16" height="22" rx="1" fill="#001220" stroke="#0080FF" strokeWidth="1" />
    <rect x="58" y="42" width="8" height="3" rx="1" fill="#0080FF" opacity="0.7" />
    {[0,1,2,3].map(i => (
      <line key={i} x1="56" y1={50 + i * 4} x2="68" y2={50 + i * 4} stroke="#0080FF" strokeWidth="0.5" opacity="0.5" />
    ))}
  </svg>
);

export const CrunchPortrait = ({ size = 80, className, style }: PortraitProps) => (
  <svg width={size} height={size} viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={style}>
    <defs>
      <filter id="crGlow"><feGaussianBlur stdDeviation="2" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    </defs>
    <rect width="80" height="80" fill="#100500" />
    {/* Machine body — wide, imposing */}
    <rect x="8" y="12" width="64" height="64" rx="4" fill="#0d0600" stroke="#FF6600" strokeWidth="2" />
    <rect x="10" y="14" width="60" height="60" rx="3" fill="none" stroke="#FF660033" strokeWidth="0.8" />
    {/* Screen / face area */}
    <rect x="14" y="16" width="52" height="32" rx="2" fill="#001400" stroke="#FF6600" strokeWidth="1" />
    {/* Screen scanlines */}
    {[...Array(8)].map((_, i) => (
      <line key={i} x1="14" y1={18 + i * 4} x2="66" y2={18 + i * 4} stroke="#FF6600" strokeWidth="0.2" opacity="0.2" />
    ))}
    {/* Face display */}
    {/* Eyes — large display segments */}
    <rect x="20" y="20" width="14" height="10" rx="2" fill="#1a0a00" stroke="#FF6600" strokeWidth="1" />
    <rect x="46" y="20" width="14" height="10" rx="2" fill="#1a0a00" stroke="#FF6600" strokeWidth="1" />
    <rect x="22" y="22" width="10" height="6" rx="1" fill="#FF6600" opacity="0.6" />
    <rect x="48" y="22" width="10" height="6" rx="1" fill="#FF6600" opacity="0.6" />
    <ellipse cx="23" cy="25" rx="1.5" ry="1.5" fill="#ffffff" opacity="0.7" />
    <ellipse cx="49" cy="25" rx="1.5" ry="1.5" fill="#ffffff" opacity="0.7" />
    {/* Mouth — 7-segment display style */}
    <rect x="18" y="35" width="44" height="8" rx="2" fill="#1a0a00" stroke="#FF660066" strokeWidth="0.8" />
    <text x="40" y="41.5" textAnchor="middle" fontSize="5.5" fill="#FF6600" fontFamily="monospace" fontWeight="bold">CRUNCH</text>
    {/* Product slots */}
    <rect x="14" y="52" width="52" height="18" rx="2" fill="#0d0500" stroke="#FF660066" strokeWidth="1" />
    {[0,1,2,3].map(i => (
      <rect key={i} x={16 + i * 13} y={54} width={11} height={14} rx="1" fill="#1a0a00" stroke="#FF6600" strokeWidth="0.6" />
    ))}
    <text x="18" y="63" fontSize="3" fill="#FF6600" fontFamily="monospace" opacity="0.7">A1</text>
    <text x="31" y="63" fontSize="3" fill="#FF6600" fontFamily="monospace" opacity="0.7">A2</text>
    <text x="44" y="63" fontSize="3" fill="#FF6600" fontFamily="monospace" opacity="0.7">A3</text>
    <text x="57" y="63" fontSize="3" fill="#FF6600" fontFamily="monospace" opacity="0.7">??</text>
    {/* Coin slot */}
    <rect x="32" y="68" width="16" height="5" rx="1" fill="#0d0500" stroke="#FF6600" strokeWidth="0.8" />
    <text x="40" y="72" textAnchor="middle" fontSize="2.5" fill="#FF6600" fontFamily="monospace">INSERT FEELING</text>
    {/* Buttons */}
    <circle cx="16" cy="48" r="3" fill="#FF6600" opacity="0.6" />
    <circle cx="26" cy="48" r="3" fill="#FF6600" opacity="0.4" />
    {/* Glow */}
    <rect x="8" y="12" width="64" height="64" rx="4" fill="none" stroke="#FF6600" strokeWidth="1" opacity="0.3" filter="url(#crGlow)" />
  </svg>
);

export const BloomPortrait = ({ size = 80, className, style }: PortraitProps) => (
  <svg width={size} height={size} viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={style}>
    <defs>
      <radialGradient id="blBg" cx="50%" cy="50%">
        <stop offset="0%" stopColor="#001a08" />
        <stop offset="100%" stopColor="#000d04" />
      </radialGradient>
      <filter id="blGlow"><feGaussianBlur stdDeviation="2" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    </defs>
    <rect width="80" height="80" fill="url(#blBg)" />
    {/* Floating spores */}
    {[...Array(8)].map((_, i) => (
      <circle key={i} cx={10 + i * 9} cy={8 + (i % 4) * 7} r={1 + (i % 3)} fill="#39FF14" opacity="0.3" />
    ))}
    {/* Body */}
    <path d="M16 80 Q16 54 26 48 Q40 44 54 48 Q64 54 64 80 Z" fill="#39FF14" opacity="0.12" />
    {/* Plant/flower crown */}
    {[...Array(7)].map((_, i) => {
      const angle = (-60 + i * 20) * Math.PI / 180;
      const cx = 40 + Math.cos(angle) * 20;
      const cy = 16 + Math.sin(angle) * 12;
      return (
        <g key={i}>
          <ellipse cx={cx} cy={cy} rx="5" ry="7" fill="#39FF14" opacity="0.5" transform={`rotate(${-60 + i * 20} ${cx} ${cy})`} />
          <circle cx={cx} cy={cy} r="2.5" fill="#FFFF00" opacity="0.7" />
        </g>
      );
    })}
    {/* Head */}
    <ellipse cx="40" cy="35" rx="18" ry="21" fill="#001a08" stroke="#39FF14" strokeWidth="1.5" />
    <ellipse cx="40" cy="35" rx="15" ry="18" fill="#000d04" />
    {/* Eyes — warm, earthy */}
    <ellipse cx="32" cy="31" rx="5.5" ry="5.5" fill="#000d04" stroke="#39FF14" strokeWidth="1.2" />
    <ellipse cx="48" cy="31" rx="5.5" ry="5.5" fill="#000d04" stroke="#39FF14" strokeWidth="1.2" />
    <circle cx="32" cy="31" r="3.5" fill="#39FF14" opacity="0.9" />
    <circle cx="48" cy="31" r="3.5" fill="#39FF14" opacity="0.9" />
    <circle cx="33.5" cy="29.5" r="1.5" fill="#ffffff" opacity="0.9" />
    <circle cx="49.5" cy="29.5" r="1.5" fill="#ffffff" opacity="0.9" />
    {/* Kind nose */}
    <path d="M37 37 Q40 39 43 37" stroke="#39FF14" strokeWidth="0.8" fill="none" opacity="0.6" />
    {/* Warm smile */}
    <path d="M31 43 Q40 50 49 43" stroke="#39FF14" strokeWidth="1.5" fill="none" opacity="0.8" strokeLinecap="round" />
    {/* Cheek blush flowers */}
    <circle cx="25" cy="38" r="3.5" fill="#39FF14" opacity="0.15" />
    <circle cx="55" cy="38" r="3.5" fill="#39FF14" opacity="0.15" />
    {/* Vines on side */}
    <path d="M22 50 Q15 55 14 65 Q16 70 20 68" stroke="#39FF14" strokeWidth="1" fill="none" opacity="0.5" strokeLinecap="round" />
    <path d="M58 50 Q65 55 66 65 Q64 70 60 68" stroke="#39FF14" strokeWidth="1" fill="none" opacity="0.5" strokeLinecap="round" />
    {/* Leaf hints */}
    <ellipse cx="14" cy="60" rx="5" ry="3" fill="#39FF14" opacity="0.3" transform="rotate(-30 14 60)" />
    <ellipse cx="66" cy="60" rx="5" ry="3" fill="#39FF14" opacity="0.3" transform="rotate(30 66 60)" />
    {/* Outer glow */}
    <ellipse cx="40" cy="35" rx="18" ry="21" fill="none" stroke="#39FF14" strokeWidth="0.8" opacity="0.3" filter="url(#blGlow)" />
  </svg>
);

export const ZaxPortrait = ({ size = 80, className, style }: PortraitProps) => (
  <svg width={size} height={size} viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={style}>
    <defs>
      <radialGradient id="zxBg" cx="50%" cy="50%">
        <stop offset="0%" stopColor="#001020" />
        <stop offset="100%" stopColor="#000818" />
      </radialGradient>
    </defs>
    <rect width="80" height="80" fill="url(#zxBg)" />
    {/* Glitch data fragments */}
    {[...Array(6)].map((_, i) => (
      <rect key={i} x={Math.random() * 70 + 2} y={Math.random() * 70 + 2} width={10 + i * 3} height="2" rx="0.5" fill="#0080FF" opacity="0.2" />
    ))}
    <rect x="5" y="10" width="20" height="2" rx="0.5" fill="#0080FF" opacity="0.2" />
    <rect x="55" y="25" width="18" height="2" rx="0.5" fill="#0080FF" opacity="0.2" />
    <rect x="3" y="55" width="14" height="2" rx="0.5" fill="#0080FF" opacity="0.2" />
    {/* Body — librarian robes */}
    <path d="M16 80 Q16 54 26 48 Q40 44 54 48 Q64 54 64 80 Z" fill="#0020FF" opacity="0.1" />
    {/* Book held up */}
    <rect x="52" y="44" width="18" height="24" rx="1" fill="#001020" stroke="#0080FF" strokeWidth="1" />
    <rect x="54" y="46" width="14" height="20" rx="0.5" fill="#001530" />
    {[0,1,2,3,4].map(i => (
      <line key={i} x1="55" y1={49 + i * 3.5} x2="67" y2={49 + i * 3.5} stroke="#0080FF" strokeWidth="0.4" opacity="0.5" />
    ))}
    <line x1="52" y1="48" x2="52" y2="68" stroke="#0080FF" strokeWidth="1.5" />
    {/* Head */}
    <ellipse cx="38" cy="34" rx="18" ry="20" fill="#001020" stroke="#0080FF" strokeWidth="1.5" />
    <ellipse cx="38" cy="34" rx="15" ry="17" fill="#000818" />
    {/* Glasses — oversized, round */}
    <circle cx="31" cy="30" r="7.5" fill="none" stroke="#0080FF" strokeWidth="1.5" />
    <circle cx="45" cy="30" r="7.5" fill="none" stroke="#0080FF" strokeWidth="1.5" />
    <line x1="38.5" y1="30" x2="37.5" y2="30" stroke="#0080FF" strokeWidth="1.5" />
    <line x1="23.5" y1="28" x2="20" y2="26" stroke="#0080FF" strokeWidth="1" />
    <line x1="52.5" y1="28" x2="56" y2="26" stroke="#0080FF" strokeWidth="1" />
    {/* Eyes behind glasses */}
    <circle cx="31" cy="30" r="4" fill="#0080FF" opacity="0.7" />
    <circle cx="45" cy="30" r="4" fill="#0080FF" opacity="0.7" />
    <circle cx="32.5" cy="28.5" r="1.5" fill="#ffffff" opacity="0.8" />
    <circle cx="46.5" cy="28.5" r="1.5" fill="#ffffff" opacity="0.8" />
    {/* Data-stream hair */}
    <path d="M24 20 Q20 10 24 6 Q32 8 34 14" stroke="#0080FF" strokeWidth="0.8" fill="none" opacity="0.5" />
    <path d="M38 17 Q38 8 42 6 Q46 10 44 16" stroke="#0080FF" strokeWidth="0.8" fill="none" opacity="0.5" />
    {/* Mouth — pursed, thinking */}
    <path d="M32 42 Q38 44 44 42" stroke="#0080FF" strokeWidth="1" fill="none" opacity="0.6" strokeLinecap="round" />
    {/* Floating text snippets */}
    <text x="5" y="40" fontSize="4" fill="#0080FF" fontFamily="monospace" opacity="0.2">01101</text>
    <text x="5" y="48" fontSize="4" fill="#0080FF" fontFamily="monospace" opacity="0.15">ERROR</text>
  </svg>
);

export const Oracle9Portrait = ({ size = 80, className, style }: PortraitProps) => (
  <svg width={size} height={size} viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={style}>
    <defs>
      <radialGradient id="orBg" cx="50%" cy="50%">
        <stop offset="0%" stopColor="#1a1400" />
        <stop offset="100%" stopColor="#0d0a00" />
      </radialGradient>
      <filter id="orGlow"><feGaussianBlur stdDeviation="2.5" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    </defs>
    <rect width="80" height="80" fill="url(#orBg)" />
    {/* Sacred geometry background rings */}
    <circle cx="40" cy="40" r="36" fill="none" stroke="#FFFF00" strokeWidth="0.4" opacity="0.2" />
    <circle cx="40" cy="40" r="28" fill="none" stroke="#FFFF00" strokeWidth="0.3" opacity="0.15" />
    {[...Array(8)].map((_, i) => {
      const angle = i * 45 * Math.PI / 180;
      return <line key={i} x1="40" y1="40" x2={40 + Math.cos(angle) * 36} y2={40 + Math.sin(angle) * 36} stroke="#FFFF00" strokeWidth="0.3" opacity="0.12" />;
    })}
    {/* Body — ancient machine */}
    <rect x="16" y="50" width="48" height="30" rx="3" fill="#1a1400" stroke="#FFFF00" strokeWidth="1.2" />
    {[0,1,2].map(i => (
      <rect key={i} x={20 + i * 14} y={56} width={10} height={8} rx="1" fill="#0d0a00" stroke="#FFFF0044" strokeWidth="0.6" />
    ))}
    {/* Head — ancient mechanical oracle */}
    <ellipse cx="40" cy="34" rx="21" ry="22" fill="#1a1400" stroke="#FFFF00" strokeWidth="2" />
    {/* Face — geometric, non-human */}
    <polygon points="40,14 52,22 52,46 40,54 28,46 28,22" fill="#0d0a00" stroke="#FFFF00" strokeWidth="1" />
    {/* Inner ring */}
    <circle cx="40" cy="34" r="12" fill="none" stroke="#FFFF00" strokeWidth="0.8" />
    {/* Eyes — hexagonal panels */}
    <polygon points="32,28 36,26 38,28 36,32 32,32 30,30" fill="#1a1400" stroke="#FFFF00" strokeWidth="0.8" />
    <polygon points="48,28 52,26 54,28 52,32 48,32 46,30" fill="#1a1400" stroke="#FFFF00" strokeWidth="0.8" />
    <circle cx="34" cy="29" r="2.5" fill="#FFFF00" opacity="0.8" filter="url(#orGlow)" />
    <circle cx="50" cy="29" r="2.5" fill="#FFFF00" opacity="0.8" filter="url(#orGlow)" />
    <circle cx="34.8" cy="28.2" r="0.8" fill="#ffffff" opacity="0.8" />
    <circle cx="50.8" cy="28.2" r="0.8" fill="#ffffff" opacity="0.8" />
    {/* Mouth — data display */}
    <rect x="30" y="38" width="20" height="8" rx="1" fill="#0d0a00" stroke="#FFFF0066" strokeWidth="0.8" />
    <text x="40" y="44.5" textAnchor="middle" fontSize="4" fill="#FFFF00" fontFamily="monospace" opacity="0.9">9-9-9</text>
    {/* Geometric accents */}
    <circle cx="40" cy="34" r="3" fill="#FFFF00" opacity="0.3" filter="url(#orGlow)" />
    {/* Outer glow */}
    <ellipse cx="40" cy="34" rx="21" ry="22" fill="none" stroke="#FFFF00" strokeWidth="1" opacity="0.3" filter="url(#orGlow)" />
  </svg>
);

export const MadameNeonPortrait = ({ size = 80, className, style }: PortraitProps) => (
  <svg width={size} height={size} viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={style}>
    <defs>
      <radialGradient id="mnBg" cx="50%" cy="60%">
        <stop offset="0%" stopColor="#1a0500" />
        <stop offset="100%" stopColor="#0d0300" />
      </radialGradient>
      <filter id="mnGlow"><feGaussianBlur stdDeviation="2" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    </defs>
    <rect width="80" height="80" fill="url(#mnBg)" />
    {/* Hat — huge, flamboyant */}
    <ellipse cx="40" cy="16" rx="28" ry="5" fill="#FF6600" opacity="0.7" />
    <rect x="18" y="5" width="44" height="12" rx="2" fill="#1a0500" stroke="#FF6600" strokeWidth="1.2" />
    <text x="40" y="13" textAnchor="middle" fontSize="4" fill="#FF6600" fontFamily="monospace">MADAME</text>
    {/* Big hat brim again */}
    <ellipse cx="40" cy="16" rx="32" ry="6" fill="#FF6600" opacity="0.4" />
    {/* Body */}
    <path d="M14 80 Q14 52 24 46 Q40 42 56 46 Q66 52 66 80 Z" fill="#FF6600" opacity="0.15" />
    {/* Clown collar */}
    {[...Array(8)].map((_, i) => {
      const angle = (-60 + i * 17) * Math.PI / 180;
      return <ellipse key={i} cx={40 + Math.cos(angle) * 20} cy={54 + Math.sin(angle) * 8} rx="5" ry="3.5" fill={i % 2 === 0 ? '#FF6600' : '#FF00FF'} opacity="0.5" />;
    })}
    {/* Head */}
    <ellipse cx="40" cy="36" rx="19" ry="20" fill="#1a0500" stroke="#FF6600" strokeWidth="1.5" />
    {/* Clown face paint — white */}
    <ellipse cx="40" cy="36" rx="16" ry="18" fill="#1a0a00" />
    <ellipse cx="40" cy="36" rx="13" ry="14" fill="#ffffff" opacity="0.08" />
    {/* Nose — big round red */}
    <circle cx="40" cy="36" r="4.5" fill="#FF0000" opacity="0.9" filter="url(#mnGlow)" />
    <circle cx="38.5" cy="35" r="1.5" fill="#ffffff" opacity="0.4" />
    {/* Eyes — dramatic, painted */}
    <ellipse cx="30" cy="29" rx="7" ry="6" fill="#000d00" stroke="#FF6600" strokeWidth="1.5" />
    <ellipse cx="50" cy="29" rx="7" ry="6" fill="#000d00" stroke="#FF6600" strokeWidth="1.5" />
    <star-lash/>
    <path d="M25 25 Q30 22 35 25" fill="#FF6600" opacity="0.8" />
    <path d="M45 25 Q50 22 55 25" fill="#FF6600" opacity="0.8" />
    <circle cx="30" cy="30" r="4" fill="#FF6600" opacity="0.9" />
    <circle cx="50" cy="30" r="4" fill="#FF6600" opacity="0.9" />
    <circle cx="31.5" cy="28.5" r="1.5" fill="#ffffff" opacity="0.9" />
    <circle cx="51.5" cy="28.5" r="1.5" fill="#ffffff" opacity="0.9" />
    {/* Mouth — huge painted grin */}
    <path d="M25 44 Q40 58 55 44" stroke="#FF6600" strokeWidth="2.5" fill="none" strokeLinecap="round" />
    <path d="M26 43 Q40 54 54 43" stroke="#FF0000" strokeWidth="1" fill="none" strokeLinecap="round" opacity="0.5" />
    {/* Star on cheek */}
    <polygon points="24,38 25,41 28,41 26,43 27,46 24,44 21,46 22,43 20,41 23,41" fill="#FF6600" opacity="0.6" />
    {/* Glow */}
    <ellipse cx="40" cy="36" rx="19" ry="20" fill="none" stroke="#FF6600" strokeWidth="0.8" opacity="0.3" filter="url(#mnGlow)" />
  </svg>
);

const PORTRAIT_COMPONENTS: Record<string, React.FC<PortraitProps>> = {
  'zephyr': ZephyrPortrait,
  'loco': LocoPortrait,
  'glitch': GlitchPortrait,
  'vyrex': VyrexPortrait,
  'moxie': MoxiePortrait,
  'crunch': CrunchPortrait,
  'bloom': BloomPortrait,
  'zax': ZaxPortrait,
  'oracle-9': Oracle9Portrait,
  'madame-neon': MadameNeonPortrait,
};

export const CharacterPortrait = ({ characterId, size = 80, className, style }: { characterId: string } & PortraitProps) => {
  const [imgError, setImgError] = React.useState(false);
  const Component = PORTRAIT_COMPONENTS[characterId];

  if (!imgError) {
    return (
      <img
        src={`${import.meta.env.BASE_URL}images/${characterId}.png`}
        alt={characterId}
        width={size}
        height={size}
        className={className}
        style={{ objectFit: 'cover', imageRendering: 'pixelated', ...style }}
        onError={() => setImgError(true)}
      />
    );
  }

  if (!Component) {
    return (
      <svg width={size} height={size} viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={style}>
        <rect width="80" height="80" fill="#000000" />
        <circle cx="40" cy="35" r="18" fill="none" stroke="#ffffff33" strokeWidth="1.5" />
        <text x="40" y="42" textAnchor="middle" fontSize="20" fill="#ffffff44">◈</text>
      </svg>
    );
  }
  return <Component size={size} className={className} style={style} />;
};
