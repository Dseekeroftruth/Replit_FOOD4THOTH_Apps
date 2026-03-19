import React from 'react';

interface SpriteProps {
  size?: number;
  className?: string;
  style?: React.CSSProperties;
}

export const BusPassSprite = ({ size = 40, className, style }: SpriteProps) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={style}>
    <defs>
      <linearGradient id="bpGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#00FFFF" />
        <stop offset="50%" stopColor="#0080FF" />
        <stop offset="100%" stopColor="#FF00FF" />
      </linearGradient>
      <linearGradient id="bpShine" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#ffffff" stopOpacity="0.3" />
        <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
      </linearGradient>
      <filter id="bpGlow"><feGaussianBlur stdDeviation="1" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    </defs>
    <rect x="3" y="9" width="34" height="22" rx="2" fill="#001520" stroke="#00FFFF" strokeWidth="1.5" />
    <rect x="3" y="9" width="34" height="22" rx="2" fill="url(#bpGrad)" opacity="0.15" />
    <rect x="3" y="9" width="34" height="8" rx="2" fill="url(#bpShine)" />
    <rect x="5" y="11" width="8" height="5" rx="1" fill="#00FFFF" opacity="0.7" />
    <text x="15" y="16.5" fontSize="4" fill="#00FFFF" fontFamily="monospace" fontWeight="bold">COSMIC</text>
    <text x="15" y="21" fontSize="3.5" fill="#00FFFF88" fontFamily="monospace">BUS PASS</text>
    <line x1="5" y1="24" x2="35" y2="24" stroke="#00FFFF" strokeWidth="0.4" strokeDasharray="2,1" />
    <text x="5" y="29" fontSize="3" fill="#00FFFF66" fontFamily="monospace">◈◈◈◈◈◈◈◈◈◈◈</text>
    {[...Array(3)].map((_, i) => (
      <rect key={i} x={5 + i * 5} y={27} width={4} height={1} rx="0.5" fill="#00FFFF" opacity="0.4" />
    ))}
    <rect x="3" y="9" width="34" height="22" rx="2" fill="none" stroke="#00FFFF" strokeWidth="1.5" filter="url(#bpGlow)" />
    <rect x="4" y="10" width="32" height="20" rx="1.5" fill="none" stroke="#00FFFF22" strokeWidth="0.5" />
  </svg>
);

export const ManifestoSprite = ({ size = 40, className, style }: SpriteProps) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={style}>
    <defs>
      <linearGradient id="mfGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FF00FF" />
        <stop offset="100%" stopColor="#800080" />
      </linearGradient>
    </defs>
    <path d="M8 5 L32 5 L34 35 L6 35 Z" fill="#1a0020" stroke="#FF00FF" strokeWidth="1.2" />
    <path d="M8 5 L12 3 L34 5 L32 7 Z" fill="#FF00FF" opacity="0.6" />
    <path d="M8 5 Q10 8 9 12 Q7 16 9 20 Q10 24 8 28 Q7 32 8 35 L6 35 Q5 32 6 28 Q7 24 6 20 Q4 16 6 12 Q8 8 7 5 Z" fill="#FF00FF" opacity="0.2" />
    <text x="10" y="13" fontSize="3.5" fill="#FF00FF" fontFamily="monospace" fontWeight="bold">WHEN THE</text>
    <text x="10" y="17.5" fontSize="3.5" fill="#FF00FF" fontFamily="monospace" fontWeight="bold">GOING GETS</text>
    <text x="10" y="22" fontSize="3.5" fill="#FF00FF" fontFamily="monospace" fontWeight="bold">WEIRD</text>
    <line x1="10" y1="23.5" x2="30" y2="23.5" stroke="#FF00FF" strokeWidth="0.4" />
    {[0,1,2].map(i => <line key={i} x1="10" y1={26 + i * 2.5} x2={28 - i * 3} y2={26 + i * 2.5} stroke="#FF00FF" strokeWidth="0.4" strokeOpacity="0.5" />)}
    <path d="M28 30 L32 28 L31 34 Z" fill="#FF00FF" opacity="0.6" />
  </svg>
);

