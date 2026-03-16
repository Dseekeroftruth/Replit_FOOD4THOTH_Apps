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
import Svg, { Circle, Defs, Ellipse, G, Polygon, RadialGradient, Rect, Stop } from "react-native-svg";

import Colors from "@/constants/colors";

const { width: SW, height: SH } = Dimensions.get("window");
const CX = SW / 2;
const VH = SH * 0.52;
const CY = VH / 2;
const IS_WEB = Platform.OS === "web";

const BAR_COUNT = 28;
const FRAME_MS = 40;

type VisMode = "fractal" | "spiral" | "particles";

interface VisFrame {
  amp: number;         // 0–1 normalized
  spinAngle: number;
  colorOffset: number;
  bars: number[];
  beat: boolean;
}

function hsl(h: number, s = 100, l = 55): string {
  h = ((h % 360) + 360) % 360;
  s /= 100; l /= 100;
  const k = (n: number) => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = (n: number) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  const hex = (x: number) => Math.round(255 * x).toString(16).padStart(2, "0");
  return `#${hex(f(0))}${hex(f(8))}${hex(f(4))}`;
}

// ── Layer 1: Expanding fractal spirals (counter-rotating pairs) ──────────────
function FractalLayer({ f, spread, sz, speed }: { f: VisFrame; spread: number; sz: number; speed: number }) {
  const els: React.ReactNode[] = [];
  const numArms = IS_WEB ? 10 : 18;
  const step = IS_WEB ? 22 : 14;

  for (let arm = 0; arm < numArms; arm++) {
    const dir = arm % 2 === 0 ? 1 : -1;
    const armOffset = (arm / numArms) * Math.PI * 2 * spread;

    for (let i = 0; i < 360; i += step) {
      const t = i / 360;
      const rad = 20 + t * (90 + f.amp * 130);
      const angle = armOffset + dir * ((f.spinAngle + i * 1.4) * Math.PI / 180);
      const x = CX + Math.cos(angle) * rad;
      const y = CY + Math.sin(angle) * rad;

      const hue = (f.colorOffset + i * 1.1 + arm * 22 + f.amp * 180) % 360;
      const color = hsl(hue, 100, 50 + f.amp * 25);
      const s = Math.max(2, sz * (0.25 + f.amp * 1.1) * (0.5 + t));
      const opacity = 0.6 + f.amp * 0.4;

      if (f.amp > 0.75) {
        els.push(<Polygon key={`fa-${arm}-${i}`} points={`${x},${y - s} ${x - s},${y + s} ${x + s},${y + s}`} fill={color} opacity={opacity} />);
      } else if (f.amp > 0.4) {
        els.push(<Rect key={`fa-${arm}-${i}`} x={x - s / 2} y={y - s / 2} width={s} height={s} fill={color} opacity={opacity} />);
      } else {
        els.push(<Circle key={`fa-${arm}-${i}`} cx={x} cy={y} r={Math.max(2, s * 0.7)} fill={color} opacity={opacity} />);
      }
    }
  }
  return <G>{els}</G>;
}

// ── Layer 2: Double-helix spirals ────────────────────────────────────────────
function SpiralLayer({ f, spread, sz }: { f: VisFrame; spread: number; sz: number }) {
  const els: React.ReactNode[] = [];
  const numSpirals = IS_WEB ? 8 : 14;
  const step = IS_WEB ? 20 : 13;

  for (let sp = 0; sp < numSpirals; sp++) {
    const dir = sp % 3 === 0 ? 1 : sp % 3 === 1 ? -1 : 0.5;
    const base = (sp / numSpirals) * Math.PI * 2 * spread + (f.spinAngle * dir * Math.PI / 180);

    for (let j = 0; j < 360; j += step) {
      const rad = j * (0.5 + f.amp * 0.55) + f.amp * 55;
      const angle = base + (j * Math.PI / 180) * dir;
      const x = CX + Math.cos(angle) * rad;
      const y = CY + Math.sin(angle) * rad;

      if (Math.abs(x - CX) > SW * 0.55 || Math.abs(y - CY) > VH * 0.52) continue;

      const hue = (f.colorOffset * 1.5 + j * 1.3 + sp * 30 + f.amp * 200) % 360;
      const color = hsl(hue, 100, 55 + f.amp * 15);
      const s = Math.max(2, sz * (0.2 + f.amp * 0.9));
      const opacity = 0.55 + f.amp * 0.45;

      if (f.amp > 0.8) {
        els.push(<Polygon key={`sp-${sp}-${j}`} points={`${x},${y - s} ${x - s},${y + s} ${x + s},${y + s}`} fill={color} opacity={opacity} />);
      } else if (f.amp > 0.45) {
        els.push(<Rect key={`sp-${sp}-${j}`} x={x - s / 2} y={y - s / 2} width={s} height={s} fill={color} opacity={opacity} />);
      } else {
        els.push(<Circle key={`sp-${sp}-${j}`} cx={x} cy={y} r={Math.max(1.5, s * 0.75)} fill={color} opacity={opacity} />);
      }
    }
  }
  return <G>{els}</G>;
}

