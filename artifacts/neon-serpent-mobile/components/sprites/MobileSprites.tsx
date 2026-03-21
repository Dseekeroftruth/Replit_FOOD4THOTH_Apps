import React from 'react';
import Svg, { Path, Circle, Rect, G, Defs, LinearGradient as SvgGrad, Stop, Ellipse, Polygon, Line } from 'react-native-svg';

// ─── CHARACTER SPRITES ────────────────────────────────────────────────────────

function ZephyrSprite({ size = 64 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      <Defs>
        <SvgGrad id="zg" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#00FFFF" stopOpacity="0.9" />
          <Stop offset="1" stopColor="#003344" stopOpacity="1" />
        </SvgGrad>
      </Defs>
      <Ellipse cx="50" cy="62" rx="22" ry="28" fill="#001830" stroke="#00FFFF" strokeWidth="1.5" />
      <Path d="M32 58 Q20 52 18 62 Q24 58 32 60Z" fill="#00FFFF" opacity="0.7" />
      <Path d="M68 58 Q80 52 82 62 Q76 58 68 60Z" fill="#00FFFF" opacity="0.7" />
      <Path d="M36 50 Q30 40 34 30 Q38 20 50 18 Q62 20 66 30 Q70 40 64 50Z" fill="#001a2e" stroke="#00FFFF" strokeWidth="1.5" />
      <Path d="M42 30 Q36 26 34 32 Q38 36 44 34Z" fill="#001a2e" stroke="#00CCDD" strokeWidth="1" />
      <Path d="M58 30 Q64 26 66 32 Q62 36 56 34Z" fill="#001a2e" stroke="#00CCDD" strokeWidth="1" />
      <Ellipse cx="44" cy="36" rx="4" ry="5" fill="#001a2e" />
      <Ellipse cx="56" cy="36" rx="4" ry="5" fill="#001a2e" />
      <Circle cx="44" cy="36" r="2.5" fill="#00FFFF" opacity="0.9" />
      <Circle cx="56" cy="36" r="2.5" fill="#00FFFF" opacity="0.9" />
      <Circle cx="44.8" cy="35.2" r="1" fill="#FFFFFF" />
      <Circle cx="56.8" cy="35.2" r="1" fill="#FFFFFF" />
      <Path d="M46 44 Q50 47 54 44" stroke="#00AACC" strokeWidth="1" fill="none" />
      <Path d="M44 47 L48 52 L52 52 L56 47" stroke="#00FFFF" strokeWidth="1.5" fill="none" />
      <Rect x="55" y="60" width="16" height="12" rx="1" fill="#001830" stroke="#00FFFF88" strokeWidth="1" />
      <Line x1="57" y1="63" x2="69" y2="63" stroke="#00FFFF66" strokeWidth="0.8" />
      <Line x1="57" y1="66" x2="66" y2="66" stroke="#00FFFF44" strokeWidth="0.8" />
      <Line x1="57" y1="69" x2="68" y2="69" stroke="#00FFFF44" strokeWidth="0.8" />
      <Path d="M38 48 Q36 56 38 65 Q42 70 50 70 Q58 70 62 65 Q64 56 62 48" fill="#00FFFF11" stroke="#00FFFF33" strokeWidth="1" />
    </Svg>
  );
}

function LocoSprite({ size = 64 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      <Defs>
        <SvgGrad id="lg" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#FF8800" stopOpacity="0.9" />
          <Stop offset="1" stopColor="#1a0800" stopOpacity="1" />
        </SvgGrad>
      </Defs>
      <Ellipse cx="50" cy="65" rx="20" ry="24" fill="#1a0a00" stroke="#FF6600" strokeWidth="1.5" />
      <Path d="M44 58 Q38 40 36 28 Q40 16 50 14 Q60 16 64 28 Q62 40 56 58Z" fill="#2a1200" stroke="#FF6600" strokeWidth="1.5" />
      <Path d="M38 22 Q30 10 34 4 Q40 14 44 20Z" fill="#2a1200" stroke="#FF6600" strokeWidth="1.2" />
      <Path d="M62 22 Q70 10 66 4 Q60 14 56 20Z" fill="#2a1200" stroke="#FF6600" strokeWidth="1.2" />
      <Ellipse cx="44" cy="36" rx="5" ry="5.5" fill="#1a0800" />
      <Ellipse cx="56" cy="36" rx="5" ry="5.5" fill="#1a0800" />
      <Circle cx="44" cy="36" r="3" fill="#FF6600" opacity="0.85" />
      <Circle cx="56" cy="36" r="3" fill="#FF6600" opacity="0.85" />
      <Circle cx="45" cy="35" r="1.2" fill="#FFDD00" />
      <Circle cx="57" cy="35" r="1.2" fill="#FFDD00" />
      <Path d="M44 44 L50 50 L56 44" stroke="#FF6600" strokeWidth="1.2" fill="none" />
      <Ellipse cx="50" cy="50" rx="4" ry="2.5" fill="#2a1200" stroke="#FF6600" strokeWidth="1" />
      <Path d="M46 46 Q50 48 54 46" stroke="#FF8800" strokeWidth="0.8" fill="none" />
      <Path d="M35 60 Q30 55 32 50 Q36 58 40 58Z" fill="#1a0a00" stroke="#FF660044" strokeWidth="1" />
      <Path d="M65 60 Q70 55 68 50 Q64 58 60 58Z" fill="#1a0a00" stroke="#FF660044" strokeWidth="1" />
      <Path d="M40 62 Q38 74 42 82 Q46 86 50 86 Q54 86 58 82 Q62 74 60 62" fill="#FF660011" stroke="#FF660033" strokeWidth="1" />
    </Svg>
  );
}

function GlitchSprite({ size = 64 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      <Defs>
        <SvgGrad id="gg" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#39FF14" stopOpacity="0.9" />
          <Stop offset="1" stopColor="#002200" stopOpacity="1" />
        </SvgGrad>
      </Defs>
      <Rect x="22" y="55" width="56" height="32" rx="3" fill="#001500" stroke="#39FF14" strokeWidth="1.5" />
      <Rect x="45" y="4" width="10" height="20" rx="1" fill="#001500" stroke="#39FF14" strokeWidth="1.2" />
      <Circle cx="50" cy="2" r="3" fill="#39FF14" opacity="0.8" />
      <Rect x="20" y="18" width="60" height="38" rx="4" fill="#000f00" stroke="#39FF14" strokeWidth="2" />
      <Rect x="24" y="22" width="52" height="30" rx="2" fill="#001a00" />
      <Line x1="24" y1="27" x2="76" y2="27" stroke="#39FF1422" strokeWidth="0.8" />
      <Line x1="24" y1="31" x2="76" y2="31" stroke="#39FF1422" strokeWidth="0.8" />
      <Line x1="24" y1="35" x2="76" y2="35" stroke="#39FF1422" strokeWidth="0.8" />
      <Line x1="24" y1="39" x2="76" y2="39" stroke="#39FF1422" strokeWidth="0.8" />
      <Line x1="24" y1="43" x2="76" y2="43" stroke="#39FF1422" strokeWidth="0.8" />
      <Line x1="24" y1="47" x2="76" y2="47" stroke="#39FF1422" strokeWidth="0.8" />
      <Circle cx="40" cy="34" r="6" fill="#001a00" stroke="#39FF14" strokeWidth="1.5" />
      <Circle cx="60" cy="34" r="6" fill="#001a00" stroke="#39FF14" strokeWidth="1.5" />
      <Circle cx="40" cy="34" r="3.5" fill="#39FF14" opacity="0.9" />
      <Circle cx="60" cy="34" r="3.5" fill="#39FF14" opacity="0.9" />
      <Circle cx="41" cy="33" r="1.5" fill="#FFFFFF" />
      <Circle cx="61" cy="33" r="1.5" fill="#FFFFFF" />
      <Path d="M38 42 L42 44 L46 42 L50 46 L54 42 L58 44 L62 42" stroke="#39FF14" strokeWidth="1.5" fill="none" />
      <Rect x="26" y="24" width="8" height="4" rx="1" fill="#39FF1444" />
      <Rect x="66" y="24" width="8" height="4" rx="1" fill="#39FF1444" />
      <Line x1="38" y1="55" x2="38" y2="87" stroke="#39FF1466" strokeWidth="1.5" />
      <Line x1="62" y1="55" x2="62" y2="87" stroke="#39FF1466" strokeWidth="1.5" />
    </Svg>
  );
}

function VyrexSprite({ size = 64 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      <Defs>
        <SvgGrad id="vg" x1="0" y1="0" x2="0.5" y2="1">
          <Stop offset="0" stopColor="#FF00FF" stopOpacity="0.9" />
          <Stop offset="1" stopColor="#1a0022" stopOpacity="1" />
        </SvgGrad>
      </Defs>
      <Path d="M28 88 Q24 70 26 55 Q28 42 50 38 Q72 42 74 55 Q76 70 72 88Z" fill="#1a0022" stroke="#FF00FF" strokeWidth="1.5" />
      <Path d="M38 40 Q36 24 50 18 Q64 24 62 40Z" fill="#1a0022" stroke="#FF00FF" strokeWidth="1.5" />
      <Ellipse cx="50" cy="32" rx="14" ry="16" fill="#1a0022" stroke="#FF00FF" strokeWidth="1.8" />
      <Circle cx="44" cy="30" r="5" fill="#0a0014" stroke="#FF00FF" strokeWidth="1" />
      <Circle cx="56" cy="30" r="5" fill="#0a0014" stroke="#FF00FF" strokeWidth="1" />
      <Circle cx="44" cy="30" r="2.5" fill="#FF00FF" opacity="0.9" />
      <Circle cx="56" cy="30" r="2.5" fill="#FF00FF" opacity="0.9" />
      <Circle cx="44.8" cy="29.2" r="1" fill="#FFFFFF" />
      <Circle cx="56.8" cy="29.2" r="1" fill="#FFFFFF" />
      <Circle cx="50" cy="26" r="3" fill="#FF00FF" opacity="0.8" />
      <Circle cx="50" cy="26" r="1.5" fill="#FFFFFF88" />
      <Path d="M50 12 L52 20 L50 22 L48 20Z" fill="#FF00FF" opacity="0.8" />
      <Path d="M44 40 Q50 44 56 40" stroke="#FF00FF" strokeWidth="1.2" fill="none" />
      <Path d="M36 55 Q26 52 24 62 Q30 60 36 62Z" fill="#1a0022" stroke="#FF00FF44" strokeWidth="1" />
      <Path d="M64 55 Q74 52 76 62 Q70 60 64 62Z" fill="#1a0022" stroke="#FF00FF44" strokeWidth="1" />
      <Circle cx="32" cy="65" r="4" fill="none" stroke="#FF00FF66" strokeWidth="1" />
      <Circle cx="68" cy="65" r="4" fill="none" stroke="#FF00FF66" strokeWidth="1" />
      <Path d="M26 50 L30 46 M74 50 L70 46" stroke="#FF00FF" strokeWidth="1" />
      <Path d="M38 78 Q50 82 62 78" stroke="#FF00FF33" strokeWidth="1" fill="none" />
    </Svg>
  );
}