export const SlotTokenSprite = ({ size = 40, className, style }: SpriteProps) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={style}>
    <defs>
      <radialGradient id="stGrad" cx="40%" cy="35%">
        <stop offset="0%" stopColor="#FFDD00" />
        <stop offset="60%" stopColor="#FF8800" />
        <stop offset="100%" stopColor="#FF4400" />
      </radialGradient>
      <filter id="stGlow"><feGaussianBlur stdDeviation="2" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    </defs>
    <circle cx="20" cy="20" r="16" fill="#FF6600" opacity="0.3" filter="url(#stGlow)" />
    <circle cx="20" cy="20" r="14" fill="url(#stGrad)" />
    <circle cx="20" cy="20" r="14" fill="none" stroke="#FFDD00" strokeWidth="1.5" />
    <circle cx="20" cy="20" r="11" fill="none" stroke="#FF880044" strokeWidth="0.8" strokeDasharray="2,1" />
    <ellipse cx="16" cy="16" rx="4" ry="3" fill="#ffffff" opacity="0.15" transform="rotate(-15 16 16)" />
    <circle cx="17" cy="18" r="2.5" fill="#1a0800" />
    <circle cx="23" cy="18" r="2.5" fill="#1a0800" />
    <circle cx="17.8" cy="17.2" r="0.8" fill="#ffffff" opacity="0.7" />
    <circle cx="23.8" cy="17.2" r="0.8" fill="#ffffff" opacity="0.7" />
    <path d="M15 23 Q20 27 25 23" stroke="#1a0800" strokeWidth="1.5" strokeLinecap="round" fill="none" />
    <text x="18" y="35" fontSize="3" fill="#FF6600" fontFamily="monospace" opacity="0.8">ϕ</text>
    <circle cx="20" cy="20" r="14" fill="none" stroke="#FFDD00" strokeWidth="0.5" opacity="0.4" filter="url(#stGlow)" />
  </svg>
);

export const FrequencyCrystalSprite = ({ size = 40, className, style }: SpriteProps) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={style}>
    <defs>
      <linearGradient id="fcGrad" x1="0.3" y1="0" x2="0.7" y2="1">
        <stop offset="0%" stopColor="#FFFF00" />
        <stop offset="40%" stopColor="#FF00FF" />
        <stop offset="100%" stopColor="#0080FF" />
      </linearGradient>
      <filter id="fcGlow"><feGaussianBlur stdDeviation="2.5" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    </defs>
    <polygon points="20,3 28,12 25,30 20,35 15,30 12,12" fill="url(#fcGrad)" opacity="0.85" />
    <polygon points="20,3 28,12 25,30 20,35 15,30 12,12" fill="none" stroke="#FFFF00" strokeWidth="1" />
    <polygon points="20,3 28,12 20,18" fill="#ffffff" opacity="0.25" />
    <polygon points="20,18 28,12 25,30" fill="#FF00FF" opacity="0.2" />
    <polygon points="20,18 25,30 20,35 15,30" fill="#0080FF" opacity="0.3" />
    <polygon points="20,18 15,30 12,12" fill="#FFFF00" opacity="0.2" />
    <line x1="20" y1="3" x2="20" y2="18" stroke="#ffffff" strokeWidth="0.5" opacity="0.6" />
    <line x1="28" y1="12" x2="15" y2="30" stroke="#ffffff" strokeWidth="0.3" opacity="0.4" />
    <line x1="12" y1="12" x2="25" y2="30" stroke="#ffffff" strokeWidth="0.3" opacity="0.4" />
    <polygon points="20,3 28,12 25,30 20,35 15,30 12,12" fill="none" stroke="#FFFF00" strokeWidth="1.5" opacity="0.6" filter="url(#fcGlow)" />
    <circle cx="20" cy="18" r="2" fill="#ffffff" opacity="0.5" />
  </svg>
);

