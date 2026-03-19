import React from 'react';

interface IconProps {
  size?: number;
  color?: string;
  className?: string;
}

const makeIcon = (viewBox: string, paths: (color: string) => React.ReactNode) => {
  return ({ size = 28, color = '#ffffff', className }: IconProps) => (
    <svg width={size} height={size} viewBox={viewBox} fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {paths(color)}
    </svg>
  );
};

export const SignIcon = makeIcon("0 0 28 28", (c) => <>
  <rect x="3" y="4" width="22" height="14" rx="1.5" fill="none" stroke={c} strokeWidth="1.5" />
  <line x1="10" y1="18" x2="10" y2="24" stroke={c} strokeWidth="1.5" />
  <line x1="18" y1="18" x2="18" y2="24" stroke={c} strokeWidth="1.5" />
  <line x1="7" y1="9" x2="21" y2="9" stroke={c} strokeWidth="1" opacity="0.6" />
  <line x1="7" y1="13" x2="17" y2="13" stroke={c} strokeWidth="1" opacity="0.6" />
</>);

export const TrashIcon = makeIcon("0 0 28 28", (c) => <>
  <path d="M5 8 L23 8 L21 24 Q21 25 20 25 L8 25 Q7 25 7 24 Z" fill="none" stroke={c} strokeWidth="1.5" />
  <line x1="3" y1="8" x2="25" y2="8" stroke={c} strokeWidth="1.5" />
  <rect x="10" y="4" width="8" height="4" rx="1" fill="none" stroke={c} strokeWidth="1.2" />
  <line x1="11" y1="12" x2="11" y2="22" stroke={c} strokeWidth="1" opacity="0.5" />
  <line x1="14" y1="12" x2="14" y2="22" stroke={c} strokeWidth="1" opacity="0.5" />
  <line x1="17" y1="12" x2="17" y2="22" stroke={c} strokeWidth="1" opacity="0.5" />
</>);

export const BenchIcon = makeIcon("0 0 28 28", (c) => <>
  <rect x="4" y="11" width="20" height="4" rx="1" fill="none" stroke={c} strokeWidth="1.5" />
  <line x1="7" y1="15" x2="7" y2="24" stroke={c} strokeWidth="1.5" />
  <line x1="21" y1="15" x2="21" y2="24" stroke={c} strokeWidth="1.5" />
  <line x1="4" y1="11" x2="4" y2="8" stroke={c} strokeWidth="1.5" />
  <line x1="24" y1="11" x2="24" y2="8" stroke={c} strokeWidth="1.5" />
  <line x1="4" y1="8" x2="24" y2="8" stroke={c} strokeWidth="1.5" />
</>);

export const GroundIcon = makeIcon("0 0 28 28", (c) => <>
  <path d="M3 20 Q7 14 14 16 Q21 18 25 12" stroke={c} strokeWidth="1.5" fill="none" strokeLinecap="round" />
  <path d="M3 24 Q14 18 25 22" stroke={c} strokeWidth="1" fill="none" strokeLinecap="round" opacity="0.5" />
  <circle cx="14" cy="12" r="3" fill="none" stroke={c} strokeWidth="1" opacity="0.4" />
</>);

export const CrowIcon = makeIcon("0 0 28 28", (c) => <>
  <ellipse cx="14" cy="13" rx="8" ry="9" fill="none" stroke={c} strokeWidth="1.2" />
  <polygon points="14,16 18,19 14,22 11,19" fill={c} opacity="0.7" />
  <circle cx="11" cy="11" r="2.5" fill="none" stroke={c} strokeWidth="1" />
  <circle cx="11" cy="11" r="1.5" fill={c} opacity="0.8" />
  <path d="M7 13 Q4 11 3 7 Q7 8 9 12" fill={c} opacity="0.5" />
  <path d="M21 13 Q24 11 25 7 Q21 8 19 12" fill={c} opacity="0.5" />
  <path d="M12 5 Q11 2 10 1 Q14 3 14 7" fill={c} opacity="0.4" />
</>);