function MoxieSprite({ size = 64 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      <Defs>
        <SvgGrad id="mg2" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#0080FF" stopOpacity="0.9" />
          <Stop offset="1" stopColor="#000a1a" stopOpacity="1" />
        </SvgGrad>
      </Defs>
      <Ellipse cx="50" cy="65" rx="20" ry="25" fill="#000a1a" stroke="#0080FF" strokeWidth="1.5" />
      <Ellipse cx="50" cy="30" rx="14" ry="16" fill="#000a1a" stroke="#0080FF" strokeWidth="1.8" />
      <Rect x="34" y="30" width="32" height="10" rx="5" fill="#000a1a" stroke="#0080FF" strokeWidth="2" />
      <Circle cx="43" cy="35" r="7" fill="#000a1a" stroke="#0080FF" strokeWidth="2" />
      <Circle cx="57" cy="35" r="7" fill="#000a1a" stroke="#0080FF" strokeWidth="2" />
      <Circle cx="43" cy="35" r="3.5" fill="#0080FF" opacity="0.85" />
      <Circle cx="57" cy="35" r="3.5" fill="#0080FF" opacity="0.85" />
      <Circle cx="44" cy="34" r="1.5" fill="#FFFFFF" />
      <Circle cx="58" cy="34" r="1.5" fill="#FFFFFF" />
      <Path d="M45 42 Q50 45 55 42" stroke="#0080FF" strokeWidth="1.2" fill="none" />
      <Rect x="56" y="20" width="12" height="8" rx="1" fill="#000a1a" stroke="#0080FF66" strokeWidth="1" transform="rotate(20 62 24)" />
      <Line x1="58" y1="22" x2="66" y2="22" stroke="#0080FF44" strokeWidth="0.7" transform="rotate(20 62 24)" />
      <Line x1="58" y1="24" x2="64" y2="24" stroke="#0080FF44" strokeWidth="0.7" transform="rotate(20 62 24)" />
      <Rect x="28" y="16" width="10" height="7" rx="1" fill="#000a1a" stroke="#0080FF55" strokeWidth="1" transform="rotate(-15 33 20)" />
      <Path d="M36 52 Q30 48 28 55 Q32 54 36 56Z" fill="#000a1a" stroke="#0080FF44" strokeWidth="1" />
      <Path d="M64 52 Q70 48 72 55 Q68 54 64 56Z" fill="#000a1a" stroke="#0080FF44" strokeWidth="1" />
      <Path d="M38 68 Q50 74 62 68" stroke="#0080FF22" strokeWidth="1" fill="none" />
    </Svg>
  );
}

function CrunchSprite({ size = 64 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      <Defs>
        <SvgGrad id="cg" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#FF6600" stopOpacity="0.9" />
          <Stop offset="1" stopColor="#150500" stopOpacity="1" />
        </SvgGrad>
      </Defs>
      <Path d="M28 86 Q24 68 26 52 Q30 40 50 38 Q70 40 74 52 Q76 68 72 86Z" fill="#150500" stroke="#FF6600" strokeWidth="1.5" />
      <Ellipse cx="50" cy="30" rx="15" ry="16" fill="#150500" stroke="#FF6600" strokeWidth="1.8" />
      <Ellipse cx="44" cy="28" rx="4.5" ry="5" fill="#0f0300" />
      <Ellipse cx="56" cy="28" rx="4.5" ry="5" fill="#0f0300" />
      <Circle cx="44" cy="28" r="3" fill="#FF6600" opacity="0.85" />
      <Circle cx="56" cy="28" r="3" fill="#FF6600" opacity="0.85" />
      <Circle cx="44.8" cy="27.2" r="1.2" fill="#FFD700" />
      <Circle cx="56.8" cy="27.2" r="1.2" fill="#FFD700" />
      <Path d="M46 36 Q50 39 54 36" stroke="#FF6600" strokeWidth="1.2" fill="none" />
      <Path d="M38 18 Q36 12 42 14Q46 18 44 22Z" fill="#150500" stroke="#FF660066" strokeWidth="1" />
      <Path d="M62 18 Q64 12 58 14Q54 18 56 22Z" fill="#150500" stroke="#FF660066" strokeWidth="1" />
      <Path d="M35 42 Q28 40 26 50 Q30 48 35 50Z" fill="#150500" stroke="#FF660055" strokeWidth="1" />
      <Path d="M65 42 Q72 40 74 50 Q70 48 65 50Z" fill="#150500" stroke="#FF660055" strokeWidth="1" />
      <Rect x="38" y="52" width="24" height="16" rx="2" fill="#0f0300" stroke="#FF660066" strokeWidth="1" />
      <Circle cx="45" cy="60" r="3" fill="#FF6600" opacity="0.5" />
      <Circle cx="55" cy="60" r="3" fill="#FF6600" opacity="0.5" />
    </Svg>
  );
}

function BloomSprite({ size = 64 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      <Defs>
        <SvgGrad id="blg" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#39FF14" stopOpacity="0.9" />
          <Stop offset="1" stopColor="#001500" stopOpacity="1" />
        </SvgGrad>
      </Defs>
      <Path d="M30 88 Q26 70 28 55 Q32 42 50 38 Q68 42 72 55 Q74 70 70 88Z" fill="#001500" stroke="#39FF14" strokeWidth="1.5" />
      <Ellipse cx="50" cy="30" rx="15" ry="17" fill="#001500" stroke="#39FF14" strokeWidth="1.8" />
      <Path d="M36 20 Q30 6 36 2 Q42 14 42 20Z" fill="#001500" stroke="#39FF14" strokeWidth="1.2" />
      <Path d="M50 18 Q50 4 56 2 Q56 16 54 20Z" fill="#001500" stroke="#39FF14" strokeWidth="1.2" />
      <Path d="M64 20 Q70 6 64 2 Q58 14 58 20Z" fill="#001500" stroke="#39FF14" strokeWidth="1.2" />
      <Circle cx="36" cy="2" r="3" fill="#39FF14" opacity="0.9" />
      <Circle cx="50" cy="2" r="3" fill="#FF6699" opacity="0.9" />
      <Circle cx="64" cy="2" r="3" fill="#39FF14" opacity="0.9" />
      <Circle cx="44" cy="30" r="5" fill="#001500" stroke="#39FF14" strokeWidth="1" />
      <Circle cx="56" cy="30" r="5" fill="#001500" stroke="#39FF14" strokeWidth="1" />
      <Circle cx="44" cy="30" r="2.5" fill="#39FF14" opacity="0.9" />
      <Circle cx="56" cy="30" r="2.5" fill="#39FF14" opacity="0.9" />
      <Path d="M45 38 Q50 42 55 38" stroke="#39FF14" strokeWidth="1.2" fill="none" />
      <Path d="M30 50 Q22 46 20 56 Q26 52 30 55Z" fill="#001500" stroke="#39FF1444" strokeWidth="1" />
      <Path d="M70 50 Q78 46 80 56 Q74 52 70 55Z" fill="#001500" stroke="#39FF1444" strokeWidth="1" />
      <Circle cx="22" cy="50" r="4" fill="#FF6699" opacity="0.8" />
      <Circle cx="78" cy="50" r="4" fill="#39FF14" opacity="0.8" />
    </Svg>
  );
}

function ZaxSprite({ size = 64 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      <Defs>
        <SvgGrad id="zxg" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#0080FF" stopOpacity="0.9" />
          <Stop offset="1" stopColor="#000510" stopOpacity="1" />
        </SvgGrad>
      </Defs>
      <Path d="M22 88 Q18 68 22 50 Q30 36 50 34 Q70 36 78 50 Q82 68 78 88Z" fill="#000510" stroke="#0080FF" strokeWidth="1.5" />
      <Ellipse cx="50" cy="26" rx="16" ry="18" fill="#000510" stroke="#0080FF" strokeWidth="1.8" />
      <Rect x="34" y="28" width="32" height="12" rx="6" fill="#000510" stroke="#0080FF" strokeWidth="2" />
      <Circle cx="43" cy="34" r="6.5" fill="#000510" stroke="#0080FF" strokeWidth="1.8" />
      <Circle cx="57" cy="34" r="6.5" fill="#000510" stroke="#0080FF" strokeWidth="1.8" />
      <Circle cx="43" cy="34" r="3" fill="#0080FF" opacity="0.85" />
      <Circle cx="57" cy="34" r="3" fill="#0080FF" opacity="0.85" />
      <Circle cx="43.8" cy="33.2" r="1.2" fill="#FFFFFF" />
      <Circle cx="57.8" cy="33.2" r="1.2" fill="#FFFFFF" />
      <Path d="M45 42 Q50 46 55 42" stroke="#0080FF" strokeWidth="1.2" fill="none" />
      <Circle cx="32" cy="58" r="5" fill="none" stroke="#0080FF" strokeWidth="1" opacity="0.7" />
      <Circle cx="32" cy="58" r="2" fill="#0080FF" opacity="0.5" />
      <Circle cx="68" cy="62" r="4" fill="none" stroke="#0080FF" strokeWidth="1" opacity="0.7" />
      <Circle cx="68" cy="62" r="1.8" fill="#0080FF" opacity="0.5" />
      <Path d="M22 52 Q14 48 12 58 Q18 56 22 58Z" fill="#000510" stroke="#0080FF44" strokeWidth="1" />
      <Path d="M78 52 Q86 48 88 58 Q82 56 78 58Z" fill="#000510" stroke="#0080FF44" strokeWidth="1" />
    </Svg>
  );
}

function Oracle9Sprite({ size = 64 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      <Defs>
        <SvgGrad id="og" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#FFFF00" stopOpacity="0.9" />
          <Stop offset="1" stopColor="#0f0f00" stopOpacity="1" />
        </SvgGrad>
      </Defs>
      <Polygon points="50,10 82,28 82,64 50,82 18,64 18,28" fill="#0f0f00" stroke="#FFFF00" strokeWidth="2" />
      <Polygon points="50,20 74,34 74,62 50,76 26,62 26,34" fill="#0f0f00" stroke="#FFFF0066" strokeWidth="1" />
      <Rect x="36" y="36" width="28" height="20" rx="2" fill="#0a0a00" stroke="#FFFF00" strokeWidth="1.5" />
      <Circle cx="45" cy="44" r="6" fill="#0a0a00" stroke="#FFFF00" strokeWidth="1.5" />
      <Circle cx="58" cy="44" r="6" fill="#0a0a00" stroke="#FFFF00" strokeWidth="1.5" />
      <Circle cx="45" cy="44" r="3.5" fill="#FFFF00" opacity="0.85" />
      <Circle cx="58" cy="44" r="3.5" fill="#FFFF00" opacity="0.85" />
      <Circle cx="45.8" cy="43.2" r="1.5" fill="#FFFFFF" />
      <Circle cx="58.8" cy="43.2" r="1.5" fill="#FFFFFF" />
      <Line x1="37" y1="50" x2="63" y2="50" stroke="#FFFF00" strokeWidth="1.2" />
      <Line x1="40" y1="54" x2="60" y2="54" stroke="#FFFF0088" strokeWidth="0.8" />
      <Line x1="50" y1="10" x2="50" y2="20" stroke="#FFFF00" strokeWidth="1.5" />
      <Circle cx="50" cy="8" r="3" fill="#FFFF00" opacity="0.9" />
      <Circle cx="82" cy="28" r="3" fill="#FFFF00" opacity="0.7" />
      <Circle cx="82" cy="64" r="3" fill="#FFFF00" opacity="0.7" />
      <Circle cx="50" cy="82" r="3" fill="#FFFF00" opacity="0.7" />
      <Circle cx="18" cy="64" r="3" fill="#FFFF00" opacity="0.7" />
      <Circle cx="18" cy="28" r="3" fill="#FFFF00" opacity="0.7" />
      <Line x1="50" y1="82" x2="50" y2="95" stroke="#FFFF00" strokeWidth="1.2" />
      <Line x1="30" y1="88" x2="70" y2="88" stroke="#FFFF00" strokeWidth="1.5" />
    </Svg>
  );
}