export const GlitchTapeSprite = ({ size = 40, className, style }: SpriteProps) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={style}>
    <defs>
      <filter id="gtGlow"><feGaussianBlur stdDeviation="1.5" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    </defs>
    <rect x="4" y="10" width="32" height="22" rx="2" fill="#001800" stroke="#39FF14" strokeWidth="1.5" />
    <rect x="4" y="10" width="32" height="5" fill="#39FF14" opacity="0.15" />
    <rect x="7" y="14" width="26" height="14" rx="1" fill="#003300" stroke="#39FF1466" strokeWidth="0.8" />
    <circle cx="14" cy="21" r="4.5" fill="#002200" stroke="#39FF14" strokeWidth="0.8" />
    <circle cx="26" cy="21" r="4.5" fill="#002200" stroke="#39FF14" strokeWidth="0.8" />
    <circle cx="14" cy="21" r="2.5" fill="#39FF14" opacity="0.3" />
    <circle cx="26" cy="21" r="2.5" fill="#39FF14" opacity="0.3" />
    <path d="M18.5 21 Q20 19 21.5 21" stroke="#39FF14" strokeWidth="0.8" fill="none" strokeLinecap="round" />
    <text x="6" y="33" fontSize="3.5" fill="#39FF14" fontFamily="monospace" opacity="0.9">VHS ◈ GLITCHED</text>
    <line x1="4" y1="17" x2="36" y2="17" stroke="#39FF14" strokeWidth="0.3" opacity="0.4" />
    {[0,1,2].map(i => <rect key={i} x={5 + i * 12} y={10} width={3} height={1} rx="0.5" fill="#39FF14" opacity="0.8" />)}
    <rect x="3" y="22" width="7" height="1.5" fill="#39FF14" opacity="0.6" />
    <rect x="18" y="13" width="5" height="1" fill="#39FF14" opacity="0.4" />
    <rect x="4" y="10" width="32" height="22" rx="2" fill="none" stroke="#39FF14" strokeWidth="1.5" filter="url(#gtGlow)" opacity="0.5" />
  </svg>
);

export const TempIdentitySprite = ({ size = 40, className, style }: SpriteProps) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={style}>
    <rect x="5" y="7" width="30" height="28" rx="2" fill="#1a0a00" stroke="#FF6600" strokeWidth="1.5" />
    <rect x="5" y="7" width="30" height="9" rx="2" fill="#FF6600" opacity="0.7" />
    <text x="8" y="13.5" fontSize="3.8" fill="#ffffff" fontFamily="monospace" fontWeight="bold">TEMP BARISTA</text>
    <text x="8" y="17" fontSize="3" fill="#FF6600" fontFamily="monospace">IDENTITY CARD</text>
    <rect x="8" y="19" width="10" height="11" rx="1" fill="#FF660022" stroke="#FF660066" strokeWidth="0.8" />
    <circle cx="13" cy="22" r="2.5" fill="#FF6600" opacity="0.5" />
    <path d="M9 29 Q13 25 17 29" fill="#FF6600" opacity="0.4" />
    <path d="M22 22 Q26 20 26 24 Q26 27 22 27 L21 30" stroke="#FF6600" strokeWidth="1.2" fill="none" strokeLinecap="round" />
    <ellipse cx="21" cy="22" rx="1" ry="0.5" fill="#FF6600" opacity="0.6" />
    <text x="20" y="24" fontSize="3" fill="#FF6600" fontFamily="monospace" opacity="0.8">☕</text>
    {[0,1,2].map(i => <line key={i} x1="20" y1={27 + i * 2} x2={32} y2={27 + i * 2} stroke="#FF666666" strokeWidth="0.5" />)}
    <circle cx="20" cy="7" r="2" fill="#FF6600" opacity="0.6" />
    <line x1="20" y1="5" x2="20" y2="7" stroke="#FF6600" strokeWidth="1" />
  </svg>
);