export const CactusIcon = makeIcon("0 0 28 28", (c) => <>
  <line x1="14" y1="4" x2="14" y2="26" stroke={c} strokeWidth="2" strokeLinecap="round" />
  <path d="M14 10 Q18 10 18 15 L18 20" stroke={c} strokeWidth="1.5" fill="none" strokeLinecap="round" />
  <path d="M14 13 Q10 13 10 18 L10 22" stroke={c} strokeWidth="1.5" fill="none" strokeLinecap="round" />
  {[...Array(6)].map((_, i) => {
    const y = 6 + i * 3.5;
    return <line key={i} x1={13 + (i % 2 === 0 ? -3 : 3)} y1={y} x2={14} y2={y + 1} stroke={c} strokeWidth="0.8" opacity="0.5" />;
  })}
</>);

export const MachineIcon = makeIcon("0 0 28 28", (c) => <>
  <rect x="4" y="4" width="20" height="22" rx="2" fill="none" stroke={c} strokeWidth="1.5" />
  <rect x="6" y="6" width="16" height="10" rx="1" fill="none" stroke={c} strokeWidth="0.8" />
  <circle cx="10" cy="11" r="2" fill={c} opacity="0.6" />
  <circle cx="18" cy="11" r="2" fill={c} opacity="0.6" />
  <rect x="8" y="19" width="12" height="4" rx="1" fill="none" stroke={c} strokeWidth="0.8" />
  <circle cx="10" cy="16" r="1.5" fill={c} opacity="0.5" />
  <circle cx="18" cy="16" r="1.5" fill={c} opacity="0.5" />
</>);

export const MonolithIcon = makeIcon("0 0 28 28", (c) => <>
  <rect x="8" y="3" width="12" height="22" rx="1.5" fill="none" stroke={c} strokeWidth="1.5" />
  <line x1="11" y1="8" x2="17" y2="8" stroke={c} strokeWidth="0.8" opacity="0.5" />
  <line x1="11" y1="12" x2="17" y2="12" stroke={c} strokeWidth="0.8" opacity="0.5" />
  <circle cx="14" cy="17" r="2.5" fill="none" stroke={c} strokeWidth="0.8" opacity="0.6" />
  <line x1="3" y1="25" x2="25" y2="25" stroke={c} strokeWidth="1" opacity="0.4" />
</>);

export const HorizonIcon = makeIcon("0 0 28 28", (c) => <>
  <line x1="3" y1="18" x2="25" y2="18" stroke={c} strokeWidth="1.5" />
  <path d="M3 18 Q14 8 25 18" fill="none" stroke={c} strokeWidth="0.8" opacity="0.4" />
  <circle cx="14" cy="10" r="4" fill="none" stroke={c} strokeWidth="1.2" />
  {[...Array(5)].map((_, i) => {
    const angle = (i * 36 - 72) * Math.PI / 180;
    return <line key={i} x1={14 + Math.cos(angle) * 4} y1={10 + Math.sin(angle) * 4} x2={14 + Math.cos(angle) * 6} y2={10 + Math.sin(angle) * 6} stroke={c} strokeWidth="0.8" opacity="0.5" />;
  })}
</>);

export const StoreIcon = makeIcon("0 0 28 28", (c) => <>
  <path d="M3 12 L5 5 L23 5 L25 12 Z" fill="none" stroke={c} strokeWidth="1.5" />
  <rect x="4" y="12" width="20" height="14" rx="1" fill="none" stroke={c} strokeWidth="1.5" />
  <rect x="10" y="18" width="8" height="8" rx="0.5" fill="none" stroke={c} strokeWidth="1" />
  <rect x="5" y="14" width="6" height="5" rx="0.5" fill={c} opacity="0.3" />
  <rect x="17" y="14" width="6" height="5" rx="0.5" fill={c} opacity="0.3" />
  <line x1="14" y1="5" x2="14" y2="12" stroke={c} strokeWidth="0.8" opacity="0.5" />
</>);

