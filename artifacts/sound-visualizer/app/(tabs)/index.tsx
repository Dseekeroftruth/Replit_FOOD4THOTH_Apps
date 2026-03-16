import {
  RecordingPresets,
  requestRecordingPermissionsAsync,
  setAudioModeAsync,
  useAudioRecorder,
  useAudioRecorderState,
} from "expo-audio";
import * as Haptics from "expo-haptics";
import { Ionicons } from "@expo/vector-icons";
import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  Dimensions,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Svg, { Circle, Defs, Ellipse, G, Line, Polygon, RadialGradient, Rect, Stop } from "react-native-svg";

import Colors from "@/constants/colors";

const { width: SW, height: SH } = Dimensions.get("window");
const CX = SW / 2;
const VH = SH * 0.52;
const CY = VH / 2;
const IS_WEB = Platform.OS === "web";
const BAR_COUNT = 32;
const FRAME_MS = 38;

type VisMode = "fractal" | "spiral" | "particles";

interface VisFrame {
  amp: number;
  beat: boolean;
  spinA: number;   // primary spin
  spinB: number;   // secondary (faster)
  spinC: number;   // tertiary (slowest, reverse)
  hue0: number;
  hue1: number;
  hue2: number;
  hue3: number;
  bars: number[];
}

// — Color helpers —
function hsl(h: number, s = 100, l = 55, a = 1): string {
  h = ((h % 360) + 360) % 360;
  if (a < 1) {
    const norm = (x: number) => {
      const k = (x + h / 30) % 12;
      const c = (s / 100) * Math.min(l / 100, 1 - l / 100);
      return l / 100 - c * Math.max(-1, Math.min(k - 3, Math.min(9 - k, 1)));
    };
    return `rgba(${Math.round(norm(0)*255)},${Math.round(norm(8)*255)},${Math.round(norm(4)*255)},${a.toFixed(2)})`;
  }
  s /= 100; l /= 100;
  const k = (n: number) => (n + h / 30) % 12;
  const a2 = s * Math.min(l, 1 - l);
  const f = (n: number) => l - a2 * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  const hex = (x: number) => Math.round(255 * x).toString(16).padStart(2, "0");
  return `#${hex(f(0))}${hex(f(8))}${hex(f(4))}`;
}

// — Render a stacked trio of shapes (big+med+small) at one position —
function stackedShapes(
  key: string,
  x: number,
  y: number,
  baseSize: number,
  hue: number,
  amp: number,
  type: "circle" | "rect" | "tri",
  opacity = 0.85
): React.ReactNode[] {
  const shapes: React.ReactNode[] = [];
  // 3 sizes: large faded bg, medium, small bright foreground
  const layers = [
    { scale: 2.2, hueShift: 25, lum: 45, op: opacity * 0.3 },
    { scale: 1.0, hueShift: 0, lum: 55, op: opacity },
    { scale: 0.45, hueShift: -20, lum: 75, op: Math.min(1, opacity * 1.2) },
  ];
  for (let li = 0; li < layers.length; li++) {
    const { scale, hueShift, lum, op } = layers[li];
    const sz = Math.max(1.5, baseSize * scale);
    const col = hsl((hue + hueShift + 360) % 360, 100, lum);
    const lkey = `${key}-l${li}`;
    if (type === "circle") {
      shapes.push(<Circle key={lkey} cx={x} cy={y} r={sz} fill={col} opacity={op} />);
    } else if (type === "rect") {
      shapes.push(<Rect key={lkey} x={x - sz} y={y - sz} width={sz * 2} height={sz * 2} fill={col} opacity={op} />);
    } else {
      shapes.push(
        <Polygon key={lkey}
          points={`${x},${y - sz * 1.2} ${x - sz},${y + sz * 0.7} ${x + sz},${y + sz * 0.7}`}
          fill={col} opacity={op} />
      );
    }
  }
  return shapes;
}

function shapeTypeFromAmp(amp: number, index: number): "circle" | "rect" | "tri" {
  const t = (amp + index * 0.1) % 1;
  if (t > 0.66) return "tri";
  if (t > 0.33) return "rect";
  return "circle";
}