function MadameNeonSprite({ size = 64 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      <Defs>
        <SvgGrad id="mng" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#FF6600" stopOpacity="0.9" />
          <Stop offset="1" stopColor="#150a00" stopOpacity="1" />
        </SvgGrad>
      </Defs>
      <Ellipse cx="50" cy="65" rx="22" ry="26" fill="#150a00" stroke="#FF6600" strokeWidth="1.5" />
      <Ellipse cx="50" cy="30" rx="16" ry="18" fill="#150a00" stroke="#FF6600" strokeWidth="1.8" />
      <Path d="M34 18 Q28 4 36 2 Q38 12 42 18Z" fill="#FF0099" opacity="0.8" />
      <Path d="M50 14 Q52 2 58 4 Q58 16 54 18Z" fill="#FF6600" opacity="0.8" />
      <Path d="M66 18 Q72 4 64 2 Q62 12 58 18Z" fill="#FF0099" opacity="0.8" />
      <Path d="M34 20 Q20 18 18 28 Q24 22 34 24Z" fill="#FF0099" opacity="0.7" />
      <Path d="M66 20 Q80 18 82 28 Q76 22 66 24Z" fill="#FF0099" opacity="0.7" />
      <Ellipse cx="43" cy="28" rx="5" ry="5.5" fill="#0a0500" />
      <Ellipse cx="57" cy="28" rx="5" ry="5.5" fill="#0a0500" />
      <Circle cx="43" cy="28" r="3" fill="#FF6600" opacity="0.9" />
      <Circle cx="57" cy="28" r="3" fill="#FF6600" opacity="0.9" />
      <Circle cx="43.8" cy="27.2" r="1.2" fill="#FFFFFF" />
      <Circle cx="57.8" cy="27.2" r="1.2" fill="#FFFFFF" />
      <Line x1="37" y1="24" x2="43" y2="24" stroke="#FF0099" strokeWidth="1.5" />
      <Path d="M57 24 Q63 22 67 26" stroke="#FF0099" strokeWidth="1.2" fill="none" />
      <Path d="M42 37 Q50 44 58 37" stroke="#FF6600" strokeWidth="2" fill="none" />
      <Path d="M44 41 Q50 46 56 41" stroke="#FF004488" strokeWidth="1" fill="none" />
      <Circle cx="50" cy="58" r="8" fill="#0a0500" stroke="#FF660066" strokeWidth="1" />
      <Path d="M44 56 Q50 60 56 56" stroke="#FFFFFF44" strokeWidth="0.8" fill="none" />
    </Svg>
  );
}

export function CharacterSprite({ characterId, size = 64 }: { characterId: string; size?: number }) {
  switch (characterId) {
    case 'zephyr': return <ZephyrSprite size={size} />;
    case 'loco': return <LocoSprite size={size} />;
    case 'glitch': return <GlitchSprite size={size} />;
    case 'vyrex': return <VyrexSprite size={size} />;
    case 'moxie': return <MoxieSprite size={size} />;
    case 'crunch': return <CrunchSprite size={size} />;
    case 'bloom': return <BloomSprite size={size} />;
    case 'zax': return <ZaxSprite size={size} />;
    case 'oracle-9': return <Oracle9Sprite size={size} />;
    case 'madame-neon': return <MadameNeonSprite size={size} />;
    default: return <Oracle9Sprite size={size} />;
  }
}

// ─── ITEM SPRITES ─────────────────────────────────────────────────────────────

function BusPassSprite({ size = 40 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 80 60">
      <Defs>
        <SvgGrad id="bpg" x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0" stopColor="#001830" />
          <Stop offset="1" stopColor="#003344" />
        </SvgGrad>
      </Defs>
      <Rect x="2" y="4" width="76" height="52" rx="4" fill="url(#bpg)" stroke="#00FFFF" strokeWidth="2" />
      <Rect x="4" y="6" width="72" height="48" rx="3" fill="none" stroke="#00FFFF33" strokeWidth="0.8" />
      <Rect x="8" y="10" width="20" height="26" rx="2" fill="#001820" stroke="#00FFFF55" strokeWidth="1" />
      <Circle cx="18" cy="22" r="6" fill="#00FFFF33" stroke="#00FFFF" strokeWidth="1" />
      <Line x1="18" y1="22" x2="18" y2="14" stroke="#00FFFF" strokeWidth="1" />
      <Line x1="18" y1="22" x2="22" y2="26" stroke="#00FFFF" strokeWidth="1" />
      <Line x1="34" y1="14" x2="68" y2="14" stroke="#00FFFF" strokeWidth="1.5" />
      <Line x1="34" y1="20" x2="64" y2="20" stroke="#00FFFF66" strokeWidth="0.8" />
      <Line x1="34" y1="26" x2="60" y2="26" stroke="#00FFFF44" strokeWidth="0.8" />
      <Line x1="34" y1="32" x2="56" y2="32" stroke="#00FFFF33" strokeWidth="0.8" />
      <Rect x="8" y="42" width="64" height="6" rx="1" fill="#00FFFF11" stroke="#00FFFF33" strokeWidth="0.5" />
      <Line x1="12" y1="44" x2="14" y2="46" stroke="#00FFFF" strokeWidth="0.6" />
      <Line x1="16" y1="44" x2="18" y2="46" stroke="#00FFFF" strokeWidth="0.6" />
      <Line x1="20" y1="44" x2="22" y2="46" stroke="#00FFFF" strokeWidth="0.6" />
      <Line x1="24" y1="44" x2="26" y2="46" stroke="#00FFFF" strokeWidth="0.6" />
    </Svg>
  );
}

function ManifestoSprite({ size = 40 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 60 80">
      <Defs>
        <SvgGrad id="mpg" x1="0" y1="0" x2="0.5" y2="1">
          <Stop offset="0" stopColor="#1a0022" />
          <Stop offset="1" stopColor="#0a0014" />
        </SvgGrad>
      </Defs>
      <Path d="M8 6 Q4 4 6 10 Q8 16 10 14 Q14 10 12 4 Q10 2 8 6Z" fill="#FF00FF33" />
      <Path d="M52 8 Q56 6 56 12 Q54 16 50 14 Q48 8 50 4 Q52 2 52 8Z" fill="#FF00FF33" />
      <Path d="M6 8 Q10 6 14 4 L46 2 Q52 2 54 8 L56 70 Q54 76 48 76 L12 78 Q6 78 4 72 L6 8Z" fill="url(#mpg)" stroke="#FF00FF" strokeWidth="1.5" />
      <Path d="M6 8 Q10 6 14 4 L46 2 Q52 2 54 8 Q50 12 46 10 L14 12 Q10 14 6 8Z" fill="#FF00FF22" />
      <Line x1="12" y1="22" x2="48" y2="22" stroke="#FF00FF" strokeWidth="1.5" />
      <Line x1="12" y1="30" x2="44" y2="30" stroke="#FF00FF88" strokeWidth="0.8" />
      <Line x1="12" y1="36" x2="46" y2="36" stroke="#FF00FF66" strokeWidth="0.8" />
      <Line x1="12" y1="42" x2="40" y2="42" stroke="#FF00FF55" strokeWidth="0.8" />
      <Line x1="12" y1="48" x2="44" y2="48" stroke="#FF00FF44" strokeWidth="0.8" />
      <Line x1="12" y1="54" x2="38" y2="54" stroke="#FF00FF33" strokeWidth="0.8" />
      <Line x1="12" y1="60" x2="42" y2="60" stroke="#FF00FF22" strokeWidth="0.8" />
    </Svg>
  );
}

function RitualTokenSprite({ size = 40 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 60 60">
      <Defs>
        <SvgGrad id="rtg" x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0" stopColor="#2a1a00" />
          <Stop offset="1" stopColor="#1a0a00" />
        </SvgGrad>
      </Defs>
      <Circle cx="30" cy="30" r="27" fill="url(#rtg)" stroke="#39FF14" strokeWidth="2" />
      <Circle cx="30" cy="30" r="22" fill="none" stroke="#39FF1455" strokeWidth="1" />
      <Circle cx="30" cy="30" r="16" fill="#1a0a00" stroke="#39FF14" strokeWidth="1.5" />
      <Polygon points="30,16 33,26 43,26 35,32 38,42 30,36 22,42 25,32 17,26 27,26" fill="#39FF14" opacity="0.8" />
      <Circle cx="30" cy="30" r="4" fill="#39FF14" opacity="0.9" />
      <Line x1="30" y1="4" x2="30" y2="8" stroke="#39FF14" strokeWidth="1.5" />
      <Line x1="30" y1="52" x2="30" y2="56" stroke="#39FF14" strokeWidth="1.5" />
      <Line x1="4" y1="30" x2="8" y2="30" stroke="#39FF14" strokeWidth="1.5" />
      <Line x1="52" y1="30" x2="56" y2="30" stroke="#39FF14" strokeWidth="1.5" />
    </Svg>
  );
}

function FrequencyCrystalSprite({ size = 40 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 60 80">
      <Defs>
        <SvgGrad id="fcg" x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0" stopColor="#FF00FF" stopOpacity="0.9" />
          <Stop offset="1" stopColor="#4400AA" stopOpacity="1" />
        </SvgGrad>
        <SvgGrad id="fcg2" x1="0" y1="0" x2="1" y2="0">
          <Stop offset="0" stopColor="#FFFFFF" stopOpacity="0.6" />
          <Stop offset="1" stopColor="#FF00FF" stopOpacity="0" />
        </SvgGrad>
      </Defs>
      <Polygon points="30,4 48,20 52,44 30,76 8,44 12,20" fill="url(#fcg)" stroke="#FF00FF" strokeWidth="1.5" />
      <Polygon points="30,4 48,20 30,28" fill="#FFFFFF22" />
      <Polygon points="30,4 12,20 30,28" fill="#FFFFFF11" />
      <Line x1="30" y1="4" x2="30" y2="76" stroke="#FFFFFF" strokeWidth="0.5" opacity="0.4" />
      <Line x1="12" y1="20" x2="52" y2="44" stroke="#FFFFFF" strokeWidth="0.5" opacity="0.3" />
      <Line x1="52" y1="20" x2="8" y2="44" stroke="#FFFFFF" strokeWidth="0.5" opacity="0.3" />
      <Circle cx="30" cy="36" r="6" fill="#FFFFFF33" stroke="#FFFFFF" strokeWidth="0.5" />
    </Svg>
  );
}

function MemoryFragmentSprite({ size = 40, variant = 0 }: { size?: number; variant?: number }) {
  const colors = ['#FF6600', '#FF8800', '#FFAA00', '#FF4400', '#FF2200'];
  const c = colors[variant % colors.length];
  return (
    <Svg width={size} height={size} viewBox="0 0 60 60">
      <Defs>
        <SvgGrad id={`mfg${variant}`} x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0" stopColor={c} stopOpacity="0.9" />
          <Stop offset="1" stopColor="#1a0800" stopOpacity="1" />
        </SvgGrad>
      </Defs>
      <Polygon points="30,6 46,18 52,36 42,52 18,52 8,36 14,18" fill={`url(#mfg${variant})`} stroke={c} strokeWidth="1.5" />
      <Polygon points="30,6 46,18 30,24" fill="#FFFFFF22" />
      <Line x1="30" y1="6" x2="30" y2="52" stroke="#FFFFFF" strokeWidth="0.5" opacity="0.3" />
      <Circle cx="30" cy="30" r="8" fill="#00000044" stroke={c} strokeWidth="1" />
      <Circle cx="30" cy="30" r="4" fill={c} opacity="0.8" />
      <Circle cx="30" cy="30" r="2" fill="#FFFFFF" opacity="0.6" />
    </Svg>
  );
}

function ImpossibleSeedSprite({ size = 40 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 60 70">
      <Defs>
        <SvgGrad id="isg" x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0" stopColor="#39FF14" stopOpacity="0.9" />
          <Stop offset="1" stopColor="#001500" stopOpacity="1" />
        </SvgGrad>
      </Defs>
      <Ellipse cx="30" cy="28" rx="18" ry="22" fill="url(#isg)" stroke="#39FF14" strokeWidth="2" />
      <Ellipse cx="30" cy="28" rx="10" ry="14" fill="#001500" stroke="#39FF1488" strokeWidth="1" />
      <Path d="M30 50 Q26 56 24 64 Q30 60 30 64 Q30 60 36 64 Q34 56 30 50Z" fill="#39FF14" opacity="0.8" />
      <Path d="M22 18 Q14 14 12 22" stroke="#39FF14" strokeWidth="1.2" fill="none" />
      <Path d="M38 18 Q46 14 48 22" stroke="#39FF14" strokeWidth="1.2" fill="none" />
      <Circle cx="30" cy="28" r="5" fill="#39FF14" opacity="0.6" />
      <Circle cx="30" cy="28" r="2.5" fill="#FFFFFF" opacity="0.5" />
    </Svg>
  );
}