export const EscalatorIcon = makeIcon("0 0 28 28", (c) => <>
  <line x1="4" y1="24" x2="24" y2="4" stroke={c} strokeWidth="2" strokeLinecap="round" />
  <line x1="6" y1="26" x2="26" y2="6" stroke={c} strokeWidth="1" opacity="0.4" />
  <line x1="2" y1="22" x2="4" y2="22" stroke={c} strokeWidth="2" strokeLinecap="round" />
  {[0,1,2,3].map(i => (
    <line key={i} x1={4 + i * 5} y1={24 - i * 5} x2={7 + i * 5} y2={24 - i * 5} stroke={c} strokeWidth="1.5" strokeLinecap="round" />
  ))}
</>);

export const TvIcon = makeIcon("0 0 28 28", (c) => <>
  <rect x="3" y="5" width="22" height="16" rx="2" fill="none" stroke={c} strokeWidth="1.5" />
  <line x1="11" y1="21" x2="11" y2="25" stroke={c} strokeWidth="1.5" />
  <line x1="17" y1="21" x2="17" y2="25" stroke={c} strokeWidth="1.5" />
  <line x1="8" y1="25" x2="20" y2="25" stroke={c} strokeWidth="1.5" />
  <line x1="14" y1="5" x2="10" y2="1" stroke={c} strokeWidth="1.5" strokeLinecap="round" />
  <line x1="14" y1="5" x2="18" y2="1" stroke={c} strokeWidth="1.5" strokeLinecap="round" />
  {[...Array(4)].map((_, i) => (
    <line key={i} x1="5" y1={7 + i * 3.5} x2="23" y2={7 + i * 3.5} stroke={c} strokeWidth="0.3" opacity="0.3" />
  ))}
  <circle cx="23" cy="7" r="1.5" fill="#FF0000" opacity="0.8" />
</>);

export const CameraIcon = makeIcon("0 0 28 28", (c) => <>
  <rect x="3" y="8" width="22" height="16" rx="2" fill="none" stroke={c} strokeWidth="1.5" />
  <rect x="9" y="5" width="10" height="4" rx="1" fill="none" stroke={c} strokeWidth="1.2" />
  <circle cx="14" cy="16" r="5" fill="none" stroke={c} strokeWidth="1.2" />
  <circle cx="14" cy="16" r="2.5" fill={c} opacity="0.5" />
  <circle cx="21" cy="12" r="1.5" fill={c} opacity="0.6" />
</>);

export const TapeIcon = makeIcon("0 0 28 28", (c) => <>
  <rect x="3" y="7" width="22" height="15" rx="1.5" fill="none" stroke={c} strokeWidth="1.5" />
  <rect x="5" y="9" width="18" height="11" rx="1" fill="none" stroke={c} strokeWidth="0.6" opacity="0.4" />
  <circle cx="9.5" cy="14.5" r="3" fill="none" stroke={c} strokeWidth="1" />
  <circle cx="18.5" cy="14.5" r="3" fill="none" stroke={c} strokeWidth="1" />
  <path d="M12.5 14.5 Q14 13 15.5 14.5" stroke={c} strokeWidth="0.8" fill="none" />
  <text x="14" y="25" textAnchor="middle" fontSize="4" fill={c} fontFamily="monospace" opacity="0.8">VHS</text>
</>);

export const DrumIcon = makeIcon("0 0 28 28", (c) => <>
  <ellipse cx="14" cy="14" rx="10" ry="6" fill="none" stroke={c} strokeWidth="1.5" />
  <line x1="4" y1="14" x2="4" y2="22" stroke={c} strokeWidth="1.5" />
  <line x1="24" y1="14" x2="24" y2="22" stroke={c} strokeWidth="1.5" />
  <path d="M4 22 Q14 26 24 22" fill="none" stroke={c} strokeWidth="1.5" />
  <line x1="10" y1="6" x2="14" y2="2" stroke={c} strokeWidth="1.5" strokeLinecap="round" />
  <line x1="18" y1="6" x2="22" y2="2" stroke={c} strokeWidth="1.5" strokeLinecap="round" />
  <circle cx="14" cy="2" r="1.5" fill={c} opacity="0.6" />
  <circle cx="22" cy="2" r="1.5" fill={c} opacity="0.6" />
</>);