// ── Layer 3: Concentric particle rings ───────────────────────────────────────
function ParticleLayer({ f, sz }: { f: VisFrame; sz: number }) {
  const els: React.ReactNode[] = [];
  const numRings = IS_WEB ? 6 : 9;

  for (let ring = 0; ring < numRings; ring++) {
    const ringRad = 18 + ring * (22 + f.amp * 28);
    const numP = IS_WEB ? 8 + ring * 2 : 10 + ring * 4;
    const dir = ring % 2 === 0 ? 1 : -0.7;
    const speed = 1 + ring * 0.15;

    for (let p = 0; p < numP; p++) {
      const angle = (p / numP) * Math.PI * 2 + (f.spinAngle * dir * speed * Math.PI / 180);
      const px = CX + Math.cos(angle) * ringRad;
      const py = CY + Math.sin(angle) * ringRad;
      const hue = (p * (360 / numP) + f.colorOffset * 1.8 + ring * 45 + f.amp * 150) % 360;
      const color = hsl(hue, 100, 55 + f.amp * 20);
      const s = Math.max(2.5, sz * (f.amp * 1.3 + 0.25) * (4.5 - ring * 0.35));
      const opacity = 0.7 + f.amp * 0.3;

      if (f.amp > 0.7 || ring === 0) {
        els.push(<Polygon key={`pr-${ring}-${p}`} points={`${px},${py - s} ${px - s},${py + s} ${px + s},${py + s}`} fill={color} opacity={opacity} />);
      } else {
        els.push(<Circle key={`pr-${ring}-${p}`} cx={px} cy={py} r={s} fill={color} opacity={opacity} />);
      }
    }
  }
  return <G>{els}</G>;
}

// ── Pulsing glow core (always rendered) ──────────────────────────────────────
function GlowCore({ f }: { f: VisFrame }) {
  const r1 = 10 + f.amp * 45;
  const r2 = 28 + f.amp * 80;
  const r3 = 55 + f.amp * 110;
  const hue1 = f.colorOffset % 360;
  const hue2 = (f.colorOffset + 90) % 360;
  const hue3 = (f.colorOffset + 200) % 360;

  return (
    <G>
      <Defs>
        <RadialGradient id="glow" cx="50%" cy="50%" r="50%">
          <Stop offset="0%" stopColor={hsl(hue1, 100, 75)} stopOpacity={0.9} />
          <Stop offset="40%" stopColor={hsl(hue2, 100, 55)} stopOpacity={0.5} />
          <Stop offset="100%" stopColor={hsl(hue3, 100, 40)} stopOpacity={0} />
        </RadialGradient>
      </Defs>
      <Circle cx={CX} cy={CY} r={r3} fill={`url(#glow)`} opacity={0.35 + f.amp * 0.35} />
      <Ellipse cx={CX} cy={CY} rx={r2} ry={r2 * 0.7} fill={hsl(hue2, 100, 65)} opacity={0.2 + f.amp * 0.3} />
      <Circle cx={CX} cy={CY} r={r1} fill={hsl(hue1, 100, 80)} opacity={0.7 + f.amp * 0.3} />
    </G>
  );
}

// ── Waveform bars ─────────────────────────────────────────────────────────────
function WaveformBars({ bars, colorOffset }: { bars: number[]; colorOffset: number }) {
  const bw = SW / bars.length - 1;
  return (
    <G>
      {bars.map((h, i) => {
        const hue = (i * (360 / bars.length) + colorOffset * 2) % 360;
        return (
          <Rect key={i} x={i * (bw + 1)} y={60 - Math.max(2, h)} width={bw} height={Math.max(2, h)}
            fill={hsl(hue)} rx={bw / 2} opacity={0.92} />
        );
      })}
    </G>
  );
}