// ── Fractal Spiral Arms ──────────────────────────────────────────────────────
function FractalLayer({ f, spread, sz }: { f: VisFrame; spread: number; sz: number }) {
  const els: React.ReactNode[] = [];
  const arms = IS_WEB ? 10 : 20;
  const step = IS_WEB ? 20 : 12;

  for (let arm = 0; arm < arms; arm++) {
    const dir = arm % 2 === 0 ? 1 : -1;
    const armOff = (arm / arms) * Math.PI * 2 * spread;
    const hueBase = f.hue0 + arm * (360 / arms);
    const spinUse = arm % 3 === 0 ? f.spinA : arm % 3 === 1 ? f.spinB : f.spinC;

    for (let i = step; i <= 360; i += step) {
      const t = i / 360;
      const rad = 12 + t * (70 + f.amp * 155);
      const angle = armOff + dir * ((spinUse + i * 1.6) * Math.PI / 180);
      const x = CX + Math.cos(angle) * rad;
      const y = CY + Math.sin(angle) * rad;
      if (Math.abs(x - CX) > SW * 0.58 || Math.abs(y - CY) > VH * 0.55) continue;

      const hue = (hueBase + i * 1.4 + f.amp * 240) % 360;
      const baseS = sz * (0.3 + f.amp * 1.4) * (0.4 + t * 0.8) * (f.beat && i < 80 ? 1.7 : 1);
      const type = shapeTypeFromAmp(f.amp, arm + i);

      els.push(...stackedShapes(`fa-${arm}-${i}`, x, y, baseS, hue, f.amp, type, 0.75 + f.amp * 0.25));
    }
  }
  return <G>{els}</G>;
}

// ── Double Helix Spirals ─────────────────────────────────────────────────────
function SpiralLayer({ f, spread, sz }: { f: VisFrame; spread: number; sz: number }) {
  const els: React.ReactNode[] = [];
  const spirals = IS_WEB ? 8 : 16;
  const step = IS_WEB ? 18 : 11;

  for (let sp = 0; sp < spirals; sp++) {
    const dirs = [1, -1, 0.6, -0.6];
    const dir = dirs[sp % dirs.length];
    const spinUse = sp % 2 === 0 ? f.spinA : f.spinB;
    const base = (sp / spirals) * Math.PI * 2 * spread + (spinUse * dir * Math.PI / 180);
    const hueBase = f.hue1 + sp * (360 / spirals);

    for (let j = step; j < 360; j += step) {
      const rad = j * (0.45 + f.amp * 0.7) + f.amp * 65;
      const angle = base + (j * Math.PI / 180) * dir;
      const x = CX + Math.cos(angle) * rad;
      const y = CY + Math.sin(angle) * rad;
      if (Math.abs(x - CX) > SW * 0.58 || Math.abs(y - CY) > VH * 0.55) continue;

      const hue = (hueBase + j * 1.5 + f.amp * 200) % 360;
      const baseS = sz * (0.25 + f.amp * 1.2) * (f.beat && j < 60 ? 1.8 : 1);
      const type = shapeTypeFromAmp(f.amp + 0.3, sp + j);

      els.push(...stackedShapes(`sp-${sp}-${j}`, x, y, baseS, hue, f.amp, type, 0.7 + f.amp * 0.3));
    }
  }
  return <G>{els}</G>;
}