export const DialIcon = makeIcon("0 0 28 28", (c) => <>
  <circle cx="14" cy="14" r="10" fill="none" stroke={c} strokeWidth="1.5" />
  <circle cx="14" cy="14" r="3" fill="none" stroke={c} strokeWidth="1.2" />
  <line x1="14" y1="11" x2="14" y2="6" stroke={c} strokeWidth="2" strokeLinecap="round" />
  {[0,1,2,3,4,5,6,7].map(i => {
    const angle = i * 45 * Math.PI / 180;
    const r1 = 7, r2 = i % 2 === 0 ? 9 : 8;
    return <line key={i} x1={14 + Math.cos(angle) * r1} y1={14 + Math.sin(angle) * r1} x2={14 + Math.cos(angle) * r2} y2={14 + Math.sin(angle) * r2} stroke={c} strokeWidth="0.8" opacity="0.5" />;
  })}
</>);

export const MarimbaIcon = makeIcon("0 0 28 28", (c) => <>
  {[4,7,10,13,16,19,22].map((x, i) => (
    <rect key={i} x={x} y={10 - i * 0.5} width={2.5} height={14 + i} rx="0.5" fill="none" stroke={c} strokeWidth="0.8" />
  ))}
  <line x1="2" y1="8" x2="26" y2="8" stroke={c} strokeWidth="1" opacity="0.4" />
</>);

export const TarotIcon = makeIcon("0 0 28 28", (c) => <>
  <rect x="6" y="3" width="16" height="22" rx="1.5" fill="none" stroke={c} strokeWidth="1.5" />
  <rect x="8" y="5" width="12" height="8" rx="0.5" fill={c} opacity="0.15" />
  <text x="14" y="12" textAnchor="middle" fontSize="7" fill={c} opacity="0.8">◈</text>
  <line x1="8" y1="16" x2="20" y2="16" stroke={c} strokeWidth="0.6" opacity="0.4" />
  <line x1="8" y1="19" x2="18" y2="19" stroke={c} strokeWidth="0.6" opacity="0.4" />
  <line x1="8" y1="22" x2="14" y2="22" stroke={c} strokeWidth="0.6" opacity="0.4" />
</>);

export const CabinetIcon = makeIcon("0 0 28 28", (c) => <>
  <rect x="5" y="4" width="18" height="22" rx="2" fill="none" stroke={c} strokeWidth="1.5" />
  <rect x="7" y="6" width="14" height="9" rx="1" fill={c} opacity="0.15" />
  <circle cx="14" cy="10.5" r="3" fill="none" stroke={c} strokeWidth="1" />
  <circle cx="14" cy="10.5" r="1.5" fill={c} opacity="0.5" />
  <line x1="7" y1="18" x2="21" y2="18" stroke={c} strokeWidth="0.8" opacity="0.4" />
  <circle cx="10" cy="21" r="1.5" fill={c} opacity="0.6" />
  <circle cx="14" cy="21" r="1.5" fill={c} opacity="0.6" />
  <circle cx="18" cy="21" r="1.5" fill={c} opacity="0.6" />
</>);

export const PlantIcon = makeIcon("0 0 28 28", (c) => <>
  <line x1="14" y1="26" x2="14" y2="12" stroke={c} strokeWidth="2" strokeLinecap="round" />
  <path d="M14 18 Q10 14 6 16 Q8 22 14 20" fill={c} opacity="0.5" />
  <path d="M14 14 Q18 10 22 12 Q20 18 14 16" fill={c} opacity="0.5" />
  <path d="M14 22 Q11 20 8 22 Q10 26 14 24" fill={c} opacity="0.4" />
  <line x1="10" y1="25" x2="18" y2="25" stroke={c} strokeWidth="1.5" strokeLinecap="round" />
</>);

export const SeedIcon = makeIcon("0 0 28 28", (c) => <>
  <ellipse cx="14" cy="14" rx="7" ry="9" fill="none" stroke={c} strokeWidth="1.5" transform="rotate(-15 14 14)" />
  {[0,45,90,135,180,225,270,315].map((a, i) => {
    const rad = a * Math.PI / 180;
    return <line key={i} x1={14 + Math.cos(rad) * 7} y1={14 + Math.sin(rad) * 7} x2={14 + Math.cos(rad) * 9} y2={14 + Math.sin(rad) * 9} stroke={c} strokeWidth="0.6" opacity="0.4" />;
  })}
  <circle cx="14" cy="14" r="2.5" fill={c} opacity="0.5" />
</>);