function OracleKeySprite({ size = 40 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 60 90">
      <Defs>
        <SvgGrad id="okg" x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0" stopColor="#FFFF00" stopOpacity="0.9" />
          <Stop offset="1" stopColor="#1a1a00" stopOpacity="1" />
        </SvgGrad>
      </Defs>
      <Circle cx="30" cy="22" r="18" fill="#1a1a00" stroke="#FFFF00" strokeWidth="2" />
      <Circle cx="30" cy="22" r="12" fill="#1a1a00" stroke="#FFFF0066" strokeWidth="1" />
      <Circle cx="30" cy="22" r="6" fill="#FFFF00" opacity="0.6" />
      <Polygon points="30,10 32,18 40,18 34,24 36,32 30,28 24,32 26,24 20,18 28,18" fill="#FFFF00" opacity="0.8" />
      <Rect x="27" y="40" width="6" height="40" rx="2" fill="#FFFF00" opacity="0.8" />
      <Rect x="33" y="56" width="8" height="5" rx="1" fill="#FFFF00" opacity="0.8" />
      <Rect x="33" y="66" width="6" height="5" rx="1" fill="#FFFF00" opacity="0.8" />
    </Svg>
  );
}

function GlitchTapeSprite({ size = 40 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 80 60">
      <Defs>
        <SvgGrad id="gtg" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#112200" />
          <Stop offset="1" stopColor="#001500" />
        </SvgGrad>
      </Defs>
      <Rect x="4" y="8" width="72" height="48" rx="4" fill="url(#gtg)" stroke="#39FF14" strokeWidth="2" />
      <Rect x="4" y="8" width="72" height="12" rx="4" fill="#39FF1411" />
      <Rect x="14" y="22" width="52" height="24" rx="2" fill="#001000" stroke="#39FF1444" strokeWidth="1" />
      <Circle cx="24" cy="34" r="8" fill="#002200" stroke="#39FF14" strokeWidth="1.5" />
      <Circle cx="56" cy="34" r="8" fill="#002200" stroke="#39FF14" strokeWidth="1.5" />
      <Circle cx="24" cy="34" r="3" fill="#39FF14" opacity="0.5" />
      <Circle cx="56" cy="34" r="3" fill="#39FF14" opacity="0.5" />
      <Line x1="24" y1="26" x2="56" y2="26" stroke="#39FF14" strokeWidth="0.8" />
      <Line x1="24" y1="42" x2="56" y2="42" stroke="#39FF1444" strokeWidth="0.8" />
      <Rect x="30" y="28" width="20" height="12" rx="1" fill="#39FF1411" />
      <Line x1="8" y1="14" x2="14" y2="14" stroke="#39FF14" strokeWidth="1" />
      <Line x1="66" y1="14" x2="72" y2="14" stroke="#39FF14" strokeWidth="1" />
      <Line x1="8" y1="18" x2="18" y2="18" stroke="#39FF14" strokeWidth="1" />
    </Svg>
  );
}

function TempIdentitySprite({ size = 40 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 70 50">
      <Defs>
        <SvgGrad id="tig" x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0" stopColor="#1a0022" />
          <Stop offset="1" stopColor="#0a0014" />
        </SvgGrad>
      </Defs>
      <Rect x="2" y="2" width="66" height="46" rx="4" fill="url(#tig)" stroke="#FF00FF" strokeWidth="2" />
      <Rect x="6" y="8" width="22" height="28" rx="2" fill="#0a0014" stroke="#FF00FF55" strokeWidth="1" />
      <Circle cx="17" cy="20" r="7" fill="#FF00FF22" stroke="#FF00FF" strokeWidth="1.2" />
      <Path d="M12 28 Q17 24 22 28" stroke="#FF00FF" strokeWidth="1" fill="none" />
      <Line x1="16" y1="14" x2="18" y2="14" stroke="#FFFFFF44" strokeWidth="0.8" />
      <Line x1="33" y1="12" x2="62" y2="12" stroke="#FF00FF" strokeWidth="1.5" />
      <Line x1="33" y1="19" x2="60" y2="19" stroke="#FF00FF77" strokeWidth="0.8" />
      <Line x1="33" y1="25" x2="58" y2="25" stroke="#FF00FF55" strokeWidth="0.8" />
      <Line x1="33" y1="31" x2="55" y2="31" stroke="#FF00FF33" strokeWidth="0.8" />
      <Rect x="6" y="38" width="58" height="6" rx="1" fill="#FF00FF11" stroke="#FF00FF33" strokeWidth="0.5" />
      <Line x1="10" y1="40" x2="12" y2="42" stroke="#FF00FF" strokeWidth="0.6" />
      <Line x1="15" y1="40" x2="17" y2="42" stroke="#FF00FF" strokeWidth="0.6" />
    </Svg>
  );
}

function CrunchSnackSprite({ size = 40 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 50 70">
      <Defs>
        <SvgGrad id="csg" x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0" stopColor="#FF6600" stopOpacity="0.9" />
          <Stop offset="1" stopColor="#330000" stopOpacity="1" />
        </SvgGrad>
      </Defs>
      <Path d="M8 10 Q6 4 10 2 L40 2 Q44 4 42 10 L44 60 Q42 66 38 66 L12 66 Q8 66 6 60Z" fill="url(#csg)" stroke="#FF6600" strokeWidth="2" />
      <Path d="M8 10 Q6 4 10 2 L40 2 Q44 4 42 10 Q36 16 25 14 Q14 16 8 10Z" fill="#FF000044" />
      <Line x1="14" y1="20" x2="36" y2="20" stroke="#FFFFFF44" strokeWidth="0.8" />
      <Line x1="14" y1="26" x2="36" y2="26" stroke="#FFFFFF33" strokeWidth="0.8" />
      <Line x1="14" y1="32" x2="36" y2="32" stroke="#FFFFFF22" strokeWidth="0.8" />
      <Circle cx="25" cy="44" r="10" fill="#FFFFFF11" stroke="#FF660066" strokeWidth="1" />
      <Polygon points="25,36 28,42 35,42 29,47 31,54 25,50 19,54 21,47 15,42 22,42" fill="#FF6600" opacity="0.9" />
      <Circle cx="25" cy="44" r="3" fill="#FFDD00" opacity="0.8" />
    </Svg>
  );
}

function SlotTokenSprite({ size = 40 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 60 60">
      <Defs>
        <SvgGrad id="stg" x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0" stopColor="#FFD700" stopOpacity="0.9" />
          <Stop offset="1" stopColor="#1a1000" stopOpacity="1" />
        </SvgGrad>
      </Defs>
      <Circle cx="30" cy="30" r="27" fill="url(#stg)" stroke="#FFD700" strokeWidth="2" />
      <Circle cx="30" cy="30" r="21" fill="#1a1000" stroke="#FFD70066" strokeWidth="1" />
      <Circle cx="30" cy="30" r="14" fill="#1a1000" stroke="#FFD700" strokeWidth="1.5" />
      <Path d="M26 22 Q28 16 30 14 Q32 16 34 22 Q32 26 30 24 Q28 26 26 22Z" fill="#FFD700" opacity="0.85" />
      <Path d="M22 30 Q16 32 14 30 Q16 28 22 26 Q26 28 24 30 Q26 32 22 30Z" fill="#FFD700" opacity="0.85" />
      <Path d="M38 30 Q44 32 46 30 Q44 28 38 26 Q34 28 36 30 Q34 32 38 30Z" fill="#FFD700" opacity="0.85" />
      <Path d="M26 38 Q28 44 30 46 Q32 44 34 38 Q32 34 30 36 Q28 34 26 38Z" fill="#FFD700" opacity="0.85" />
      <Circle cx="30" cy="30" r="5" fill="#FFD700" opacity="0.9" />
    </Svg>
  );
}

export function ItemSprite({ itemId, size = 40 }: { itemId: string; size?: number }) {
  if (itemId === 'bus-pass') return <BusPassSprite size={size} />;
  if (itemId === 'manifesto') return <ManifestoSprite size={size} />;
  if (itemId === 'ritual-token') return <RitualTokenSprite size={size} />;
  if (itemId === 'frequency-crystal') return <FrequencyCrystalSprite size={size} />;
  if (itemId === 'memory-fragment-1') return <MemoryFragmentSprite size={size} variant={0} />;
  if (itemId === 'memory-fragment-2') return <MemoryFragmentSprite size={size} variant={1} />;
  if (itemId === 'memory-fragment-3') return <MemoryFragmentSprite size={size} variant={2} />;
  if (itemId === 'memory-fragment-4') return <MemoryFragmentSprite size={size} variant={3} />;
  if (itemId === 'memory-fragment-5') return <MemoryFragmentSprite size={size} variant={4} />;
  if (itemId === 'impossible-seed') return <ImpossibleSeedSprite size={size} />;
  if (itemId === 'oracle-key') return <OracleKeySprite size={size} />;
  if (itemId === 'glitch-tape') return <GlitchTapeSprite size={size} />;
  if (itemId === 'temp-identity') return <TempIdentitySprite size={size} />;
  if (itemId === 'crunch-snack') return <CrunchSnackSprite size={size} />;
  if (itemId.startsWith('slot-token') || itemId === 'slot-token') return <SlotTokenSprite size={size} />;
  return <MemoryFragmentSprite size={size} variant={0} />;
}

// ─── HOTSPOT / ZONE PROP ICONS ─────────────────────────────────────────────────

function SignIcon({ size = 32, color = '#00FFFF' }: { size?: number; color?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 60 70">
      <Rect x="26" y="4" width="8" height="60" rx="2" fill={color} opacity="0.8" />
      <Rect x="8" y="4" width="44" height="28" rx="3" fill="#001020" stroke={color} strokeWidth="2" />
      <Line x1="14" y1="12" x2="46" y2="12" stroke={color} strokeWidth="1.5" />
      <Line x1="14" y1="18" x2="42" y2="18" stroke={color} strokeWidth="1" opacity="0.7" />
      <Line x1="14" y1="24" x2="40" y2="24" stroke={color} strokeWidth="0.8" opacity="0.5" />
    </Svg>
  );
}

function TrashIcon({ size = 32, color = '#888888' }: { size?: number; color?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 60 80">
      <Rect x="10" y="20" width="40" height="50" rx="3" fill="#111111" stroke={color} strokeWidth="2" />
      <Rect x="6" y="14" width="48" height="10" rx="2" fill="#111111" stroke={color} strokeWidth="1.5" />
      <Rect x="22" y="6" width="16" height="10" rx="2" fill="#111111" stroke={color} strokeWidth="1.5" />
      <Line x1="22" y1="32" x2="22" y2="62" stroke={color} strokeWidth="1" opacity="0.6" />
      <Line x1="30" y1="32" x2="30" y2="62" stroke={color} strokeWidth="1" opacity="0.6" />
      <Line x1="38" y1="32" x2="38" y2="62" stroke={color} strokeWidth="1" opacity="0.6" />
    </Svg>
  );
}

function BenchIcon({ size = 32, color = '#FFFF00' }: { size?: number; color?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 80 50">
      <Rect x="4" y="14" width="72" height="10" rx="3" fill="#111100" stroke={color} strokeWidth="2" />
      <Rect x="4" y="26" width="72" height="6" rx="2" fill="#111100" stroke={color} strokeWidth="1.5" />
      <Rect x="8" y="32" width="8" height="16" rx="2" fill="#111100" stroke={color} strokeWidth="1.5" />
      <Rect x="64" y="32" width="8" height="16" rx="2" fill="#111100" stroke={color} strokeWidth="1.5" />
    </Svg>
  );
}

