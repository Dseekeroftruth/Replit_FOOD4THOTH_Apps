import React, { useMemo } from "react";
import { StyleSheet, useColorScheme, useWindowDimensions } from "react-native";
import Svg, { Circle, G, Line, Path, Rect } from "react-native-svg";

const DEG = Math.PI / 180;

// King Wen Later Heaven arrangement — angle from top clockwise
// lines: [bottom, middle, top] — true = solid, false = broken
const TRIGRAMS: Array<{ lines: [boolean, boolean, boolean]; a: number }> = [
  { lines: [false, true,  false], a: 0   }, // Kan  ☵ North
  { lines: [false, false, true ], a: 45  }, // Gen  ☶ NE
  { lines: [true,  false, false], a: 90  }, // Zhen ☳ East
  { lines: [false, true,  true ], a: 135 }, // Xun  ☴ SE
  { lines: [true,  false, true ], a: 180 }, // Li   ☲ South
  { lines: [false, false, false], a: 225 }, // Kun  ☷ SW
  { lines: [true,  true,  false], a: 270 }, // Dui  ☱ West
  { lines: [true,  true,  true ], a: 315 }, // Qian ☰ NW
];

// Pre-seeded star field [xFrac, yFrac, radius]
const STARS: [number, number, number][] = [
  [0.06, 0.03, 1.4], [0.19, 0.06, 0.8], [0.33, 0.02, 1.1], [0.50, 0.05, 0.8], [0.64, 0.01, 1.4],
  [0.77, 0.07, 0.8], [0.90, 0.04, 1.1], [0.04, 0.13, 0.8], [0.16, 0.11, 1.4], [0.28, 0.15, 0.8],
  [0.44, 0.10, 1.1], [0.60, 0.14, 0.8], [0.73, 0.11, 1.4], [0.86, 0.16, 0.8], [0.96, 0.09, 1.1],
  [0.10, 0.24, 1.1], [0.25, 0.20, 0.8], [0.40, 0.27, 1.4], [0.55, 0.21, 0.8], [0.70, 0.28, 1.1],
  [0.83, 0.23, 0.8], [0.94, 0.19, 1.4], [0.03, 0.36, 0.8], [0.14, 0.40, 1.1], [0.30, 0.35, 0.8],
  [0.47, 0.42, 1.4], [0.62, 0.37, 0.8], [0.78, 0.43, 1.1], [0.91, 0.38, 0.8], [0.07, 0.52, 1.4],
  [0.22, 0.55, 0.8], [0.38, 0.50, 1.1], [0.54, 0.57, 0.8], [0.69, 0.51, 1.4], [0.84, 0.58, 0.8],
  [0.97, 0.53, 1.1], [0.11, 0.66, 0.8], [0.27, 0.63, 1.4], [0.43, 0.69, 0.8], [0.59, 0.64, 1.1],
  [0.74, 0.70, 0.8], [0.89, 0.65, 1.4], [0.05, 0.78, 0.8], [0.21, 0.75, 1.1], [0.37, 0.81, 0.8],
  [0.53, 0.77, 1.4], [0.68, 0.83, 0.8], [0.82, 0.79, 1.1], [0.95, 0.76, 0.8], [0.15, 0.91, 1.4],
  [0.34, 0.88, 0.8], [0.51, 0.94, 1.1], [0.66, 0.90, 0.8], [0.80, 0.93, 1.4], [0.93, 0.87, 0.8],
];