// ── Main screen ───────────────────────────────────────────────────────────────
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
  const [frame, setFrame] = useState<VisFrame>({
    amp: 0.3, spinAngle: 0, colorOffset: 0,
    bars: Array(BAR_COUNT).fill(20), beat: false,
  });

  const spinAngleRef = useRef(0);
  const colorOffsetRef = useRef(0);
  const spinSpeedRef = useRef(spinSpeed);
  const ampRef = useRef(0);
  const smoothAmpRef = useRef(0.3);
  const rafRef = useRef<number | null>(null);
  const lastFrameRef = useRef(0);
  const beatRef = useRef(false);
  const prevAmpRef = useRef(0);
  const isMountedRef = useRef(true);
  const isListeningRef = useRef(false);
  const webAudioRef = useRef<{
    ctx: AudioContext; analyser: AnalyserNode; stream: MediaStream; data: Uint8Array;
  } | null>(null);

  useEffect(() => { spinSpeedRef.current = spinSpeed; }, [spinSpeed]);
  useEffect(() => { isListeningRef.current = isListening; }, [isListening]);

  // Native audio recorder
  const recorder = useAudioRecorder(
    { ...RecordingPresets.HIGH_QUALITY, isMeteringEnabled: true },
  );
  // Poll metering at 50ms on native
  const recorderState = useAudioRecorderState(recorder, 50);
  useEffect(() => {
    if (!isListeningRef.current) return;
    const db = recorderState.metering ?? -60;
    const norm = Math.max(0, Math.min(1, (db + 60) / 60));
    ampRef.current = norm;
  }, [recorderState.metering]);

  // Persistent RAF loop — never stops
  useEffect(() => {
    isMountedRef.current = true;

    const loop = (ts: number) => {
      if (!isMountedRef.current) return;
      if (ts - lastFrameRef.current < FRAME_MS) {
        rafRef.current = requestAnimationFrame(loop);
        return;
      }
      lastFrameRef.current = ts;

      const listening = isListeningRef.current;
      let rawAmp = 0;

      if (listening) {
        if (IS_WEB && webAudioRef.current) {
          webAudioRef.current.analyser.getByteFrequencyData(webAudioRef.current.data);
          const d = webAudioRef.current.data;
          const avg = d.reduce((s: number, v: number) => s + v, 0) / d.length;
          rawAmp = Math.min(1, avg / 100);
        } else {
          rawAmp = ampRef.current;
        }
      } else {
        // Idle: gentle breathing animation
        const t = ts / 1000;
        rawAmp = 0.22 + Math.sin(t * 1.1) * 0.13 + Math.sin(t * 2.3) * 0.07;
      }

      // Smooth amplitude (attack fast, release slow)
      const prev = smoothAmpRef.current;
      const attack = rawAmp > prev ? 0.45 : 0.12;
      const amp = prev + (rawAmp - prev) * attack;
      smoothAmpRef.current = amp;

      // Beat detection
      const beat = amp - prevAmpRef.current > 0.18;
      prevAmpRef.current = amp;
      beatRef.current = beat;

      const speedMult = spinSpeedRef.current * (0.5 + amp * 2.5);
      spinAngleRef.current += speedMult;
      colorOffsetRef.current += 1.2 + amp * 5;

      const sa = spinAngleRef.current;
      const co = colorOffsetRef.current;

      const bars = Array(BAR_COUNT).fill(0).map((_, i) => {
        const env = Math.sin((i / BAR_COUNT) * Math.PI);
        const wobble = Math.sin(sa * 0.07 + i * 0.38) * amp * 20;
        return Math.max(2, amp * 58 * env + wobble + (beat && i % 3 === 0 ? 12 : 0));
      });

      setFrame({ amp, spinAngle: sa, colorOffset: co, bars, beat });
      rafRef.current = requestAnimationFrame(loop);
    };

    rafRef.current = requestAnimationFrame(loop);
    return () => {
      isMountedRef.current = false;
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  function stopWebAudio() {
    if (webAudioRef.current) {
      try {
        webAudioRef.current.analyser.disconnect();
        webAudioRef.current.stream.getTracks().forEach((t) => t.stop());
        webAudioRef.current.ctx.close();
      } catch {}
      webAudioRef.current = null;
    }
  }

  async function startWebAudio() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const ctx = new ((window as any).AudioContext || (window as any).webkitAudioContext)();
      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      analyser.smoothingTimeConstant = 0.7;
      source.connect(analyser);
      const data = new Uint8Array(analyser.frequencyBinCount);
      webAudioRef.current = { ctx, analyser, stream, data };
    } catch (e) {
      console.error("Web audio:", e);
      setPermissionDenied(true);
    }
  }

  const startListening = useCallback(async () => {
    try {
      if (IS_WEB) {
        await startWebAudio();
        if (!webAudioRef.current) return;
        setIsListening(true);
        return;
      }
      const { granted } = await requestRecordingPermissionsAsync();
      if (!granted) { setPermissionDenied(true); return; }
      await setAudioModeAsync({ allowsRecording: true, playsInSilentMode: true });
      await recorder.prepareToRecordAsync();
      recorder.record();
      ampRef.current = 0;
      setIsListening(true);
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    } catch (e) {
      console.error("Start error:", e);
    }
  }, [recorder]);

  const stopListening = useCallback(async () => {
    try {
      if (IS_WEB) {
        stopWebAudio();
        ampRef.current = 0;
        setIsListening(false);
        return;
      }
      await recorder.stop();
      await setAudioModeAsync({ allowsRecording: false, playsInSilentMode: false });
      ampRef.current = 0;
      setIsListening(false);
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    } catch (e) {
      console.error("Stop error:", e);
      setIsListening(false);
    }
  }, [recorder]);

  const toggleListening = useCallback(() => {
    isListening ? stopListening() : startListening();
  }, [isListening, startListening, stopListening]);

  const cycleMode = useCallback(() => {
    const modes: VisMode[] = ["fractal", "spiral", "particles"];
    setVisMode((m) => modes[(modes.indexOf(m) + 1) % modes.length]);
    if (!IS_WEB) Haptics.selectionAsync();
  }, []);

  const modeLabel = visMode === "fractal" ? "Fractal" : visMode === "spiral" ? "Spiral" : "Particles";
  const modeIcon: any = visMode === "fractal" ? "git-branch-outline" : visMode === "spiral" ? "sync-outline" : "ellipse-outline";

  return (
    <View style={[s.container, { paddingTop: topPad }]}>
      {/* Header */}
      <View style={s.header}>
        <View>
          <Text style={s.title}>Sound Visualizer</Text>
          <Text style={s.subtitle}>FOOD4THOTH</Text>
        </View>
        <Pressable onPress={() => { setShowControls((v) => !v); if (!IS_WEB) Haptics.selectionAsync(); }}
          style={({ pressed }) => [s.controlsBtn, pressed && { opacity: 0.7 }]}>
          <Ionicons name={showControls ? "close" : "options-outline"} size={20} color={Colors.primary} />
        </Pressable>
      </View>

      {/* Controls panel */}
      {showControls && (
        <View style={s.controlsPanel}>
          {[
            { label: "Spin Speed", value: spinSpeed, set: setSpinSpeed, step: 0.5, min: 0.1, max: 12 },
            { label: "Spread", value: spreadFactor, set: setSpreadFactor, step: 0.5, min: 0.5, max: 8 },
            { label: "Shape Size", value: shapeSize, set: setShapeSize, step: 0.2, min: 0.2, max: 4 },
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

      {/* Visualizer canvas */}
      <View style={[s.vis, { height: VH }]}>
        <Svg width={SW} height={VH} style={StyleSheet.absoluteFill}>
          {/* All 3 layers always rendered — mode controls which is in front / dominant */}
          {visMode === "particles" && <FractalLayer f={frame} spread={spreadFactor} sz={shapeSize * 0.55} speed={spinSpeed} />}
          {visMode === "fractal" && <SpiralLayer f={frame} spread={spreadFactor} sz={shapeSize * 0.6} />}
          {visMode === "spiral" && <ParticleLayer f={frame} sz={shapeSize * 0.65} />}

          {/* Dominant mode */}
          {visMode === "fractal" && <FractalLayer f={frame} spread={spreadFactor} sz={shapeSize} speed={spinSpeed} />}
          {visMode === "spiral" && <SpiralLayer f={frame} spread={spreadFactor} sz={shapeSize} />}
          {visMode === "particles" && <ParticleLayer f={frame} sz={shapeSize} />}

          {/* Always: glow core + bonus counter-rotate */}
          <GlowCore f={frame} />
          {visMode !== "particles" && <ParticleLayer f={{ ...frame, spinAngle: -frame.spinAngle * 0.6, colorOffset: frame.colorOffset + 130 }} sz={shapeSize * 0.45} />}
          {visMode !== "fractal" && <FractalLayer f={{ ...frame, spinAngle: frame.spinAngle * 1.3 + 90, colorOffset: frame.colorOffset + 220 }} spread={spreadFactor * 0.6} sz={shapeSize * 0.4} speed={spinSpeed} />}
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

      {/* Waveform */}
      <View style={s.waveformWrap}>
        <Svg width={SW} height={60}>
          <WaveformBars bars={frame.bars} colorOffset={frame.colorOffset} />
        </Svg>
      </View>

      {/* Bottom controls */}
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
  mainBtn: { width: 72, height: 72, borderRadius: 36, backgroundColor: Colors.primary, alignItems: "center", justifyContent: "center", shadowColor: Colors.primary, shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.8, shadowRadius: 22, elevation: 10 },
  mainBtnActive: { backgroundColor: Colors.pink, shadowColor: Colors.pink },
  ampBox: { alignItems: "center", minWidth: 70 },
  ampVal: { fontFamily: "Inter_700Bold", fontSize: 22, color: Colors.text },
  ampLbl: { fontFamily: "Inter_500Medium", fontSize: 9, color: Colors.textMuted, letterSpacing: 1.5 },
});