function CactusIcon({ size = 32, color = '#39FF14' }: { size?: number; color?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 60 80">
      <Rect x="22" y="20" width="16" height="52" rx="6" fill="#001500" stroke={color} strokeWidth="2" />
      <Path d="M22 40 Q8 38 6 26 Q12 24 14 36 Q18 38 22 36Z" fill="#001500" stroke={color} strokeWidth="1.5" />
      <Path d="M38 34 Q52 32 54 20 Q48 18 46 30 Q42 32 38 30Z" fill="#001500" stroke={color} strokeWidth="1.5" />
      <Circle cx="30" cy="18" r="4" fill={color} opacity="0.7" />
      <Line x1="22" y1="48" x2="14" y2="44" stroke={color} strokeWidth="0.8" />
      <Line x1="38" y1="42" x2="46" y2="38" stroke={color} strokeWidth="0.8" />
    </Svg>
  );
}

function VendingIcon({ size = 32, color = '#FF00FF' }: { size?: number; color?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 60 90">
      <Rect x="6" y="6" width="48" height="78" rx="4" fill="#0a0014" stroke={color} strokeWidth="2" />
      <Rect x="10" y="12" width="40" height="30" rx="2" fill="#000a10" stroke={color} strokeWidth="1" />
      <Circle cx="22" cy="27" r="7" fill={color} opacity="0.3" stroke={color} strokeWidth="1" />
      <Circle cx="38" cy="27" r="7" fill={color} opacity="0.3" stroke={color} strokeWidth="1" />
      <Circle cx="22" cy="27" r="3" fill={color} opacity="0.8" />
      <Circle cx="38" cy="27" r="3" fill={color} opacity="0.8" />
      <Rect x="14" y="50" width="32" height="22" rx="2" fill="#0a0014" stroke={color} strokeWidth="1" />
      <Circle cx="30" cy="61" r="8" fill={color} opacity="0.2" stroke={color} strokeWidth="1" />
      <Line x1="14" y1="78" x2="46" y2="78" stroke={color} strokeWidth="1.5" />
    </Svg>
  );
}

function SigilIcon({ size = 32, color = '#FF00FF' }: { size?: number; color?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 60 60">
      <Circle cx="30" cy="30" r="26" fill="none" stroke={color} strokeWidth="1.5" opacity="0.5" />
      <Polygon points="30,6 35,22 52,22 38,32 43,48 30,38 17,48 22,32 8,22 25,22" fill={color} opacity="0.7" />
      <Circle cx="30" cy="30" r="6" fill={color} opacity="0.9" />
      <Circle cx="30" cy="30" r="3" fill="#FFFFFF" opacity="0.5" />
    </Svg>
  );
}

function HorizonIcon({ size = 32, color = '#FF6600' }: { size?: number; color?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 80 50">
      <Line x1="4" y1="30" x2="76" y2="30" stroke={color} strokeWidth="2" />
      <Circle cx="40" cy="20" r="10" fill="#1a0500" stroke={color} strokeWidth="2" />
      <Path d="M20 30 Q30 20 40 20 Q50 20 60 30" stroke={color} strokeWidth="1.5" fill="none" opacity="0.7" />
      <Line x1="40" y1="4" x2="40" y2="10" stroke={color} strokeWidth="1.5" />
    </Svg>
  );
}

function StoreIcon({ size = 32, color = '#FF00FF' }: { size?: number; color?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 70 70">
      <Rect x="8" y="28" width="54" height="38" rx="2" fill="#0a0014" stroke={color} strokeWidth="2" />
      <Path d="M4 28 Q8 10 16 8 L54 8 Q62 10 66 28Z" fill="#0a0014" stroke={color} strokeWidth="2" />
      <Rect x="24" y="42" width="22" height="24" rx="2" fill="#000" stroke={color} strokeWidth="1.5" />
      <Rect x="34" y="42" width="2" height="24" fill={color} opacity="0.5" />
      <Rect x="24" y="54" width="22" height="2" fill={color} opacity="0.5" />
      <Line x1="14" y1="18" x2="56" y2="18" stroke={color} strokeWidth="1" opacity="0.6" />
    </Svg>
  );
}

function PortalIcon({ size = 32, color = '#00FFFF' }: { size?: number; color?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 60 60">
      <Circle cx="30" cy="30" r="26" fill="none" stroke={color} strokeWidth="2" />
      <Circle cx="30" cy="30" r="20" fill="none" stroke={color} strokeWidth="1.5" opacity="0.7" />
      <Circle cx="30" cy="30" r="14" fill="none" stroke={color} strokeWidth="1" opacity="0.5" />
      <Circle cx="30" cy="30" r="8" fill={color} opacity="0.3" stroke={color} strokeWidth="1" />
      <Circle cx="30" cy="30" r="3" fill={color} opacity="0.9" />
      <Line x1="30" y1="4" x2="30" y2="14" stroke={color} strokeWidth="1.5" />
      <Line x1="30" y1="46" x2="30" y2="56" stroke={color} strokeWidth="1.5" />
      <Line x1="4" y1="30" x2="14" y2="30" stroke={color} strokeWidth="1.5" />
      <Line x1="46" y1="30" x2="56" y2="30" stroke={color} strokeWidth="1.5" />
    </Svg>
  );
}

function FountainIcon({ size = 32, color = '#00FFFF' }: { size?: number; color?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 60 70">
      <Rect x="20" y="56" width="20" height="10" rx="2" fill="#001020" stroke={color} strokeWidth="1.5" />
      <Rect x="8" y="46" width="44" height="14" rx="3" fill="#001020" stroke={color} strokeWidth="2" />
      <Rect x="26" y="20" width="8" height="28" rx="2" fill="#001020" stroke={color} strokeWidth="1.5" />
      <Circle cx="30" cy="16" r="6" fill={color} opacity="0.3" stroke={color} strokeWidth="1.5" />
      <Path d="M24 16 Q18 8 20 4 Q26 8 24 16Z" fill={color} opacity="0.6" />
      <Path d="M36 16 Q42 8 40 4 Q34 8 36 16Z" fill={color} opacity="0.6" />
      <Path d="M30 10 Q30 4 30 2" stroke={color} strokeWidth="1.5" fill="none" />
    </Svg>
  );
}

function CameraIcon({ size = 32, color = '#39FF14' }: { size?: number; color?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 70 60">
      <Rect x="6" y="14" width="58" height="42" rx="4" fill="#001500" stroke={color} strokeWidth="2" />
      <Path d="M20 14 Q22 6 28 6 L42 6 Q48 6 50 14Z" fill="#001500" stroke={color} strokeWidth="1.5" />
      <Circle cx="35" cy="34" r="14" fill="#001500" stroke={color} strokeWidth="1.5" />
      <Circle cx="35" cy="34" r="9" fill="#002200" stroke={color} strokeWidth="1" />
      <Circle cx="35" cy="34" r="5" fill={color} opacity="0.5" />
      <Circle cx="35" cy="34" r="2" fill={color} opacity="0.9" />
      <Circle cx="14" cy="22" r="4" fill="#001500" stroke={color} strokeWidth="1" />
    </Svg>
  );
}

function TapeIcon({ size = 32, color = '#FF6600' }: { size?: number; color?: string }) {
  return <GlitchTapeSprite size={size} />;
}

function AntennaIcon({ size = 32, color = '#39FF14' }: { size?: number; color?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 60 80">
      <Rect x="26" y="30" width="8" height="44" rx="2" fill="#001500" stroke={color} strokeWidth="1.5" />
      <Path d="M30 30 L10 10" stroke={color} strokeWidth="2" />
      <Path d="M30 30 L50 10" stroke={color} strokeWidth="2" />
      <Circle cx="10" cy="10" r="4" fill={color} opacity="0.8" />
      <Circle cx="50" cy="10" r="4" fill={color} opacity="0.8" />
      <Circle cx="30" cy="30" r="6" fill={color} opacity="0.4" stroke={color} strokeWidth="1" />
      <Circle cx="30" cy="30" r="12" fill="none" stroke={color} strokeWidth="0.8" opacity="0.5" />
      <Circle cx="30" cy="30" r="18" fill="none" stroke={color} strokeWidth="0.6" opacity="0.3" />
    </Svg>
  );
}

function DrumIcon({ size = 32, color = '#39FF14' }: { size?: number; color?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 70 70">
      <Ellipse cx="35" cy="20" rx="28" ry="10" fill="#001500" stroke={color} strokeWidth="2" />
      <Rect x="7" y="20" width="56" height="36" rx="0" fill="#001500" stroke={color} strokeWidth="1.5" />
      <Ellipse cx="35" cy="56" rx="28" ry="10" fill="#001500" stroke={color} strokeWidth="2" />
      <Line x1="20" y1="14" x2="50" y2="14" stroke={color} strokeWidth="1.5" />
      <Line x1="7" y1="20" x2="35" y2="30" stroke={color} strokeWidth="1" opacity="0.6" />
      <Line x1="63" y1="20" x2="35" y2="30" stroke={color} strokeWidth="1" opacity="0.6" />
      <Circle cx="35" cy="38" r="8" fill="#002200" stroke={color} strokeWidth="1" />
    </Svg>
  );
}

function RadioIcon({ size = 32, color = '#FF00FF' }: { size?: number; color?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 80 60">
      <Rect x="6" y="20" width="68" height="38" rx="4" fill="#0a0014" stroke={color} strokeWidth="2" />
      <Path d="M40 20 L20 4" stroke={color} strokeWidth="2" />
      <Path d="M40 20 L60 6" stroke={color} strokeWidth="1.5" opacity="0.6" />
      <Circle cx="22" cy="38" r="12" fill="#0a0014" stroke={color} strokeWidth="1.5" />
      <Circle cx="22" cy="38" r="7" fill="#0a0014" stroke={color} strokeWidth="1" />
      <Circle cx="22" cy="38" r="3" fill={color} opacity="0.7" />
      <Rect x="40" y="28" width="28" height="20" rx="2" fill="#000" stroke={color} strokeWidth="1" />
      <Line x1="44" y1="34" x2="64" y2="34" stroke={color} strokeWidth="1" opacity="0.6" />
      <Line x1="44" y1="39" x2="60" y2="39" stroke={color} strokeWidth="1" opacity="0.4" />
    </Svg>
  );
}

function MusicNoteIcon({ size = 32, color = '#00FFFF' }: { size?: number; color?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 60 70">
      <Path d="M22 52 Q14 56 12 48 Q10 40 18 36 Q26 32 28 40 L28 16 L52 10 L52 32 Q44 30 40 36 Q36 42 42 48 Q48 54 56 48" stroke={color} strokeWidth="2" fill="none" />
      <Circle cx="20" cy="46" r="8" fill={color} opacity="0.7" />
      <Circle cx="44" cy="44" r="8" fill={color} opacity="0.7" />
      <Line x1="28" y1="16" x2="52" y2="10" stroke={color} strokeWidth="1.5" />
    </Svg>
  );
}

function TempleAltarIcon({ size = 32, color = '#FFFF00' }: { size?: number; color?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 70 70">
      <Polygon points="35,6 60,28 52,62 18,62 10,28" fill="#0f0f00" stroke={color} strokeWidth="2" />
      <Polygon points="35,18 50,32 44,54 26,54 20,32" fill="#0f0f00" stroke={color} strokeWidth="1.2" />
      <Circle cx="35" cy="36" r="8" fill={color} opacity="0.3" stroke={color} strokeWidth="1.5" />
      <Circle cx="35" cy="36" r="4" fill={color} opacity="0.8" />
      <Line x1="35" y1="6" x2="35" y2="18" stroke={color} strokeWidth="1.5" />
    </Svg>
  );
}