// ── Particle Rings ───────────────────────────────────────────────────────────
function ParticleLayer({ f, sz, hueBase }: { f: VisFrame; sz: number; hueBase: number }) {
  const els: React.ReactNode[] = [];
  const rings = IS_WEB ? 6 : 10;

  for (let ring = 0; ring < rings; ring++) {
    const ringRad = 14 + ring * (18 + f.amp * 30);
    const num = IS_WEB ? 7 + ring * 2 : 10 + ring * 5;
    const dir = ring % 2 === 0 ? 1 : -0.75;
    const spd = 1 + ring * 0.22;
    const spinUse = ring % 3 === 0 ? f.spinA : ring % 3 === 1 ? f.spinB : f.spinC;

    // Main ring
    for (let p = 0; p < num; p++) {
      const angle = (p / num) * Math.PI * 2 + (spinUse * dir * spd * Math.PI / 180);
      const px = CX + Math.cos(angle) * ringRad;
      const py = CY + Math.sin(angle) * ringRad;
      const hue = (hueBase + p * (360 / num) + f.hue2 + ring * 55 + f.amp * 190) % 360;
      const baseS = sz * (f.amp * 1.5 + 0.3) * Math.max(0.5, 4 - ring * 0.3) * (f.beat && ring < 3 ? 1.9 : 1);
      const type = shapeTypeFromAmp(f.amp + ring * 0.1, p + ring);

      els.push(...stackedShapes(`pr-${ring}-${p}`, px, py, baseS, hue, f.amp, type, 0.8 + f.amp * 0.2));
    }

    // Halfway-offset ghost ring for density
    for (let p = 0; p < Math.floor(num / 2); p++) {
      const angle = ((p + 0.5) / (num / 2)) * Math.PI * 2 + (spinUse * -dir * spd * 0.7 * Math.PI / 180);
      const px = CX + Math.cos(angle) * (ringRad * 0.78);
      const py = CY + Math.sin(angle) * (ringRad * 0.78);
      const hue = (hueBase + p * (360 / num) + f.hue3 + ring * 80 + 180 + f.amp * 150) % 360;
      const baseS = sz * (f.amp * 0.9 + 0.2) * Math.max(0.4, 2.8 - ring * 0.25);

      els.push(<Circle key={`pg-${ring}-${p}`} cx={px} cy={py} r={Math.max(1.5, baseS * 0.6)} fill={hsl(hue, 100, 65)} opacity={0.45 + f.amp * 0.35} />);
    }
  }
  return <G>{els}</G>;
}

// ── Starburst radial lines ────────────────────────────────────────────────────
function StarBurst({ f, sz }: { f: VisFrame; sz: number }) {
  const els: React.ReactNode[] = [];
  const count = IS_WEB ? 24 : 48;
  const maxLen = 30 + f.amp * 110;

  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2 + (f.spinC * Math.PI / 180);
    const len = maxLen * (0.5 + 0.5 * Math.sin(f.spinA * 0.05 + i * 0.7));
    const x2 = CX + Math.cos(angle) * len;
    const y2 = CY + Math.sin(angle) * len;
    const hue = (f.hue0 + i * (360 / count) + f.amp * 120) % 360;
    const strokeW = sz * (0.3 + f.amp * 1.1) * (f.beat && i % 4 === 0 ? 2.2 : 1);

    els.push(
      <Line key={`sb-${i}`} x1={CX} y1={CY} x2={x2} y2={y2}
        stroke={hsl(hue, 100, 65)} strokeWidth={Math.max(0.8, strokeW)}
        opacity={0.35 + f.amp * 0.5} />
    );
  }
  return <G>{els}</G>;
}

// ── Glow core ─────────────────────────────────────────────────────────────────
function GlowCore({ f }: { f: VisFrame }) {
  const r1 = 8 + f.amp * 35 * (f.beat ? 1.6 : 1);
  const r2 = 22 + f.amp * 70;
  const r3 = 55 + f.amp * 130;
  const r4 = 90 + f.amp * 180;
  return (
    <G>
      <Defs>
        <RadialGradient id="glow1" cx="50%" cy="50%" r="50%">
          <Stop offset="0%" stopColor={hsl(f.hue0, 100, 90)} stopOpacity={1} />
          <Stop offset="30%" stopColor={hsl(f.hue1, 100, 65)} stopOpacity={0.7} />
          <Stop offset="70%" stopColor={hsl(f.hue2, 100, 45)} stopOpacity={0.3} />
          <Stop offset="100%" stopColor={hsl(f.hue3, 100, 30)} stopOpacity={0} />
        </RadialGradient>
      </Defs>
      {/* Outermost ambient glow */}
      <Circle cx={CX} cy={CY} r={r4} fill={hsl(f.hue3, 100, 35)} opacity={0.08 + f.amp * 0.12} />
      {/* Mid halo */}
      <Circle cx={CX} cy={CY} r={r3} fill={`url(#glow1)`} opacity={0.25 + f.amp * 0.35} />
      {/* Pulsing ellipse */}
      <Ellipse cx={CX} cy={CY} rx={r2} ry={r2 * 0.65} fill={hsl(f.hue1, 100, 60)} opacity={0.2 + f.amp * 0.3} />
      <Ellipse cx={CX} cy={CY} rx={r2 * 0.65} ry={r2} fill={hsl(f.hue2, 100, 60)} opacity={0.15 + f.amp * 0.25} />
      {/* Bright core */}
      <Circle cx={CX} cy={CY} r={r1} fill={hsl(f.hue0, 100, 90)} opacity={0.9} />
      <Circle cx={CX} cy={CY} r={r1 * 0.45} fill="#ffffff" opacity={0.7 + f.amp * 0.3} />
    </G>
  );
}