export const DoorIcon = makeIcon("0 0 28 28", (c) => <>
  <rect x="5" y="4" width="18" height="22" rx="1.5" fill="none" stroke={c} strokeWidth="1.5" />
  <circle cx="19" cy="15" r="1.5" fill={c} opacity="0.7" />
  <line x1="5" y1="4" x2="5" y2="26" stroke={c} strokeWidth="2" />
  <line x1="5" y1="26" x2="23" y2="26" stroke={c} strokeWidth="1.5" />
  <rect x="8" y="7" width="4" height="6" rx="0.5" fill={c} opacity="0.2" />
</>);

export const IceIcon = makeIcon("0 0 28 28", (c) => <>
  <rect x="4" y="8" width="20" height="18" rx="2" fill="none" stroke={c} strokeWidth="1.5" />
  <line x1="4" y1="12" x2="24" y2="12" stroke={c} strokeWidth="0.6" opacity="0.4" />
  <text x="14" y="22" textAnchor="middle" fontSize="8" fill={c} opacity="0.7">❄</text>
  <rect x="10" y="4" width="8" height="5" rx="1" fill="none" stroke={c} strokeWidth="1" />
</>);

export const KeyIcon = makeIcon("0 0 28 28", (c) => <>
  <circle cx="9" cy="10" r="6" fill="none" stroke={c} strokeWidth="1.5" />
  <circle cx="9" cy="10" r="3" fill="none" stroke={c} strokeWidth="0.8" />
  <line x1="15" y1="10" x2="26" y2="10" stroke={c} strokeWidth="2" strokeLinecap="round" />
  <line x1="21" y1="10" x2="21" y2="14" stroke={c} strokeWidth="1.5" strokeLinecap="round" />
  <line x1="24" y1="10" x2="24" y2="13" stroke={c} strokeWidth="1.5" strokeLinecap="round" />
</>);

export const MirrorIcon = makeIcon("0 0 28 28", (c) => <>
  <ellipse cx="14" cy="12" rx="9" ry="10" fill="none" stroke={c} strokeWidth="1.5" />
  <line x1="14" y1="22" x2="14" y2="26" stroke={c} strokeWidth="1.5" />
  <line x1="10" y1="26" x2="18" y2="26" stroke={c} strokeWidth="1.5" />
  <ellipse cx="11" cy="10" rx="3" ry="4" fill={c} opacity="0.15" transform="rotate(-20 11 10)" />
</>);

export const ServerIcon = makeIcon("0 0 28 28", (c) => <>
  {[0,1,2].map(i => (
    <rect key={i} x="4" y={4 + i * 8} width="20" height="6" rx="1" fill="none" stroke={c} strokeWidth="1.2" />
  ))}
  {[0,1,2].map(i => (
    <circle key={i} cx="21" cy={7 + i * 8} r="1.5" fill={c} opacity="0.6" />
  ))}
  {[0,1,2].map(i => (
    <line key={i} x1="6" y1={7 + i * 8} x2="16" y2={7 + i * 8} stroke={c} strokeWidth="0.8" opacity="0.4" />
  ))}
</>);

export const AltarIcon = makeIcon("0 0 28 28", (c) => <>
  <polygon points="14,3 20,10 18,18 10,18 8,10" fill="none" stroke={c} strokeWidth="1.5" />
  <circle cx="14" cy="11" r="3" fill="none" stroke={c} strokeWidth="1" />
  <circle cx="14" cy="11" r="1.5" fill={c} opacity="0.6" />
  <line x1="4" y1="20" x2="24" y2="20" stroke={c} strokeWidth="1.5" />
  <line x1="4" y1="24" x2="24" y2="24" stroke={c} strokeWidth="1.2" />
  {[...Array(6)].map((_, i) => {
    const angle = i * 60 * Math.PI / 180;
    return <line key={i} x1="14" y1="11" x2={14 + Math.cos(angle) * 8} y2={11 + Math.sin(angle) * 8} stroke={c} strokeWidth="0.4" opacity="0.3" />;
  })}
</>);