function ServerIcon({ size = 32, color = '#39FF14' }: { size?: number; color?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 60 80">
      <Rect x="8" y="6" width="44" height="20" rx="2" fill="#001500" stroke={color} strokeWidth="1.5" />
      <Rect x="8" y="30" width="44" height="20" rx="2" fill="#001500" stroke={color} strokeWidth="1.5" />
      <Rect x="8" y="54" width="44" height="20" rx="2" fill="#001500" stroke={color} strokeWidth="1.5" />
      <Circle cx="44" cy="16" r="3" fill={color} opacity="0.8" />
      <Circle cx="44" cy="40" r="3" fill={color} opacity="0.6" />
      <Circle cx="44" cy="64" r="3" fill={color} opacity="0.4" />
      <Line x1="14" y1="16" x2="36" y2="16" stroke={color} strokeWidth="0.8" opacity="0.5" />
      <Line x1="14" y1="40" x2="36" y2="40" stroke={color} strokeWidth="0.8" opacity="0.5" />
      <Line x1="14" y1="64" x2="36" y2="64" stroke={color} strokeWidth="0.8" opacity="0.5" />
    </Svg>
  );
}

function TerminalIcon({ size = 32, color = '#FFFF00' }: { size?: number; color?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 70 60">
      <Rect x="4" y="4" width="62" height="52" rx="4" fill="#0a0a00" stroke={color} strokeWidth="2" />
      <Rect x="8" y="8" width="54" height="40" rx="2" fill="#050500" />
      <Path d="M12 22 L20 28 L12 34" stroke={color} strokeWidth="2" fill="none" />
      <Line x1="24" y1="34" x2="44" y2="34" stroke={color} strokeWidth="2" />
      <Circle cx="50" cy="34" r="2" fill={color} opacity="0.8" />
    </Svg>
  );
}

function CoffeeIcon({ size = 32, color = '#FF6600' }: { size?: number; color?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 60 70">
      <Path d="M10 22 L12 62 Q14 68 20 68 L40 68 Q46 68 48 62 L50 22Z" fill="#1a0800" stroke={color} strokeWidth="2" />
      <Line x1="10" y1="22" x2="50" y2="22" stroke={color} strokeWidth="2" />
      <Path d="M50 30 Q60 30 60 38 Q60 46 50 46" stroke={color} strokeWidth="2" fill="none" />
      <Path d="M22 10 Q22 4 28 2 Q28 10 22 10Z" fill={color} opacity="0.6" />
      <Path d="M30 8 Q30 2 36 2 Q36 8 30 8Z" fill={color} opacity="0.6" />
      <Circle cx="30" cy="44" r="10" fill="#0a0400" stroke={color} strokeWidth="1" />
      <Circle cx="30" cy="44" r="5" fill={color} opacity="0.4" />
    </Svg>
  );
}

function ChairIcon({ size = 32, color = '#FF6600' }: { size?: number; color?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 60 80">
      <Rect x="10" y="24" width="40" height="6" rx="2" fill="#1a0800" stroke={color} strokeWidth="1.5" />
      <Rect x="16" y="30" width="28" height="22" rx="2" fill="#1a0800" stroke={color} strokeWidth="1.5" />
      <Rect x="10" y="8" width="8" height="28" rx="2" fill="#1a0800" stroke={color} strokeWidth="1.5" />
      <Rect x="42" y="8" width="8" height="28" rx="2" fill="#1a0800" stroke={color} strokeWidth="1.5" />
      <Rect x="16" y="52" width="6" height="22" rx="2" fill="#1a0800" stroke={color} strokeWidth="1.5" />
      <Rect x="38" y="52" width="6" height="22" rx="2" fill="#1a0800" stroke={color} strokeWidth="1.5" />
    </Svg>
  );
}

function StarIcon({ size = 32, color = '#FF6600' }: { size?: number; color?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 60 60">
      <Polygon points="30,4 36,22 55,22 41,33 46,52 30,41 14,52 19,33 5,22 24,22" fill={color} opacity="0.85" />
      <Polygon points="30,14 33,22 42,22 35,27 38,36 30,30 22,36 25,27 18,22 27,22" fill="#FFFFFF" opacity="0.3" />
      <Circle cx="30" cy="30" r="5" fill="#FFFFFF" opacity="0.5" />
    </Svg>
  );
}

function DoorIcon({ size = 32, color = '#FFD700' }: { size?: number; color?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 50 80">
      <Rect x="4" y="4" width="42" height="72" rx="2" fill="#0a0500" stroke={color} strokeWidth="2" />
      <Rect x="30" y="36" width="8" height="8" rx="4" fill={color} opacity="0.8" />
      <Line x1="25" y1="4" x2="25" y2="76" stroke={color} strokeWidth="0.8" opacity="0.3" />
    </Svg>
  );
}

function IceIcon({ size = 32, color = '#00FFFF' }: { size?: number; color?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 60 70">
      <Rect x="8" y="8" width="44" height="56" rx="4" fill="#001820" stroke={color} strokeWidth="2" />
      <Rect x="12" y="12" width="36" height="44" rx="2" fill="#001020" />
      <Polygon points="30,18 38,26 34,36 26,36 22,26" fill={color} opacity="0.4" stroke={color} strokeWidth="1" />
      <Polygon points="30,22 36,28 33,35 27,35 24,28" fill={color} opacity="0.3" />
      <Circle cx="30" cy="28" r="4" fill={color} opacity="0.8" />
    </Svg>
  );
}

function WaterIcon({ size = 32, color = '#0080FF' }: { size?: number; color?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 70 60">
      <Path d="M6 34 Q16 20 30 18 Q44 20 54 34 Q60 42 58 52 L12 52 Q10 42 6 34Z" fill="#001830" stroke={color} strokeWidth="2" />
      <Path d="M10 38 Q20 26 30 24 Q40 26 50 38" fill="none" stroke={color} strokeWidth="1.5" opacity="0.6" />
      <Circle cx="30" cy="36" r="8" fill={color} opacity="0.3" />
      <Path d="M24 8 Q30 2 36 8 Q30 16 24 8Z" fill={color} opacity="0.7" />
    </Svg>
  );
}

function FishIcon({ size = 32, color = '#0080FF' }: { size?: number; color?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 80 50">
      <Path d="M14 25 Q6 10 2 25 Q6 40 14 25Z" fill={color} opacity="0.8" />
      <Ellipse cx="44" cy="25" rx="30" ry="16" fill="#001830" stroke={color} strokeWidth="2" />
      <Circle cx="62" cy="20" r="4" fill={color} opacity="0.5" stroke={color} strokeWidth="1" />
      <Circle cx="62" cy="20" r="2" fill="#FFFFFF" opacity="0.6" />
      <Path d="M30 18 Q44 14 58 18" stroke={color} strokeWidth="1" fill="none" opacity="0.5" />
      <Path d="M26 28 Q44 32 60 28" stroke={color} strokeWidth="1" fill="none" opacity="0.4" />
    </Svg>
  );
}

function ShrineIcon({ size = 32, color = '#FFFF00' }: { size?: number; color?: string }) {
  return <TempleAltarIcon size={size} color={color} />;
}

function PlantIcon({ size = 32, color = '#39FF14' }: { size?: number; color?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 60 80">
      <Rect x="26" y="50" width="8" height="24" rx="2" fill="#001500" stroke={color} strokeWidth="1.5" />
      <Path d="M30 50 Q16 44 12 30 Q18 26 24 34 Q26 44 30 50Z" fill="#001500" stroke={color} strokeWidth="1.5" />
      <Path d="M30 42 Q44 36 48 22 Q42 18 36 26 Q32 36 30 42Z" fill="#001500" stroke={color} strokeWidth="1.5" />
      <Path d="M30 34 Q20 22 22 10 Q28 8 30 20 Q30 28 30 34Z" fill="#001500" stroke={color} strokeWidth="1.5" />
      <Circle cx="22" cy="10" r="5" fill={color} opacity="0.8" />
      <Circle cx="48" cy="22" r="4" fill="#FF6699" opacity="0.8" />
    </Svg>
  );
}

function WellIcon({ size = 32, color = '#00FFFF' }: { size?: number; color?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 70 70">
      <Rect x="8" y="32" width="54" height="32" rx="2" fill="#001020" stroke={color} strokeWidth="2" />
      <Ellipse cx="35" cy="32" rx="27" ry="8" fill="#001020" stroke={color} strokeWidth="2" />
      <Rect x="32" y="6" width="6" height="28" rx="1" fill="#001020" stroke={color} strokeWidth="1.5" />
      <Rect x="20" y="6" width="30" height="6" rx="2" fill="#001020" stroke={color} strokeWidth="1.5" />
      <Ellipse cx="35" cy="32" rx="18" ry="5" fill={color} opacity="0.2" />
    </Svg>
  );
}

function GateIcon({ size = 32, color = '#FFFF00' }: { size?: number; color?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 70 80">
      <Rect x="4" y="10" width="12" height="66" rx="2" fill="#0a0a00" stroke={color} strokeWidth="2" />
      <Rect x="54" y="10" width="12" height="66" rx="2" fill="#0a0a00" stroke={color} strokeWidth="2" />
      <Rect x="4" y="6" width="62" height="10" rx="2" fill="#0a0a00" stroke={color} strokeWidth="2" />
      <Line x1="16" y1="16" x2="54" y2="16" stroke={color} strokeWidth="1.5" />
      <Line x1="16" y1="26" x2="54" y2="26" stroke={color} strokeWidth="1.5" opacity="0.6" />
      <Line x1="16" y1="36" x2="54" y2="36" stroke={color} strokeWidth="1.5" opacity="0.4" />
      <Circle cx="35" cy="10" r="5" fill={color} opacity="0.8" />
    </Svg>
  );
}

function RoomIcon({ size = 32, color = '#FFD700' }: { size?: number; color?: string }) {
  return <DoorIcon size={size} color={color} />;
}

function PoolIcon({ size = 32, color = '#0080FF' }: { size?: number; color?: string }) {
  return <WaterIcon size={size} color={color} />;
}

function HexSigilIcon({ size = 32, color = '#FFFF00' }: { size?: number; color?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 60 60">
      <Polygon points="30,4 52,16 52,44 30,56 8,44 8,16" fill="#0f0f00" stroke={color} strokeWidth="2" />
      <Polygon points="30,12 44,20 44,36 30,44 16,36 16,20" fill="none" stroke={color} strokeWidth="1" opacity="0.6" />
      <Circle cx="30" cy="30" r="8" fill={color} opacity="0.4" stroke={color} strokeWidth="1.5" />
      <Circle cx="30" cy="30" r="3" fill={color} opacity="0.9" />
    </Svg>
  );
}

function CounterIcon({ size = 32, color = '#FF6600' }: { size?: number; color?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 80 50">
      <Rect x="4" y="20" width="72" height="26" rx="3" fill="#1a0800" stroke={color} strokeWidth="2" />
      <Rect x="4" y="10" width="72" height="14" rx="2" fill="#1a0800" stroke={color} strokeWidth="1.5" />
      <Line x1="20" y1="10" x2="20" y2="46" stroke={color} strokeWidth="0.8" opacity="0.5" />
      <Line x1="40" y1="10" x2="40" y2="46" stroke={color} strokeWidth="0.8" opacity="0.5" />
      <Line x1="60" y1="10" x2="60" y2="46" stroke={color} strokeWidth="0.8" opacity="0.5" />
      <Circle cx="14" cy="30" r="4" fill={color} opacity="0.6" />
      <Circle cx="32" cy="30" r="4" fill={color} opacity="0.4" />
    </Svg>
  );
}

function GroundIcon({ size = 32, color = '#00FFFF' }: { size?: number; color?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 80 40">
      <Polygon points="8,32 20,8 32,32" fill={color} opacity="0.4" stroke={color} strokeWidth="1" />
      <Polygon points="28,32 40,8 52,32" fill={color} opacity="0.6" stroke={color} strokeWidth="1" />
      <Polygon points="48,32 60,8 72,32" fill={color} opacity="0.4" stroke={color} strokeWidth="1" />
      <Line x1="4" y1="34" x2="76" y2="34" stroke={color} strokeWidth="2" />
    </Svg>
  );
}