export const ImpossibleSeedSprite = ({ size = 40, className, style }: SpriteProps) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={style}>
    <defs>
      <radialGradient id="isGrad" cx="45%" cy="40%">
        <stop offset="0%" stopColor="#ffffff" />
        <stop offset="30%" stopColor="#39FF14" />
        <stop offset="80%" stopColor="#00FF88" />
        <stop offset="100%" stopColor="#006633" />
      </radialGradient>
      <filter id="isGlow"><feGaussianBlur stdDeviation="3" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    </defs>
    <circle cx="20" cy="20" r="12" fill="#39FF14" opacity="0.2" filter="url(#isGlow)" />
    {[0,45,90,135,180,225,270,315].map((angle, i) => {
      const rad = (angle * Math.PI) / 180;
      const len = 6 + (i % 3) * 2;
      return <line key={i} x1={20} y1={20} x2={20 + Math.cos(rad) * len} y2={20 + Math.sin(rad) * len} stroke="#39FF14" strokeWidth="0.6" opacity="0.5" strokeLinecap="round" />;
    })}
    <ellipse cx="20" cy="20" rx="7" ry="9" fill="url(#isGrad)" transform="rotate(-15 20 20)" />
    <ellipse cx="20" cy="20" rx="7" ry="9" fill="none" stroke="#39FF14" strokeWidth="1" transform="rotate(-15 20 20)" />
    <ellipse cx="18" cy="17" rx="3" ry="4" fill="#ffffff" opacity="0.2" transform="rotate(-15 18 17)" />
    <path d="M19 14 Q20 18 21 14" stroke="#39FF14" strokeWidth="0.8" fill="none" opacity="0.6" />
    <circle cx="20" cy="20" r="2" fill="#ffffff" opacity="0.4" />
    <circle cx="20" cy="20" r="12" fill="none" stroke="#39FF14" strokeWidth="0.5" opacity="0.4" filter="url(#isGlow)" />
  </svg>
);

export const OracleKeySprite = ({ size = 40, className, style }: SpriteProps) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={style}>
    <defs>
      <filter id="okGlow"><feGaussianBlur stdDeviation="1.5" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      <linearGradient id="okGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FFFF00" />
        <stop offset="100%" stopColor="#FF8800" />
      </linearGradient>
    </defs>
    <circle cx="13" cy="14" r="7" fill="#1a1400" stroke="#FFFF00" strokeWidth="1.5" />
    <circle cx="13" cy="14" r="4" fill="none" stroke="#FFFF00" strokeWidth="0.8" />
    <polygon points="13,9 14.5,12 18,12 15.5,14.5 16.5,18 13,16 9.5,18 10.5,14.5 8,12 11.5,12" fill="url(#okGrad)" opacity="0.8" />
    <line x1="20" y1="14" x2="36" y2="14" stroke="#FFFF00" strokeWidth="2.5" strokeLinecap="round" />
    <rect x="30" y="14" width="3" height="5" rx="0.5" fill="#FFFF00" />
    <rect x="25" y="14" width="2.5" height="4" rx="0.5" fill="#FFFF00" />
    <circle cx="13" cy="14" r="2" fill="#FFFF00" opacity="0.4" />
    <path d="M8 8 L10 10 L8 12" stroke="#FFFF00" strokeWidth="0.5" fill="none" opacity="0.4" />
    <path d="M18 8 L16 10 L18 12" stroke="#FFFF00" strokeWidth="0.5" fill="none" opacity="0.4" />
    <line x1="20" y1="14" x2="36" y2="14" stroke="#FFFF00" strokeWidth="2" opacity="0.4" filter="url(#okGlow)" />
    <circle cx="13" cy="14" r="7" fill="none" stroke="#FFFF00" strokeWidth="1" opacity="0.4" filter="url(#okGlow)" />
  </svg>
);

export const SecretSnackSprite = ({ size = 40, className, style }: SpriteProps) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={style}>
    <defs>
      <linearGradient id="ssGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FF6600" />
        <stop offset="100%" stopColor="#CC4400" />
      </linearGradient>
    </defs>
    <path d="M7 14 Q6 13 8 12 L32 12 Q34 13 33 14 L33 30 Q33 32 31 32 L9 32 Q7 32 7 30 Z" fill="#1a0800" stroke="#FF6600" strokeWidth="1.2" />
    <path d="M7 14 L33 14 L33 18 L7 18 Z" fill="url(#ssGrad)" opacity="0.8" />
    <path d="M8 12 Q10 10 20 10 Q30 10 32 12" stroke="#FF6600" strokeWidth="0.8" fill="none" />
    <path d="M8 12 Q9 9 10 12" stroke="#FF6600" strokeWidth="0.5" fill="none" opacity="0.6" />
    <path d="M30 12 Q31 9 32 12" stroke="#FF6600" strokeWidth="0.5" fill="none" opacity="0.6" />
    <text x="8.5" y="23" fontSize="3.2" fill="#FF6600" fontFamily="monospace" fontWeight="bold">WHAT YOU</text>
    <text x="8.5" y="27" fontSize="3.2" fill="#FF6600" fontFamily="monospace">ACTUALLY NEED</text>
    <text x="8.5" y="30.5" fontSize="2.5" fill="#FF666666" fontFamily="monospace">FLAVOR: VALIDATION</text>
    <rect x="7" y="14" width="2" height="18" fill="#FF6600" opacity="0.2" />
    <rect x="31" y="14" width="2" height="18" fill="#FF6600" opacity="0.2" />
    <rect x="16" y="15.5" width="8" height="1" rx="0.5" fill="#ffffff" opacity="0.2" />
  </svg>
);