export const TerminalIcon = makeIcon("0 0 28 28", (c) => <>
  <rect x="3" y="5" width="22" height="16" rx="2" fill="none" stroke={c} strokeWidth="1.5" />
  <line x1="8" y1="25" x2="20" y2="25" stroke={c} strokeWidth="1.5" />
  <line x1="11" y1="21" x2="11" y2="25" stroke={c} strokeWidth="1.2" />
  <line x1="17" y1="21" x2="17" y2="25" stroke={c} strokeWidth="1.2" />
  <text x="6" y="14" fontSize="4.5" fill={c} fontFamily="monospace" opacity="0.8">{'> _'}</text>
  <line x1="6" y1="17" x2="14" y2="17" stroke={c} strokeWidth="0.6" opacity="0.4" />
</>);

export const CoffeeIcon = makeIcon("0 0 28 28", (c) => <>
  <path d="M5 12 L6 24 Q6 25 8 25 L18 25 Q20 25 20 24 L21 12 Z" fill="none" stroke={c} strokeWidth="1.5" />
  <path d="M20 14 Q24 14 24 18 Q24 22 20 22" fill="none" stroke={c} strokeWidth="1.2" />
  <line x1="4" y1="12" x2="22" y2="12" stroke={c} strokeWidth="1.5" />
  <path d="M9 7 Q9 4 11 5 Q12 7 10 8" stroke={c} strokeWidth="0.8" fill="none" opacity="0.6" />
  <path d="M14 6 Q14 3 16 4 Q17 6 15 7" stroke={c} strokeWidth="0.8" fill="none" opacity="0.6" />
</>);

export const BoothIcon = makeIcon("0 0 28 28", (c) => <>
  <rect x="3" y="10" width="22" height="16" rx="2" fill="none" stroke={c} strokeWidth="1.5" />
  <line x1="14" y1="10" x2="14" y2="26" stroke={c} strokeWidth="1.2" />
  <line x1="3" y1="16" x2="25" y2="16" stroke={c} strokeWidth="1" opacity="0.5" />
  <rect x="5" y="6" width="18" height="5" rx="1" fill="none" stroke={c} strokeWidth="1" />
  <path d="M5 6 Q14 3 23 6" fill="none" stroke={c} strokeWidth="0.8" opacity="0.5" />
</>);

export const JukeboxIcon = makeIcon("0 0 28 28", (c) => <>
  <rect x="5" y="6" width="18" height="20" rx="3" fill="none" stroke={c} strokeWidth="1.5" />
  <path d="M5 10 Q14 8 23 10" fill="none" stroke={c} strokeWidth="0.8" opacity="0.4" />
  <circle cx="14" cy="16" r="5" fill="none" stroke={c} strokeWidth="1" />
  <circle cx="14" cy="16" r="2" fill={c} opacity="0.4" />
  <circle cx="14" cy="3" r="2" fill={c} opacity="0.4" />
  <line x1="14" y1="5" x2="14" y2="6" stroke={c} strokeWidth="1" />
  {[7,9,11,13,15,17,19,21].map((x, i) => (
    <line key={i} x1={x} y1="23" x2={x} y2="26" stroke={c} strokeWidth="0.8" opacity="0.4" />
  ))}
</>);

export const SwampIcon = makeIcon("0 0 28 28", (c) => <>
  <path d="M3 20 Q6 14 14 18 Q22 22 25 16" stroke={c} strokeWidth="1.5" fill="none" strokeLinecap="round" />
  {[...Array(5)].map((_, i) => (
    <circle key={i} cx={5 + i * 5} cy={22 + (i % 2)} r={1.5} fill={c} opacity={0.3 + i * 0.1} />
  ))}
  <path d="M10 14 Q8 10 10 8 Q12 10 11 13" fill={c} opacity="0.4" />
  <path d="M18 12 Q16 8 18 6 Q20 8 19 11" fill={c} opacity="0.4" />
</>);