// ─── Expansion Hotspot Icons ─────────────────────────────────────────────────

type IconProps = { size?: number; color?: string };

function SynthConsoleIcon({ size = 32, color = '#00FFFF' }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 32 32">
      <Rect x="2" y="9" width="28" height="15" rx="2" stroke={color} strokeWidth="1.5" fill="none" opacity="0.9" />
      {[4,7,10,13,16,19,22,25].map((x, i) => (
        <Rect key={i} x={x} y="11" width="2" height="9" rx="0.5" fill={color} opacity="0.6" />
      ))}
      {[5.5,8.5,14.5,17.5,20.5].map((x, i) => (
        <Rect key={i} x={x} y="11" width="1.5" height="4.5" rx="0.3" fill={color} />
      ))}
      <Line x1="2" y1="27" x2="30" y2="27" stroke={color} strokeWidth="0.8" opacity="0.4" />
      <Circle cx="16" cy="6" r="2.5" fill="none" stroke={color} strokeWidth="1" opacity="0.6" />
    </Svg>
  );
}

function TarotStandIcon({ size = 32, color = '#FF00FF' }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 32 32">
      <Rect x="9" y="2" width="14" height="21" rx="2" stroke={color} strokeWidth="1.5" fill="none" />
      <Rect x="11" y="4" width="10" height="17" rx="1" fill={color} opacity="0.08" />
      <Path d="M16 8 L17.5 12 L21 12 L18.2 14.2 L19.2 17.5 L16 15.8 L12.8 17.5 L13.8 14.2 L11 12 L14.5 12 Z" fill={color} opacity="0.85" />
      <Line x1="16" y1="23" x2="16" y2="29" stroke={color} strokeWidth="1.5" />
      <Line x1="10" y1="29" x2="22" y2="29" stroke={color} strokeWidth="1.5" />
    </Svg>
  );
}

function CactusHarpIcon({ size = 32, color = '#39FF14' }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 32 32">
      <Path d="M16 29 L16 4 Q16 2 18.5 2 Q21 2 21 5 L21 16 Q21 18 24 18 L29 18" stroke={color} strokeWidth="1.8" fill="none" strokeLinecap="round" />
      <Line x1="16" y1="7" x2="10" y2="7" stroke={color} strokeWidth="0.9" opacity="0.8" />
      <Line x1="16" y1="11" x2="8" y2="11" stroke={color} strokeWidth="0.9" opacity="0.8" />
      <Line x1="16" y1="15" x2="7" y2="15" stroke={color} strokeWidth="0.9" opacity="0.8" />
      <Line x1="16" y1="19" x2="8" y2="19" stroke={color} strokeWidth="0.9" opacity="0.8" />
      <Line x1="16" y1="23" x2="10" y2="23" stroke={color} strokeWidth="0.9" opacity="0.8" />
      <Circle cx="16" cy="29" r="2" fill={color} opacity="0.5" />
    </Svg>
  );
}

function SlotMachineIcon({ size = 32, color = '#FFD700' }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 32 32">
      <Rect x="3" y="4" width="26" height="24" rx="3" stroke={color} strokeWidth="1.5" fill="none" />
      <Rect x="6" y="8" width="6" height="11" rx="1" stroke={color} strokeWidth="1" fill={color} opacity="0.12" />
      <Rect x="13" y="8" width="6" height="11" rx="1" stroke={color} strokeWidth="1" fill={color} opacity="0.12" />
      <Rect x="20" y="8" width="6" height="11" rx="1" stroke={color} strokeWidth="1" fill={color} opacity="0.12" />
      <Circle cx="9" cy="13.5" r="2" fill={color} opacity="0.8" />
      <Path d="M14 12 L15.5 14.5 L13 14.5 Z" fill={color} opacity="0.8" />
      <Rect x="21" y="11.5" width="4" height="4" rx="0.5" fill={color} opacity="0.6" />
      <Rect x="5" y="21" width="22" height="4" rx="1" fill={color} opacity="0.25" />
      <Circle cx="29" cy="12" r="3" fill="none" stroke={color} strokeWidth="1.2" />
    </Svg>
  );
}

function EmotionMixerIcon({ size = 32, color = '#FF00FF' }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 32 32">
      <Rect x="2" y="4" width="28" height="24" rx="2" stroke={color} strokeWidth="1.2" fill="none" />
      <Line x1="8" y1="8" x2="8" y2="24" stroke={color} strokeWidth="0.8" opacity="0.35" />
      <Line x1="14" y1="8" x2="14" y2="24" stroke={color} strokeWidth="0.8" opacity="0.35" />
      <Line x1="20" y1="8" x2="20" y2="24" stroke={color} strokeWidth="0.8" opacity="0.35" />
      <Line x1="26" y1="8" x2="26" y2="24" stroke={color} strokeWidth="0.8" opacity="0.35" />
      <Rect x="6" y="9" width="4" height="3" rx="1" fill={color} opacity="0.85" />
      <Rect x="12" y="14" width="4" height="3" rx="1" fill={color} opacity="0.85" />
      <Rect x="18" y="11" width="4" height="3" rx="1" fill={color} opacity="0.85" />
      <Rect x="24" y="17" width="4" height="3" rx="1" fill={color} opacity="0.85" />
    </Svg>
  );
}

function PortalOracleIcon({ size = 32, color = '#00FFFF' }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 32 32">
      <Circle cx="16" cy="16" r="13" stroke={color} strokeWidth="1.5" fill="none" opacity="0.6" />
      <Circle cx="16" cy="16" r="8" stroke={color} strokeWidth="1" fill="none" opacity="0.5" />
      <Ellipse cx="16" cy="16" rx="4" ry="6.5" stroke={color} strokeWidth="1.2" fill={color} opacity="0.15" />
      <Circle cx="16" cy="14" r="1.8" fill={color} opacity="0.9" />
      <Path d="M13 19.5 Q16 22 19 19.5" stroke={color} strokeWidth="1" fill="none" opacity="0.7" />
    </Svg>
  );
}

function GlitchMixerIcon({ size = 32, color = '#39FF14' }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 32 32">
      <Rect x="2" y="6" width="28" height="20" rx="2" stroke={color} strokeWidth="1.2" fill="none" />
      <Path d="M4 16 L7 16 L9 10 L11 22 L13 14 L15 18 L17 12 L19 21 L21 16 L28 16" stroke={color} strokeWidth="1.2" fill="none" opacity="0.9" strokeLinecap="round" />
      <Rect x="4" y="7" width="4" height="2" rx="0.5" fill={color} opacity="0.5" />
      <Rect x="11" y="7" width="4" height="2" rx="0.5" fill={color} opacity="0.5" />
      <Rect x="19" y="7" width="4" height="2" rx="0.5" fill={color} opacity="0.5" />
    </Svg>
  );
}

function ArcadeCabinetIcon({ size = 32, color = '#FF00FF' }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 32 32">
      <Path d="M8 2 L24 2 L26 9 L26 30 L6 30 L6 9 Z" stroke={color} strokeWidth="1.5" fill="none" />
      <Rect x="9" y="4" width="14" height="9" rx="1" stroke={color} strokeWidth="1" fill={color} opacity="0.15" />
      <Circle cx="11" cy="22" r="3.5" stroke={color} strokeWidth="1.2" fill="none" />
      <Circle cx="11" cy="22" r="1.5" fill={color} opacity="0.5" />
      <Rect x="18" y="20" width="5" height="5" rx="1" stroke={color} strokeWidth="1" fill="none" />
      <Line x1="18" y1="22.5" x2="23" y2="22.5" stroke={color} strokeWidth="0.8" />
      <Line x1="20.5" y1="20" x2="20.5" y2="25" stroke={color} strokeWidth="0.8" />
    </Svg>
  );
}

function BeatPadIcon({ size = 32, color = '#39FF14' }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 32 32">
      {[0,1,2,3].flatMap(row =>
        [0,1,2,3].map(col => (
          <Rect
            key={`${row}-${col}`}
            x={3 + col * 7} y={3 + row * 7}
            width="5.5" height="5.5" rx="1"
            stroke={color} strokeWidth="0.8"
            fill={(row+col) % 2 === 0 ? color : 'none'}
            opacity={(row+col) % 2 === 0 ? 0.5 : 0.55}
          />
        ))
      )}
    </Svg>
  );
}

function RingAlignIcon({ size = 32, color = '#00FFFF' }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 32 32">
      <Circle cx="16" cy="16" r="13" stroke={color} strokeWidth="1.2" fill="none" opacity="0.35" strokeDasharray="3,3" />
      <Circle cx="16" cy="16" r="8.5" stroke={color} strokeWidth="1.5" fill="none" opacity="0.7" />
      <Circle cx="16" cy="16" r="3.5" fill={color} opacity="0.55" />
      <Line x1="3" y1="16" x2="29" y2="16" stroke={color} strokeWidth="0.6" opacity="0.3" />
      <Line x1="16" y1="3" x2="16" y2="29" stroke={color} strokeWidth="0.6" opacity="0.3" />
      <Circle cx="16" cy="3" r="1.5" fill={color} opacity="0.8" />
    </Svg>
  );
}

function OracleArcadeIcon({ size = 32, color = '#FF00FF' }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 32 32">
      <Rect x="6" y="2" width="20" height="28" rx="3" stroke={color} strokeWidth="1.5" fill="none" />
      <Rect x="8" y="4" width="16" height="10" rx="1" stroke={color} strokeWidth="0.8" fill={color} opacity="0.1" />
      <Circle cx="16" cy="9.5" r="3.5" stroke={color} strokeWidth="1.2" fill="none" />
      <Circle cx="16" cy="9" r="1.2" fill={color} opacity="0.8" />
      <Path d="M13.5 12.5 Q16 14.5 18.5 12.5" stroke={color} strokeWidth="1" fill="none" />
      <Circle cx="12" cy="22" r="2.5" stroke={color} strokeWidth="1" fill="none" />
      <Circle cx="20" cy="22" r="2.5" stroke={color} strokeWidth="1" fill="none" />
    </Svg>
  );
}

function ChimeTreeIcon({ size = 32, color = '#39FF14' }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 32 32">
      <Line x1="16" y1="2" x2="16" y2="7" stroke={color} strokeWidth="1.5" />
      <Line x1="5" y1="7" x2="27" y2="7" stroke={color} strokeWidth="1.5" />
      <Line x1="7" y1="7" x2="7" y2="14" stroke={color} strokeWidth="0.8" opacity="0.8" />
      <Line x1="12" y1="7" x2="12" y2="18" stroke={color} strokeWidth="0.8" opacity="0.8" />
      <Line x1="17" y1="7" x2="17" y2="15" stroke={color} strokeWidth="0.8" opacity="0.8" />
      <Line x1="22" y1="7" x2="22" y2="20" stroke={color} strokeWidth="0.8" opacity="0.8" />
      <Line x1="27" y1="7" x2="27" y2="13" stroke={color} strokeWidth="0.8" opacity="0.8" />
      <Rect x="5.5" y="14" width="3" height="7" rx="1.5" fill={color} opacity="0.55" />
      <Rect x="10.5" y="18" width="3" height="9" rx="1.5" fill={color} opacity="0.65" />
      <Rect x="15.5" y="15" width="3" height="8" rx="1.5" fill={color} opacity="0.6" />
      <Rect x="20.5" y="20" width="3" height="10" rx="1.5" fill={color} opacity="0.7" />
      <Rect x="25.5" y="13" width="3" height="6" rx="1.5" fill={color} opacity="0.5" />
    </Svg>
  );
}