// ── Waveform bars ─────────────────────────────────────────────────────────────
function WaveformBars({ bars, f }: { bars: number[]; f: VisFrame }) {
  const bw = SW / bars.length - 1;
  return (
    <G>
      {bars.map((h, i) => {
        const hue = (i * (360 / bars.length) + f.hue0 * 2) % 360;
        const h2 = Math.max(2, h * (f.beat && i % 4 < 2 ? 1.5 : 1));
        return (
          <G key={i}>
            {/* Shadow bar */}
            <Rect x={i * (bw + 1)} y={60 - h2 * 1.1} width={bw} height={h2 * 1.1}
              fill={hsl(hue, 100, 35)} rx={bw / 2} opacity={0.4} />
            {/* Main bar */}
            <Rect x={i * (bw + 1)} y={60 - h2} width={bw} height={h2}
              fill={hsl(hue, 100, 60)} rx={bw / 2} opacity={0.95} />
            {/* Bright tip */}
            <Rect x={i * (bw + 1)} y={60 - h2} width={bw} height={Math.min(h2, bw * 1.2)}
              fill={hsl((hue + 40) % 360, 100, 80)} rx={bw / 2} opacity={0.7} />
          </G>
        );
      })}
    </G>
  );
}

// ── Main screen ────────────────────────────────────────────────────────────────
export default function VisualizerScreen() {
  const insets = useSafeAreaInsets();
  const topPad = IS_WEB ? Math.max(67, insets.top) : insets.top;
  const bottomPad = IS_WEB ? 34 : insets.bottom;

  const [isListening, setIsListening] = useState(false);
  const [visMode, setVisMode] = useState<VisMode>("fractal");
  const [spinSpeed, setSpinSpeed] = useState(1);
  const [spreadFactor, setSpreadFactor] = useState(3);
  const [shapeSize, setShapeSize] = useState(1);
  const [showControls, setShowControls] = useState(false);
  const [permissionDenied, setPermissionDenied] = useState(false);

  const initBars = Array(BAR_COUNT).fill(20);
  const [frame, setFrame] = useState<VisFrame>({
    amp: 0.28, beat: false,
    spinA: 0, spinB: 0, spinC: 0,
    hue0: 0, hue1: 90, hue2: 200, hue3: 300,
    bars: initBars,
  });

  const spinARef = useRef(0);
  const spinBRef = useRef(0);
  const spinCRef = useRef(0);
  const hue0Ref = useRef(0);
  const hue1Ref = useRef(90);
  const hue2Ref = useRef(200);
  const hue3Ref = useRef(300);
  const ampRef = useRef(0);
  const smoothAmpRef = useRef(0.28);
  const prevAmpRef = useRef(0);
  const spinSpeedRef = useRef(spinSpeed);
  const isListeningRef = useRef(false);
  const isMountedRef = useRef(true);
  const rafRef = useRef<number | null>(null);
  const lastFrameRef = useRef(0);
  const webAudioRef = useRef<{
    ctx: AudioContext; analyser: AnalyserNode; stream: MediaStream; data: Uint8Array;
  } | null>(null);

  useEffect(() => { spinSpeedRef.current = spinSpeed; }, [spinSpeed]);
  useEffect(() => { isListeningRef.current = isListening; }, [isListening]);

  const recorder = useAudioRecorder({ ...RecordingPresets.HIGH_QUALITY, isMeteringEnabled: true });
  const recState = useAudioRecorderState(recorder, 40);
  useEffect(() => {
    if (!isListeningRef.current) return;
    const db = recState.metering ?? -60;
    ampRef.current = Math.max(0, Math.min(1, (db + 60) / 60));
  }, [recState.metering]);

  useEffect(() => {
    isMountedRef.current = true;
    const loop = (ts: number) => {
      if (!isMountedRef.current) return;
      if (ts - lastFrameRef.current < FRAME_MS) { rafRef.current = requestAnimationFrame(loop); return; }
      lastFrameRef.current = ts;

      const listening = isListeningRef.current;
      let rawAmp = 0;

      if (listening) {
        if (IS_WEB && webAudioRef.current) {
          webAudioRef.current.analyser.getByteFrequencyData(webAudioRef.current.data);
          const d = webAudioRef.current.data;
          // Weight bass and mids more
          const bass = d.slice(0, 8).reduce((s, v) => s + v, 0) / 8;
          const mid = d.slice(8, 32).reduce((s, v) => s + v, 0) / 24;
          rawAmp = Math.min(1, (bass * 0.6 + mid * 0.4) / 95);
        } else {
          rawAmp = ampRef.current;
        }
      } else {
        const t = ts / 1000;
        rawAmp = 0.22 + Math.sin(t * 1.0) * 0.14 + Math.sin(t * 2.7) * 0.08 + Math.sin(t * 0.4) * 0.06;
      }

      // Smooth with aggressive attack, gentle decay
      const prev = smoothAmpRef.current;
      const diff = rawAmp - prev;
      const factor = diff > 0 ? 0.55 : 0.08;
      const amp = Math.max(0, Math.min(1, prev + diff * factor));
      smoothAmpRef.current = amp;

      const beat = amp - prevAmpRef.current > 0.14;
      prevAmpRef.current = amp;

      const spd = spinSpeedRef.current;
      // Three independent rotation speeds
      spinARef.current += spd * (0.6 + amp * 3.5);
      spinBRef.current += spd * (1.1 + amp * 5.5);
      spinCRef.current -= spd * (0.35 + amp * 1.8); // counter-rotate

      // Four independent hue channels cycling at different speeds
      hue0Ref.current = (hue0Ref.current + 1.8 + amp * 9) % 360;
      hue1Ref.current = (hue1Ref.current + 2.5 + amp * 13) % 360;
      hue2Ref.current = (hue2Ref.current + 1.1 + amp * 7) % 360;
      hue3Ref.current = (hue3Ref.current + 3.2 + amp * 16) % 360;

      const bars = Array(BAR_COUNT).fill(0).map((_, i) => {
        const env = Math.pow(Math.sin((i / BAR_COUNT) * Math.PI), 0.7);
        const w1 = Math.sin(spinARef.current * 0.05 + i * 0.3) * amp * 22;
        const w2 = Math.sin(spinBRef.current * 0.03 + i * 0.6) * amp * 14;
        const beatBoost = beat && i % 3 < 2 ? 18 : 0;
        return Math.max(2, amp * 65 * env + w1 + w2 + beatBoost);
      });

      setFrame({
        amp, beat,
        spinA: spinARef.current, spinB: spinBRef.current, spinC: spinCRef.current,
        hue0: hue0Ref.current, hue1: hue1Ref.current,
        hue2: hue2Ref.current, hue3: hue3Ref.current,
        bars,
      });
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);
    return () => { isMountedRef.current = false; if (rafRef.current != null) cancelAnimationFrame(rafRef.current); };
  }, []);

  function stopWebAudio() {
    if (webAudioRef.current) {
      try { webAudioRef.current.analyser.disconnect(); webAudioRef.current.stream.getTracks().forEach(t => t.stop()); webAudioRef.current.ctx.close(); } catch {}
      webAudioRef.current = null;
    }
  }

  async function startWebAudio() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true, video: false });
      const ctx = new ((window as any).AudioContext || (window as any).webkitAudioContext)();
      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 512;
      analyser.smoothingTimeConstant = 0.65;
      source.connect(analyser);
      webAudioRef.current = { ctx, analyser, stream, data: new Uint8Array(analyser.frequencyBinCount) };
    } catch (e) { console.error("Web audio:", e); setPermissionDenied(true); }
  }

  const startListening = useCallback(async () => {
    try {
      if (IS_WEB) { await startWebAudio(); if (!webAudioRef.current) return; setIsListening(true); return; }
      const { granted } = await requestRecordingPermissionsAsync();
      if (!granted) { setPermissionDenied(true); return; }
      await setAudioModeAsync({ allowsRecording: true, playsInSilentMode: true });
      await recorder.prepareToRecordAsync();
      recorder.record();
      ampRef.current = 0;
      setIsListening(true);
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    } catch (e) { console.error("Start:", e); }
  }, [recorder]);

  const stopListening = useCallback(async () => {
    try {
      if (IS_WEB) { stopWebAudio(); ampRef.current = 0; setIsListening(false); return; }
      await recorder.stop();
      await setAudioModeAsync({ allowsRecording: false, playsInSilentMode: false });
      ampRef.current = 0; setIsListening(false);
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    } catch (e) { console.error("Stop:", e); setIsListening(false); }
  }, [recorder]);

  const toggleListening = useCallback(() => { isListening ? stopListening() : startListening(); }, [isListening, startListening, stopListening]);
  const cycleMode = useCallback(() => {
    const modes: VisMode[] = ["fractal", "spiral", "particles"];
    setVisMode(m => modes[(modes.indexOf(m) + 1) % modes.length]);
    if (!IS_WEB) Haptics.selectionAsync();
  }, []);

  const modeLabel = visMode === "fractal" ? "Fractal" : visMode === "spiral" ? "Spiral" : "Particles";
  const modeIcon: any = visMode === "fractal" ? "git-branch-outline" : visMode === "spiral" ? "sync-outline" : "ellipse-outline";

  return (
    <View style={[s.container, { paddingTop: topPad }]}>
      <View style={s.header}>
        <View>
          <Text style={s.title}>Sound Visualizer</Text>
          <Text style={s.subtitle}>FOOD4THOTH</Text>
        </View>
        <Pressable onPress={() => { setShowControls(v => !v); if (!IS_WEB) Haptics.selectionAsync(); }}
          style={({ pressed }) => [s.controlsBtn, pressed && { opacity: 0.7 }]}>
          <Ionicons name={showControls ? "close" : "options-outline"} size={20} color={Colors.primary} />
        </Pressable>
      </View>

      {showControls && (
        <View style={s.controlsPanel}>
          {[
            { label: "Spin Speed", value: spinSpeed, set: setSpinSpeed, step: 0.5, min: 0.1, max: 14 },
            { label: "Spread", value: spreadFactor, set: setSpreadFactor, step: 0.5, min: 0.5, max: 9 },
            { label: "Shape Size", value: shapeSize, set: setShapeSize, step: shapeSize < 1 ? 0.05 : shapeSize < 5 ? 0.5 : 2, min: 0.05, max: 40 },
          ].map(({ label, value, set, step, min, max }) => (
            <View key={label} style={s.controlRow}>
              <Text style={s.controlLabel}>{label}</Text>
              <View style={s.stepper}>
                <Pressable onPress={() => { set((v: number) => Math.max(min, parseFloat((v - step).toFixed(1)))); if (!IS_WEB) Haptics.selectionAsync(); }} style={s.stepBtn}>
                  <Ionicons name="remove" size={16} color={Colors.text} />
                </Pressable>
                <Text style={s.stepValue}>{value.toFixed(1)}</Text>
                <Pressable onPress={() => { set((v: number) => Math.min(max, parseFloat((v + step).toFixed(1)))); if (!IS_WEB) Haptics.selectionAsync(); }} style={s.stepBtn}>
                  <Ionicons name="add" size={16} color={Colors.text} />
                </Pressable>
              </View>
            </View>
          ))}
        </View>
      )}

      <View style={[s.vis, { height: VH }]}>
        <Svg width={SW} height={VH} style={StyleSheet.absoluteFill}>
          {/* ── Background starburst on all modes ── */}
          <StarBurst f={frame} sz={shapeSize * 0.6} />

          {/* ── Fractal mode: fractal dominant + ghost spiral + ghost particles ── */}
          {visMode === "fractal" && <>
            <SpiralLayer f={{ ...frame, spinA: frame.spinC, spinB: frame.spinB * 0.5, hue0: frame.hue2, hue1: frame.hue3 }} spread={spreadFactor * 0.7} sz={shapeSize * 0.42} />
            <ParticleLayer f={{ ...frame, spinA: frame.spinB, spinC: -frame.spinA * 0.6 }} sz={shapeSize * 0.38} hueBase={frame.hue3} />
            <FractalLayer f={frame} spread={spreadFactor} sz={shapeSize} />
            <FractalLayer f={{ ...frame, spinA: -frame.spinA * 0.8, spinB: -frame.spinB * 0.6, hue0: frame.hue1, hue1: frame.hue2 }} spread={spreadFactor * 1.4} sz={shapeSize * 0.5} />
          </>}

          {/* ── Spiral mode: spiral dominant + ghost fractal + ghost particles ── */}
          {visMode === "spiral" && <>
            <FractalLayer f={{ ...frame, spinA: frame.spinC * 1.2, hue0: frame.hue2, hue1: frame.hue3 }} spread={spreadFactor * 0.6} sz={shapeSize * 0.4} />
            <ParticleLayer f={{ ...frame, spinA: -frame.spinA * 0.5 }} sz={shapeSize * 0.45} hueBase={frame.hue1} />
            <SpiralLayer f={frame} spread={spreadFactor} sz={shapeSize} />
            <SpiralLayer f={{ ...frame, spinA: -frame.spinA, spinB: frame.spinC, hue0: frame.hue2, hue1: frame.hue0 }} spread={spreadFactor * 0.85} sz={shapeSize * 0.55} />
          </>}

          {/* ── Particle mode: particles dominant + ghost fractal + ghost spiral ── */}
          {visMode === "particles" && <>
            <FractalLayer f={{ ...frame, spinA: frame.spinC, hue0: frame.hue1, hue1: frame.hue3 }} spread={spreadFactor * 0.65} sz={shapeSize * 0.45} />
            <SpiralLayer f={{ ...frame, spinA: -frame.spinB * 0.7, hue0: frame.hue3, hue1: frame.hue0 }} spread={spreadFactor * 0.7} sz={shapeSize * 0.38} />
            <ParticleLayer f={frame} sz={shapeSize} hueBase={frame.hue0} />
            <ParticleLayer f={{ ...frame, spinA: -frame.spinA * 0.75, spinB: frame.spinC, hue2: frame.hue0, hue3: frame.hue1 }} sz={shapeSize * 0.55} hueBase={frame.hue2} />
          </>}

          {/* ── Always: glowing pulsing core ── */}
          <GlowCore f={frame} />
        </Svg>

        {isListening && (
          <View style={s.liveBadge}>
            <View style={s.liveDot} />
            <Text style={s.liveText}>LIVE</Text>
          </View>
        )}
        {permissionDenied && (
          <View style={s.permBanner}>
            <Ionicons name="mic-off-outline" size={15} color={Colors.pink} />
            <Text style={s.permText}>Mic permission required</Text>
          </View>
        )}
      </View>

      <View style={s.waveformWrap}>
        <Svg width={SW} height={60}>
          <WaveformBars bars={frame.bars} f={frame} />
        </Svg>
      </View>

      <View style={[s.controls, { paddingBottom: bottomPad + 72 }]}>
        <Pressable onPress={cycleMode} style={({ pressed }) => [s.modeBtn, pressed && { opacity: 0.7 }]}>
          <Ionicons name={modeIcon} size={18} color={Colors.accent} />
          <Text style={s.modeTxt}>{modeLabel}</Text>
        </Pressable>

        <Pressable onPress={toggleListening}
          style={({ pressed }) => [s.mainBtn, isListening && s.mainBtnActive, pressed && { transform: [{ scale: 0.92 }] }]}>
          <Ionicons name={isListening ? "stop" : "mic"} size={28} color={Colors.text} />
        </Pressable>

        <View style={s.ampBox}>
          <Text style={s.ampVal}>{Math.round(frame.amp * 220)}</Text>
          <Text style={s.ampLbl}>AVG AMP</Text>
        </View>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 20, paddingVertical: 12 },
  title: { fontFamily: "Inter_700Bold", fontSize: 20, color: Colors.text, letterSpacing: 0.5 },
  subtitle: { fontFamily: "Inter_500Medium", fontSize: 11, color: Colors.primary, letterSpacing: 2 },
  controlsBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: Colors.surface, borderWidth: 1, borderColor: Colors.border, alignItems: "center", justifyContent: "center" },
  controlsPanel: { marginHorizontal: 16, marginBottom: 8, backgroundColor: Colors.surfaceElevated, borderRadius: 16, borderWidth: 1, borderColor: Colors.border, padding: 14, gap: 12 },
  controlRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  controlLabel: { fontFamily: "Inter_500Medium", fontSize: 13, color: Colors.textSecondary },
  stepper: { flexDirection: "row", alignItems: "center", backgroundColor: Colors.surface, borderRadius: 10, borderWidth: 1, borderColor: Colors.border, overflow: "hidden" },
  stepBtn: { width: 34, height: 34, alignItems: "center", justifyContent: "center" },
  stepValue: { fontFamily: "Inter_600SemiBold", fontSize: 13, color: Colors.text, minWidth: 36, textAlign: "center" },
  vis: { width: SW, backgroundColor: Colors.background, overflow: "hidden" },
  liveBadge: { position: "absolute", top: 12, right: 16, flexDirection: "row", alignItems: "center", backgroundColor: "rgba(255,64,129,0.2)", paddingHorizontal: 10, paddingVertical: 5, borderRadius: 20, borderWidth: 1, borderColor: Colors.pink, gap: 6 },
  liveDot: { width: 7, height: 7, borderRadius: 3.5, backgroundColor: Colors.pink },
  liveText: { fontFamily: "Inter_700Bold", fontSize: 10, color: Colors.pink, letterSpacing: 2 },
  permBanner: { position: "absolute", bottom: 12, alignSelf: "center", flexDirection: "row", alignItems: "center", backgroundColor: "rgba(255,64,129,0.15)", paddingHorizontal: 12, paddingVertical: 6, borderRadius: 16, borderWidth: 1, borderColor: Colors.pink, gap: 6 },
  permText: { fontFamily: "Inter_500Medium", fontSize: 12, color: Colors.pink },
  waveformWrap: { height: 60, backgroundColor: Colors.surface, borderTopWidth: 1, borderBottomWidth: 1, borderColor: Colors.border },
  controls: { flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 28, paddingTop: 16 },
  modeBtn: { flexDirection: "row", alignItems: "center", backgroundColor: Colors.surface, borderRadius: 16, borderWidth: 1, borderColor: Colors.border, paddingHorizontal: 14, paddingVertical: 10, gap: 6 },
  modeTxt: { fontFamily: "Inter_600SemiBold", fontSize: 13, color: Colors.accent },
  mainBtn: { width: 72, height: 72, borderRadius: 36, backgroundColor: Colors.primary, alignItems: "center", justifyContent: "center", shadowColor: Colors.primary, shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.85, shadowRadius: 24, elevation: 12 },
  mainBtnActive: { backgroundColor: Colors.pink, shadowColor: Colors.pink },
  ampBox: { alignItems: "center", minWidth: 70 },
  ampVal: { fontFamily: "Inter_700Bold", fontSize: 22, color: Colors.text },
  ampLbl: { fontFamily: "Inter_500Medium", fontSize: 9, color: Colors.textMuted, letterSpacing: 1.5 },
});