export const RitualTokenSprite = ({ size = 40, className, style }: SpriteProps) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={style}>
    <defs>
      <radialGradient id="rtGrad" cx="40%" cy="35%">
        <stop offset="0%" stopColor="#66FF44" />
        <stop offset="60%" stopColor="#39FF14" />
        <stop offset="100%" stopColor="#007700" />
      </radialGradient>
      <filter id="rtGlow"><feGaussianBlur stdDeviation="2" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    </defs>
    <circle cx="20" cy="20" r="16" fill="#39FF14" opacity="0.2" filter="url(#rtGlow)" />
    <circle cx="20" cy="20" r="14" fill="url(#rtGrad)" />
    <circle cx="20" cy="20" r="14" fill="none" stroke="#39FF14" strokeWidth="1.5" />
    <circle cx="20" cy="20" r="10" fill="none" stroke="#39FF1444" strokeWidth="0.8" strokeDasharray="2,1.5" />
    <ellipse cx="16" cy="16" rx="4" ry="3" fill="#ffffff" opacity="0.2" transform="rotate(-15 16 16)" />
    <ellipse cx="16" cy="18" rx="2.5" ry="1.8" fill="#002200" />
    <ellipse cx="24" cy="18" rx="2.5" ry="1.8" fill="#002200" />
    <ellipse cx="16.8" cy="17.2" rx="0.8" ry="0.8" fill="#ffffff" opacity="0.8" />
    <ellipse cx="24.8" cy="17.2" rx="0.8" ry="0.8" fill="#ffffff" opacity="0.8" />
    <path d="M15 23 Q20 27.5 25 23" stroke="#002200" strokeWidth="1.8" strokeLinecap="round" fill="none" />
    <text x="8" y="33" fontSize="3" fill="#39FF14" fontFamily="monospace">◈ ARCADE ◈</text>
    <circle cx="20" cy="20" r="14" fill="none" stroke="#39FF14" strokeWidth="0.5" opacity="0.5" filter="url(#rtGlow)" />
  </svg>
);

export const MysteryBoxSprite = ({ size = 40, className, style }: SpriteProps) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={style}>
    <defs>
      <filter id="mbGlow"><feGaussianBlur stdDeviation="2" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    </defs>
    <rect x="7" y="17" width="26" height="20" rx="1.5" fill="#1a0020" stroke="#FF00FF" strokeWidth="1.2" />
    <path d="M7 17 L20 10 L33 17" stroke="#FF00FF" strokeWidth="1.2" fill="none" />
    <polygon points="20,10 7,17 33,17" fill="#FF00FF" opacity="0.2" />
    <rect x="7" y="16" width="26" height="3" fill="#FF00FF" opacity="0.3" />
    <line x1="20" y1="17" x2="20" y2="37" stroke="#FF00FF" strokeWidth="1.5" />
    <line x1="7" y1="27" x2="33" y2="27" stroke="#FF00FF" strokeWidth="1" />
    <path d="M17 17 Q20 13 23 17 Q20 20 17 17 Z" fill="#FF00FF" opacity="0.5" />
    {[...Array(8)].map((_, i) => {
      const x = 8 + (i % 4) * 6;
      const y = 19 + Math.floor(i / 4) * 6;
      return <rect key={i} x={x} y={y} width={1.5} height={1.5} fill="#FF00FF" opacity="0.2" />;
    })}
    <rect x="7" y="17" width="26" height="20" rx="1.5" fill="none" stroke="#FF00FF" strokeWidth="1" filter="url(#mbGlow)" opacity="0.5" />
    <text x="11" y="32" fontSize="3" fill="#FF00FF88" fontFamily="monospace">?   ?   ?</text>
  </svg>
);