function GrowthPuzzleIcon({ size = 32, color = '#39FF14' }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 32 32">
      {[0,1,2].flatMap(row =>
        [0,1,2].map(col => (
          <Rect key={`${row}-${col}`}
            x={3 + col * 10} y={3 + row * 10}
            width="8" height="8" rx="1.5"
            stroke={color} strokeWidth="0.8" fill="none" opacity="0.55"
          />
        ))
      )}
      <Path d="M7 10 Q7 6 7 5" stroke={color} strokeWidth="1.2" fill="none" opacity="0.9" strokeLinecap="round" />
      <Path d="M17 17 Q17 13 17 12" stroke={color} strokeWidth="1.2" fill="none" opacity="0.9" strokeLinecap="round" />
      <Path d="M27 10 Q27 6 27 5" stroke={color} strokeWidth="1.2" fill="none" opacity="0.9" strokeLinecap="round" />
      <Path d="M7 27 Q7 23 7 22" stroke={color} strokeWidth="1.2" fill="none" opacity="0.9" strokeLinecap="round" />
      <Path d="M27 27 Q27 23 27 22" stroke={color} strokeWidth="1.2" fill="none" opacity="0.9" strokeLinecap="round" />
    </Svg>
  );
}

function JukeboxIcon({ size = 32, color = '#FF6600' }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 32 32">
      <Rect x="6" y="2" width="20" height="28" rx="3" stroke={color} strokeWidth="1.5" fill="none" />
      <Path d="M6 2 Q16 0 26 2" stroke={color} strokeWidth="1" fill="none" opacity="0.4" />
      <Rect x="8" y="4" width="16" height="8" rx="1" stroke={color} strokeWidth="0.8" fill={color} opacity="0.18" />
      <Circle cx="16" cy="8" r="3" stroke={color} strokeWidth="1" fill="none" />
      <Circle cx="16" cy="8" r="1.2" fill={color} opacity="0.7" />
      <Line x1="9" y1="15" x2="23" y2="15" stroke={color} strokeWidth="0.7" opacity="0.45" />
      <Rect x="9" y="17" width="14" height="1.4" rx="0.5" fill={color} opacity="0.3" />
      <Rect x="9" y="20" width="14" height="1.4" rx="0.5" fill={color} opacity="0.25" />
      <Rect x="9" y="23" width="14" height="1.4" rx="0.5" fill={color} opacity="0.2" />
    </Svg>
  );
}

function DreamMazeDoorIcon({ size = 32, color = '#FFFF00' }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 32 32">
      <Rect x="7" y="3" width="18" height="27" rx="2" stroke={color} strokeWidth="1.5" fill="none" />
      <Path d="M7 3 Q16 0 25 3" stroke={color} strokeWidth="1" fill="none" opacity="0.55" />
      <Circle cx="21" cy="17" r="1.5" fill={color} opacity="0.85" />
      <Rect x="9" y="6" width="5" height="5" rx="0.5" stroke={color} strokeWidth="0.7" fill="none" opacity="0.45" />
      <Rect x="18" y="6" width="5" height="5" rx="0.5" stroke={color} strokeWidth="0.7" fill="none" opacity="0.45" />
      <Path d="M11.5 11 L11.5 14 L16 16.5 L16 14" stroke={color} strokeWidth="0.6" fill="none" opacity="0.5" />
      <Path d="M9 24 L12 24 M15 24 L18 24 M21 24 L24 24" stroke={color} strokeWidth="1" opacity="0.5" strokeLinecap="round" />
    </Svg>
  );
}

function FogDrumIcon({ size = 32, color = '#0080FF' }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 32 32">
      <Ellipse cx="16" cy="11" rx="12" ry="5" stroke={color} strokeWidth="1.5" fill={color} opacity="0.12" />
      <Line x1="4" y1="11" x2="4" y2="22" stroke={color} strokeWidth="1.2" />
      <Line x1="28" y1="11" x2="28" y2="22" stroke={color} strokeWidth="1.2" />
      <Ellipse cx="16" cy="22" rx="12" ry="5" stroke={color} strokeWidth="1.5" fill={color} opacity="0.08" />
      <Path d="M4 17 Q16 24 28 17" stroke={color} strokeWidth="0.8" fill="none" opacity="0.4" />
      <Path d="M11 4 Q13 2 16 1 Q19 2 21 4" stroke={color} strokeWidth="0.9" fill="none" opacity="0.6" strokeLinecap="round" />
    </Svg>
  );
}

function MemorySequencerIcon({ size = 32, color = '#0080FF' }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 32 32">
      <Circle cx="9" cy="9" r="6" stroke={color} strokeWidth="1.2" fill={color} opacity="0.3" />
      <Circle cx="23" cy="9" r="6" stroke={color} strokeWidth="1.2" fill="none" />
      <Circle cx="9" cy="23" r="6" stroke={color} strokeWidth="1.2" fill="none" />
      <Circle cx="23" cy="23" r="6" stroke={color} strokeWidth="1.2" fill={color} opacity="0.5" />
      <Path d="M9 9 L23 9" stroke={color} strokeWidth="0.8" fill="none" opacity="0.5" strokeDasharray="2,2" />
      <Path d="M23 9 L23 23" stroke={color} strokeWidth="0.8" fill="none" opacity="0.5" strokeDasharray="2,2" />
    </Svg>
  );
}

function CircuitPatcherIcon({ size = 32, color = '#FFFF00' }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 32 32">
      <Circle cx="5" cy="7" r="2.2" fill={color} opacity="0.8" />
      <Circle cx="5" cy="14" r="2.2" fill={color} opacity="0.6" />
      <Circle cx="5" cy="21" r="2.2" fill={color} opacity="0.6" />
      <Circle cx="5" cy="28" r="2.2" fill={color} opacity="0.8" />
      <Circle cx="27" cy="7" r="2.2" fill={color} opacity="0.6" />
      <Circle cx="27" cy="14" r="2.2" fill={color} opacity="0.8" />
      <Circle cx="27" cy="21" r="2.2" fill={color} opacity="0.8" />
      <Circle cx="27" cy="28" r="2.2" fill={color} opacity="0.6" />
      <Path d="M7 7 Q14 7 14 14 Q14 21 25 21" stroke={color} strokeWidth="0.8" fill="none" opacity="0.7" />
      <Path d="M7 14 L25 28" stroke={color} strokeWidth="0.8" fill="none" opacity="0.45" strokeDasharray="2,2" />
      <Path d="M7 21 Q16 21 16 14 Q16 7 25 7" stroke={color} strokeWidth="0.8" fill="none" opacity="0.6" />
      <Path d="M7 28 L25 14" stroke={color} strokeWidth="0.8" fill="none" opacity="0.45" strokeDasharray="2,2" />
    </Svg>
  );
}

function FeedbackOrganIcon({ size = 32, color = '#FFFF00' }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 32 32">
      <Rect x="4" y="13" width="3" height="17" rx="1.5" fill={color} opacity="0.45" />
      <Rect x="9" y="8" width="3" height="22" rx="1.5" fill={color} opacity="0.55" />
      <Rect x="14" y="10" width="3" height="20" rx="1.5" fill={color} opacity="0.5" />
      <Rect x="19" y="6" width="3" height="24" rx="1.5" fill={color} opacity="0.6" />
      <Rect x="24" y="11" width="3" height="19" rx="1.5" fill={color} opacity="0.5" />
      <Line x1="2" y1="30" x2="30" y2="30" stroke={color} strokeWidth="1.5" />
      <Rect x="2" y="28" width="28" height="2" rx="0.5" fill={color} opacity="0.3" />
      <Path d="M13 4 Q16 1 19 4 Q20 7 16 8 Q12 7 13 4" stroke={color} strokeWidth="1" fill="none" opacity="0.65" />
    </Svg>
  );
}

function DinerJukeboxIcon({ size = 32, color = '#FF6600' }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 32 32">
      <Path d="M7 3 Q16 1 25 3 L27 9 L27 29 L5 29 L5 9 Z" stroke={color} strokeWidth="1.5" fill="none" />
      <Rect x="8" y="5" width="16" height="7" rx="1" stroke={color} strokeWidth="0.8" fill={color} opacity="0.18" />
      <Circle cx="16" cy="22" r="5.5" stroke={color} strokeWidth="1.2" fill="none" />
      <Circle cx="16" cy="22" r="2.5" fill={color} opacity="0.45" />
      <Circle cx="16" cy="22" r="1" fill={color} opacity="0.85" />
      <Line x1="8" y1="15" x2="24" y2="15" stroke={color} strokeWidth="0.6" opacity="0.5" />
    </Svg>
  );
}

function PieOracleIcon({ size = 32, color = '#FF6600' }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 32 32">
      <Circle cx="16" cy="16" r="13" stroke={color} strokeWidth="1.5" fill="none" />
      <Line x1="16" y1="3" x2="16" y2="29" stroke={color} strokeWidth="0.8" opacity="0.5" />
      <Line x1="3" y1="16" x2="29" y2="16" stroke={color} strokeWidth="0.8" opacity="0.5" />
      <Circle cx="10" cy="10" r="1.8" fill={color} opacity="0.75" />
      <Path d="M21 8 L23 12 L19 12 Z" fill={color} opacity="0.65" />
      <Circle cx="21" cy="22" r="1.8" fill={color} opacity="0.85" />
      <Path d="M8 22 L10 19 L12 22 L10 25 Z" fill={color} opacity="0.6" />
    </Svg>
  );
}

const HOTSPOT_ICON_MAP: Record<string, (props: { size?: number; color?: string }) => React.JSX.Element> = {
  sign: SignIcon, trash: TrashIcon, bench: BenchIcon, ground: GroundIcon,
  cactus: CactusIcon, vending: VendingIcon, 'vending-motel': VendingIcon,
  'sigil-desert': SigilIcon, 'sigil-swamp': SigilIcon, 'sigil-temple': HexSigilIcon,
  horizon: HorizonIcon, 'feelings-depot': StoreIcon, portal: PortalIcon,
  fountain: FountainIcon, camera: CameraIcon, tape: TapeIcon,
  antenna: AntennaIcon, 'drum-machine': DrumIcon, 'frequency-booth': RadioIcon,
  'marimba-cabinet': MusicNoteIcon, 'singing-plant': PlantIcon,
  'seed-well': WellIcon, 'garden-gate': GateIcon, 'room-104': RoomIcon,
  'ice-machine': IceIcon, 'memory-pool': PoolIcon, catfish: FishIcon,
  shrine: ShrineIcon, altar: TempleAltarIcon, 'server-banks': ServerIcon,
  terminal: TerminalIcon, coffee: CoffeeIcon, 'corner-booth': ChairIcon,
  'trigger-ending': StarIcon, 'trigger-end': StarIcon, counter: CounterIcon,
  'synth-console': SynthConsoleIcon,
  'tarot-stand': TarotStandIcon,
  'cactus-harp': CactusHarpIcon,
  'slot-machine': SlotMachineIcon,
  'emotion-mixer': EmotionMixerIcon,
  'portal-oracle': PortalOracleIcon,
  'glitch-mixer': GlitchMixerIcon,
  'arcade-cabinet': ArcadeCabinetIcon,
  'beat-pad': BeatPadIcon,
  'portal-alignment': RingAlignIcon,
  'oracle-arcade': OracleArcadeIcon,
  'chime-tree': ChimeTreeIcon,
  'growth-puzzle': GrowthPuzzleIcon,
  jukebox: JukeboxIcon,
  'dream-maze-door': DreamMazeDoorIcon,
  'fog-drum': FogDrumIcon,
  'memory-sequencer': MemorySequencerIcon,
  'circuit-patcher': CircuitPatcherIcon,
  'feedback-organ': FeedbackOrganIcon,
  'diner-jukebox': DinerJukeboxIcon,
  'pie-oracle': PieOracleIcon,
};

export function HotspotIcon({ type, size = 32, color = '#FFFFFF' }: { type: string; size?: number; color?: string }) {
  const IconComp = HOTSPOT_ICON_MAP[type];
  if (IconComp) return <IconComp size={size} color={color} />;
  return <SigilIcon size={size} color={color} />;
}