export function BackgroundArt() {
  const { width: W, height: H } = useWindowDimensions();
  const colorScheme = useColorScheme();
  const isDark = colorScheme !== "light";

  const ink = isDark ? "#C9A84C" : "#8B6914";
  const base = isDark ? 0.062 : 0.052;

  const computed = useMemo(() => {
    const cx = W / 2;
    const cy = H * 0.46;

    // Concentric ring radii
    const rings = [48, 78, 116, 162, 208, 260, 318];

    // 24 radial lines at 15° intervals, from r=44 to r=350
    const radials = Array.from({ length: 24 }, (_, i) => {
      const a = i * 15 * DEG;
      const s = Math.sin(a), c = Math.cos(a);
      return { x1: cx + 44 * s, y1: cy - 44 * c, x2: cx + 355 * s, y2: cy - 355 * c };
    });

    // 8 trigram positions at r=192
    const TR = 192;
    const trigrams = TRIGRAMS.map(t => ({
      ...t,
      tx: cx + TR * Math.sin(t.a * DEG),
      ty: cy - TR * Math.cos(t.a * DEG),
    }));

    // Tick marks on ring index 3 (r=162) — 16 ticks at 22.5°
    const innerTicks = Array.from({ length: 16 }, (_, i) => {
      const a = i * 22.5 * DEG;
      const s = Math.sin(a), c = Math.cos(a);
      const r = 162, t = 6;
      return { x1: cx + (r - t) * s, y1: cy - (r - t) * c, x2: cx + (r + t) * s, y2: cy - (r + t) * c };
    });

    // Tick marks on ring index 5 (r=260) — 32 ticks at 11.25°
    const outerTicks = Array.from({ length: 32 }, (_, i) => {
      const a = i * 11.25 * DEG;
      const s = Math.sin(a), c = Math.cos(a);
      const r = 260, t = 7;
      return { x1: cx + (r - t) * s, y1: cy - (r - t) * c, x2: cx + (r + t) * s, y2: cy - (r + t) * c };
    });

    // 8 lotus petals around inner ring (r=65)
    const petalR = 66;
    const petals = Array.from({ length: 8 }, (_, i) => ({
      angle: i * 45,
      px: cx + petalR * Math.sin(i * 45 * DEG),
      py: cy - petalR * Math.cos(i * 45 * DEG),
    }));

    // 8 diamond marks at r=116 (ring index 2) at cardinal + diagonal
    const diamonds = Array.from({ length: 8 }, (_, i) => {
      const a = i * 45 * DEG;
      const r = 116, d = 5;
      const s = Math.sin(a), co = Math.cos(a);
      const px = cx + r * s, py = cy - r * co;
      const nx = Math.cos(a), ny = Math.sin(a); // normal (tangential direction)
      return {
        top:    { x: px - co * d,  y: py - (-s) * d },
        right:  { x: px + nx * d,  y: py + ny * d },
        bottom: { x: px + co * d,  y: py + (-s) * d },
        left:   { x: px - nx * d,  y: py - ny * d },
      };
    });

    // Yin-yang at center, r=24
    const R = 24, rh = 12;
    const yyPath = [
      `M ${cx} ${cy - R}`,
      `A ${rh} ${rh} 0 0 1 ${cx} ${cy}`,
      `A ${rh} ${rh} 0 0 0 ${cx} ${cy + R}`,
      `A ${R} ${R} 0 0 0 ${cx} ${cy - R}`,
    ].join(" ");

    // Mountain silhouettes
    const m1 = `M 0 ${H*0.81} C ${W*0.09} ${H*0.71} ${W*0.17} ${H*0.61} ${W*0.30} ${H*0.65} C ${W*0.39} ${H*0.69} ${W*0.43} ${H*0.52} ${W*0.52} ${H*0.56} C ${W*0.62} ${H*0.61} ${W*0.66} ${H*0.47} ${W*0.74} ${H*0.52} C ${W*0.83} ${H*0.57} ${W*0.91} ${H*0.69} ${W} ${H*0.77} L ${W} ${H} L 0 ${H} Z`;
    const m2 = `M 0 ${H*0.89} C ${W*0.12} ${H*0.79} ${W*0.22} ${H*0.70} ${W*0.35} ${H*0.74} C ${W*0.44} ${H*0.78} ${W*0.50} ${H*0.66} ${W*0.60} ${H*0.70} C ${W*0.69} ${H*0.73} ${W*0.78} ${H*0.81} ${W} ${H*0.86} L ${W} ${H} L 0 ${H} Z`;
    const m3 = `M 0 ${H*0.94} C ${W*0.15} ${H*0.87} ${W*0.28} ${H*0.79} ${W*0.42} ${H*0.83} C ${W*0.52} ${H*0.87} ${W*0.59} ${H*0.75} ${W*0.69} ${H*0.79} C ${W*0.78} ${H*0.83} ${W*0.87} ${H*0.89} ${W} ${H*0.92} L ${W} ${H} L 0 ${H} Z`;

    // Water waves at bottom
    const waves = Array.from({ length: 5 }, (_, i) => {
      const y = H * 0.92 + i * 11;
      return `M 0 ${y} C ${W*0.15} ${y-7} ${W*0.30} ${y+5} ${W*0.50} ${y} C ${W*0.65} ${y-5} ${W*0.82} ${y+7} ${W} ${y}`;
    });

    // Cloud paths (four corners) — traditional puff cloud outlines
    const cScale = 0.85;
    function cloudAt(x0: number, y0: number, flipX = false, flipY = false) {
      const sx = flipX ? -1 : 1;
      const sy = flipY ? -1 : 1;
      const p = (dx: number, dy: number) => `${x0 + sx * dx * cScale} ${y0 + sy * dy * cScale}`;
      return [
        `M ${p(12, 38)}`,
        `C ${p(5, 38)} ${p(0, 31)} ${p(4, 25)} C ${p(2, 18)} ${p(12, 16)} ${p(18, 22)}`,
        `C ${p(20, 12)} ${p(34, 11)} ${p(38, 20)} C ${p(42, 12)} ${p(56, 13)} ${p(58, 23)}`,
        `C ${p(64, 17)} ${p(76, 21)} ${p(74, 30)} C ${p(80, 30)} ${p(82, 42)} ${p(74, 46)}`,
        `C ${p(68, 40)} ${p(56, 42)} ${p(52, 50)} C ${p(44, 40)} ${p(32, 42)} ${p(28, 50)}`,
        `C ${p(20, 42)} ${p(8, 44)} ${p(6, 52)} C ${p(0, 48)} ${p(-2, 38)} ${p(12, 38)} Z`,
      ].join(" ");
    }
    const cloudTL = cloudAt(4,   4,   false, false);
    const cloudTR = cloudAt(W-4, 4,   true,  false);
    const cloudBL = cloudAt(4,   H-4, false, true);
    const cloudBR = cloudAt(W-4, H-4, true,  true);

    // Extra mid-edge cloud accents
    const cloudMidTop = cloudAt(W/2 - 40, 0, false, false);
    const cloudMidBot = cloudAt(W/2 - 40, H, false, true);

    return {
      cx, cy, rings, radials, trigrams, innerTicks, outerTicks,
      petals, diamonds, yyPath, R, rh,
      m1, m2, m3, waves,
      clouds: [cloudTL, cloudTR, cloudBL, cloudBR, cloudMidTop, cloudMidBot],
    };
  }, [W, H]);

  const {
    cx, cy, rings, radials, trigrams, innerTicks, outerTicks,
    petals, diamonds, yyPath, R, rh,
    m1, m2, m3, waves, clouds,
  } = computed;

  return (
    <Svg style={StyleSheet.absoluteFillObject} width={W} height={H}>

      {/* ── STAR FIELD ───────────────────────────────────── */}
      {STARS.map(([fx, fy, r], i) => (
        <Circle key={`st${i}`} cx={fx * W} cy={fy * H} r={r} fill={ink} opacity={base * 1.1} />
      ))}

      {/* ── FINE RADIAL GRID ─────────────────────────────── */}
      {radials.map((l, i) => (
        <Line key={`rl${i}`} x1={l.x1} y1={l.y1} x2={l.x2} y2={l.y2}
          stroke={ink} strokeWidth={0.32} opacity={base * 0.42} />
      ))}

      {/* ── CONCENTRIC RINGS ─────────────────────────────── */}
      {rings.map((r, i) => {
        const emphasis = i === 3 || i === 5;
        return (
          <Circle key={`cr${i}`} cx={cx} cy={cy} r={r}
            fill="none" stroke={ink}
            strokeWidth={emphasis ? 0.85 : 0.45}
            opacity={base * (emphasis ? 1.15 : 0.80)} />
        );
      })}

      {/* ── INNER TICK MARKS (ring 3) ────────────────────── */}
      {innerTicks.map((t, i) => (
        <Line key={`it${i}`} x1={t.x1} y1={t.y1} x2={t.x2} y2={t.y2}
          stroke={ink} strokeWidth={0.7} opacity={base * 0.95} />
      ))}

      {/* ── OUTER TICK MARKS (ring 5) ────────────────────── */}
      {outerTicks.map((t, i) => (
        <Line key={`ot${i}`} x1={t.x1} y1={t.y1} x2={t.x2} y2={t.y2}
          stroke={ink} strokeWidth={0.55} opacity={base * 0.75} />
      ))}

      {/* ── LOTUS PETALS (inner ring) ────────────────────── */}
      {petals.map((p, i) => (
        <G key={`lp${i}`} transform={`translate(${p.px},${p.py}) rotate(${p.angle})`}>
          <Path d="M 0 -19 C 9 -11 9 11 0 19 C -9 11 -9 -11 0 -19 Z"
            fill="none" stroke={ink} strokeWidth={0.6} opacity={base * 1.0} />
        </G>
      ))}

      {/* ── DIAMOND MARKS at r=116 ───────────────────────── */}
      {diamonds.map((d, i) => (
        <Path key={`dm${i}`}
          d={`M ${d.top.x} ${d.top.y} L ${d.right.x} ${d.right.y} L ${d.bottom.x} ${d.bottom.y} L ${d.left.x} ${d.left.y} Z`}
          fill="none" stroke={ink} strokeWidth={0.7} opacity={base * 1.1} />
      ))}

      {/* ── TRIGRAM RING BORDERS ─────────────────────────── */}
      <Circle cx={cx} cy={cy} r={179} fill="none" stroke={ink} strokeWidth={0.48} opacity={base * 0.70} />
      <Circle cx={cx} cy={cy} r={207} fill="none" stroke={ink} strokeWidth={0.48} opacity={base * 0.70} />

      {/* ── EIGHT TRIGRAMS ───────────────────────────────── */}
      {trigrams.map((t, ti) => (
        <G key={`tg${ti}`} transform={`translate(${t.tx},${t.ty}) rotate(${t.a})`}>
          {(t.lines as boolean[]).map((solid, li) => {
            const ly = (1 - li) * 7.5;
            const lw = 21, gap = 2.8, sw = 1.7, op = base * 2.1;
            return solid ? (
              <Line key={li} x1={-lw / 2} y1={ly} x2={lw / 2} y2={ly}
                stroke={ink} strokeWidth={sw} opacity={op} />
            ) : (
              <G key={li}>
                <Line x1={-lw / 2} y1={ly} x2={-gap} y2={ly} stroke={ink} strokeWidth={sw} opacity={op} />
                <Line x1={gap} y1={ly} x2={lw / 2} y2={ly} stroke={ink} strokeWidth={sw} opacity={op} />
              </G>
            );
          })}
        </G>
      ))}

      {/* ── YIN-YANG CENTER ──────────────────────────────── */}
      <Circle cx={cx} cy={cy} r={R} fill="none" stroke={ink} strokeWidth={0.9} opacity={base * 1.35} />
      <Path d={yyPath} fill="none" stroke={ink} strokeWidth={0.9} opacity={base * 1.35} />
      <Circle cx={cx} cy={cy - rh} r={4.2} fill={ink} opacity={base * 1.6} />
      <Circle cx={cx} cy={cy + rh} r={4.2} fill="none" stroke={ink} strokeWidth={0.9} opacity={base * 1.6} />

      {/* ── MOUNTAIN SILHOUETTES ─────────────────────────── */}
      <Path d={m1} fill={ink} opacity={base * 1.0} />
      <Path d={m2} fill={ink} opacity={base * 0.60} />
      <Path d={m3} fill={ink} opacity={base * 0.33} />

      {/* ── WATER WAVES ──────────────────────────────────── */}
      {waves.map((d, i) => (
        <Path key={`wv${i}`} d={d} fill="none" stroke={ink}
          strokeWidth={0.5} opacity={base * (0.7 - i * 0.1)} />
      ))}

      {/* ── CLOUD SCROLLS ────────────────────────────────── */}
      {clouds.map((d, i) => (
        <Path key={`cl${i}`} d={d} fill="none" stroke={ink} strokeWidth={0.65} opacity={base * 0.90} />
      ))}

      {/* ── DOUBLE BORDER FRAME ──────────────────────────── */}
      <Rect x={7} y={7} width={W - 14} height={H - 14}
        fill="none" stroke={ink} strokeWidth={0.8} opacity={base * 1.05} />
      <Rect x={13} y={13} width={W - 26} height={H - 26}
        fill="none" stroke={ink} strokeWidth={0.38} opacity={base * 0.72} />

      {/* ── CORNER ORNAMENTS ─────────────────────────────── */}
      {[
        [7, 7, 0],
        [W - 7, 7, 90],
        [W - 7, H - 7, 180],
        [7, H - 7, 270],
      ].map(([x, y, rot], i) => (
        <G key={`co${i}`} transform={`translate(${x},${y}) rotate(${rot})`}>
          <Line x1={0} y1={0} x2={20} y2={0} stroke={ink} strokeWidth={1.3} opacity={base * 1.35} />
          <Line x1={0} y1={0} x2={0} y2={20} stroke={ink} strokeWidth={1.3} opacity={base * 1.35} />
          <Circle cx={0} cy={0} r={3} fill={ink} opacity={base * 1.55} />
        </G>
      ))}

      {/* ── CENTRE CROSS HAIR ────────────────────────────── */}
      <Line x1={cx - 32} y1={cy} x2={cx - 28} y2={cy} stroke={ink} strokeWidth={0.7} opacity={base * 1.1} />
      <Line x1={cx + 28} y1={cy} x2={cx + 32} y2={cy} stroke={ink} strokeWidth={0.7} opacity={base * 1.1} />
      <Line x1={cx} y1={cy - 32} x2={cx} y2={cy - 28} stroke={ink} strokeWidth={0.7} opacity={base * 1.1} />
      <Line x1={cx} y1={cy + 28} x2={cx} y2={cy + 32} stroke={ink} strokeWidth={0.7} opacity={base * 1.1} />

    </Svg>
  );
}