export const MemoryFragmentSprite = ({ size = 40, color = '#FF6600', className, style }: SpriteProps & { color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={style}>
    <defs>
      <radialGradient id="mfragGrad" cx="50%" cy="40%">
        <stop offset="0%" stopColor="#ffffff" />
        <stop offset="40%" stopColor={color} />
        <stop offset="100%" stopColor={color} stopOpacity="0.3" />
      </radialGradient>
      <filter id="mfragGlow"><feGaussianBlur stdDeviation="2.5" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    </defs>
    <polygon points="20,4 26,14 36,18 28,26 29,36 20,31 11,36 12,26 4,18 14,14" fill="url(#mfragGrad)" opacity="0.9" />
    <polygon points="20,4 26,14 36,18 28,26 29,36 20,31 11,36 12,26 4,18 14,14" fill="none" stroke={color} strokeWidth="1.2" />
    <polygon points="20,4 26,14 20,12" fill="#ffffff" opacity="0.3" />
    <polygon points="20,12 26,14 28,26 20,22" fill={color} opacity="0.25" />
    <polygon points="20,12 20,22 12,26 14,14" fill={color} opacity="0.15" />
    <polygon points="20,22 28,26 29,36 20,31 11,36 12,26" fill={color} opacity="0.2" />
    <circle cx="20" cy="15" r="2.5" fill="#ffffff" opacity="0.5" />
    <polygon points="20,4 26,14 36,18 28,26 29,36 20,31 11,36 12,26 4,18 14,14" fill="none" stroke={color} strokeWidth="1" opacity="0.6" filter="url(#mfragGlow)" />
    {[30,45,60,150,165,180].map((a, i) => {
      const rad = a * Math.PI / 180;
      return <line key={i} x1={20 + Math.cos(rad) * 16} y1={20 + Math.sin(rad) * 16} x2={20 + Math.cos(rad) * 19} y2={20 + Math.sin(rad) * 19} stroke={color} strokeWidth="0.8" opacity="0.5" />;
    })}
  </svg>
);

export const TarotCardSprite = ({ size = 40, color = '#FF00FF', symbol = '◈', className, style }: SpriteProps & { color?: string; symbol?: string }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={style}>
    <defs>
      <linearGradient id="tcGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#0d0020" />
        <stop offset="100%" stopColor="#200040" />
      </linearGradient>
      <filter id="tcGlow"><feGaussianBlur stdDeviation="1" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    </defs>
    <rect x="6" y="3" width="28" height="34" rx="2" fill="url(#tcGrad)" stroke={color} strokeWidth="1.5" />
    <rect x="8" y="5" width="24" height="30" rx="1.5" fill="none" stroke={color} strokeWidth="0.5" opacity="0.4" />
    <rect x="9" y="6" width="22" height="14" rx="1" fill={color} opacity="0.12" />
    {[0,1,2,3].map(i => (
      <line key={i} x1={10 + i * 6} y1="7" x2={10 + i * 6} y2="19" stroke={color} strokeWidth="0.3" opacity="0.3" />
    ))}
    {[0,1,2].map(i => (
      <line key={i} x1="10" y1={8 + i * 4} x2="32" y2={8 + i * 4} stroke={color} strokeWidth="0.3" opacity="0.3" />
    ))}
    <text x="20" y="16" textAnchor="middle" fontSize="10" fill={color} fontFamily="monospace" filter="url(#tcGlow)">{symbol}</text>
    <line x1="9" y1="22" x2="31" y2="22" stroke={color} strokeWidth="0.6" opacity="0.5" />
    <text x="20" y="27" textAnchor="middle" fontSize="3.5" fill={color} fontFamily="monospace" opacity="0.8">NEON</text>
    <text x="20" y="31" textAnchor="middle" fontSize="3.5" fill={color} fontFamily="monospace" opacity="0.8">SERPENT</text>
    <text x="20" y="35" textAnchor="middle" fontSize="3" fill={color} fontFamily="monospace" opacity="0.5">TAROT</text>
    <rect x="6" y="3" width="28" height="34" rx="2" fill="none" stroke={color} strokeWidth="1" filter="url(#tcGlow)" opacity="0.4" />
  </svg>
);

const ITEM_SPRITES: Record<string, React.FC<SpriteProps>> = {
  'bus-pass': BusPassSprite,
  'manifesto': ManifestoSprite,
  'slot-token': SlotTokenSprite,
  'frequency-crystal': FrequencyCrystalSprite,
  'glitch-tape': GlitchTapeSprite,
  'temp-identity': TempIdentitySprite,
  'impossible-seed': ImpossibleSeedSprite,
  'oracle-key': OracleKeySprite,
  'crunch-snack': SecretSnackSprite,
  'ritual-token': RitualTokenSprite,
  'mystery-box': MysteryBoxSprite,
};

const MEMORY_COLORS: Record<string, string> = {
  'memory-fragment-1': '#00FFFF',
  'memory-fragment-2': '#39FF14',
  'memory-fragment-3': '#39FF14',
  'memory-fragment-4': '#FF6600',
  'memory-fragment-5': '#FF00FF',
};

const TAROT_COLORS: Record<string, string> = {
  'tarot-the-weird': '#FF00FF',
  'tarot-the-fool': '#00FFFF',
  'tarot-the-trickster': '#FF6600',
  'tarot-the-spiral': '#FF00FF',
  'tarot-the-void': '#0080FF',
  'tarot-the-community': '#39FF14',
  'tarot-the-signal': '#FFFF00',
  'tarot-the-seed': '#39FF14',
  'tarot-the-bittersweet': '#0080FF',
  'tarot-the-glitch': '#39FF14',
};

const TAROT_SYMBOLS: Record<string, string> = {
  'tarot-the-weird': '⊕',
  'tarot-the-fool': '◯',
  'tarot-the-trickster': '◈',
  'tarot-the-spiral': '⊗',
  'tarot-the-void': '◼',
  'tarot-the-community': '◉',
  'tarot-the-signal': '◬',
  'tarot-the-seed': '✦',
  'tarot-the-bittersweet': '◑',
  'tarot-the-glitch': '▣',
};

const PNG_ITEM_IDS = new Set([
  'bus-pass', 'manifesto', 'slot-token', 'frequency-crystal', 'glitch-tape',
  'temp-identity', 'impossible-seed', 'oracle-key', 'crunch-snack', 'ritual-token',
  'mystery-box',
]);

const PngItemSprite = ({ itemId, size, className, style }: { itemId: string } & SpriteProps) => {
  const [err, setErr] = React.useState(false);
  if (err) return null;
  return (
    <img
      src={`${import.meta.env.BASE_URL}images/${itemId}.png`}
      alt={itemId}
      width={size}
      height={size}
      className={className}
      style={{ objectFit: 'cover', imageRendering: 'pixelated', ...style }}
      onError={() => setErr(true)}
    />
  );
};

export const ItemSprite = ({ itemId, size = 40, className, style }: { itemId: string } & SpriteProps) => {
  if (PNG_ITEM_IDS.has(itemId)) {
    return <PngItemSprite itemId={itemId} size={size} className={className} style={style} />;
  }
  if (ITEM_SPRITES[itemId]) {
    const S = ITEM_SPRITES[itemId];
    return <S size={size} className={className} style={style} />;
  }
  if (itemId.startsWith('memory-fragment')) {
    return <MemoryFragmentSprite size={size} color={MEMORY_COLORS[itemId] || '#FF6600'} className={className} style={style} />;
  }
  if (itemId.startsWith('tarot-')) {
    return <TarotCardSprite size={size} color={TAROT_COLORS[itemId] || '#FF00FF'} symbol={TAROT_SYMBOLS[itemId] || '◈'} className={className} style={style} />;
  }
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={style}>
      <circle cx="20" cy="20" r="16" fill="none" stroke="#ffffff33" strokeWidth="1.5" />
      <text x="20" y="25" textAnchor="middle" fontSize="16" fill="#ffffff66">◈</text>
    </svg>
  );
};