export const FishIcon = makeIcon("0 0 28 28", (c) => <>
  <path d="M6 14 Q14 8 22 14 Q14 20 6 14 Z" fill="none" stroke={c} strokeWidth="1.5" />
  <path d="M22 14 Q26 10 26 14 Q26 18 22 14 Z" fill={c} opacity="0.5" />
  <circle cx="8" cy="13" r="2" fill={c} opacity="0.7" />
  <circle cx="8.7" cy="12.3" r="0.7" fill="#ffffff" opacity="0.6" />
  <line x1="12" y1="10" x2="18" y2="12" stroke={c} strokeWidth="0.8" opacity="0.4" />
  <line x1="12" y1="12" x2="20" y2="13" stroke={c} strokeWidth="0.8" opacity="0.3" />
</>);

export const FragmentIcon = makeIcon("0 0 28 28", (c) => <>
  <polygon points="14,3 18,9 24,11 20,17 21,23 14,20 7,23 8,17 4,11 10,9" fill="none" stroke={c} strokeWidth="1.5" />
  <polygon points="14,3 18,9 14,8" fill={c} opacity="0.4" />
  <polygon points="14,8 18,9 20,17 14,14" fill={c} opacity="0.2" />
  <circle cx="14" cy="10" r="2.5" fill={c} opacity="0.5" />
</>);

export const SigilIcon = makeIcon("0 0 28 28", (c) => <>
  <circle cx="14" cy="14" r="10" fill="none" stroke={c} strokeWidth="1" />
  {[...Array(5)].map((_, i) => {
    const a = (i * 72 - 90) * Math.PI / 180;
    const b = ((i + 2) * 72 - 90) * Math.PI / 180;
    return <line key={i} x1={14 + Math.cos(a) * 10} y1={14 + Math.sin(a) * 10} x2={14 + Math.cos(b) * 10} y2={14 + Math.sin(b) * 10} stroke={c} strokeWidth="1" opacity="0.7" />;
  })}
  <circle cx="14" cy="14" r="2" fill={c} opacity="0.5" />
</>);

export const DefaultIcon = makeIcon("0 0 28 28", (c) => <>
  <circle cx="14" cy="14" r="10" fill="none" stroke={c} strokeWidth="1.5" />
  <text x="14" y="18.5" textAnchor="middle" fontSize="10" fill={c} opacity="0.8">◈</text>
</>);

const HOTSPOT_ICONS: Record<string, React.FC<IconProps>> = {
  sign: SignIcon, trash: TrashIcon, bench: BenchIcon, ground: GroundIcon,
  crow: CrowIcon, cactus: CactusIcon, vend: MachineIcon, monolith: MonolithIcon,
  horizon: HorizonIcon, store: StoreIcon, escalat: EscalatorIcon, tv: TvIcon,
  camera: CameraIcon, tape: TapeIcon, drum: DrumIcon, beat: DrumIcon,
  rhythm: DrumIcon, freq: DialIcon, dial: DialIcon, marimba: MarimbaIcon,
  tarot: TarotIcon, cabinet: CabinetIcon, plant: PlantIcon, garden: PlantIcon,
  seed: SeedIcon, door: DoorIcon, room: DoorIcon, ice: IceIcon, key: KeyIcon,
  mirror: MirrorIcon, server: ServerIcon, altar: AltarIcon, oracle: AltarIcon,
  terminal: TerminalIcon, coffee: CoffeeIcon, booth: BoothIcon, jukebox: JukeboxIcon,
  shrine: AltarIcon, swamp: SwampIcon, fish: FishIcon, fragment: FragmentIcon,
  memory: FragmentIcon, sigil: SigilIcon, pass: TvIcon, map: MonolithIcon,
};

export const getHotspotIcon = (id: string, label: string): React.FC<IconProps> => {
  const lookup = (id + ' ' + label).toLowerCase();
  for (const [key, Icon] of Object.entries(HOTSPOT_ICONS)) {
    if (lookup.includes(key)) return Icon;
  }
  return DefaultIcon;
};
