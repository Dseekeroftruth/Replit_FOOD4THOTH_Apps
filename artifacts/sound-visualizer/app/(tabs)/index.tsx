import {
  RecordingPresets,
  requestRecordingPermissionsAsync,
  setAudioModeAsync,
  useAudioRecorder,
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
import Svg, {
  Circle,
  G,
  Polygon,
  Rect,
} from "react-native-svg";

import Colors from "@/constants/colors";

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get("window");
const CX = SCREEN_WIDTH / 2;
const VIS_HEIGHT = SCREEN_HEIGHT * 0.52;
const CY = VIS_HEIGHT / 2;

const IS_WEB = Platform.OS === "web";
const BAR_COUNT = IS_WEB ? 20 : 28;
const TOTAL_SPIRALS = IS_WEB ? 8 : 14;
const ANGLE_STEP = IS_WEB ? 24 : 15;
const FRAME_MS = IS_WEB ? 80 : 48;

type VisMode = "fractal" | "spiral" | "particles";

interface VisFrame {
  avgAmp: number;
  maxAmp: number;
  spinAngle: number;
  colorOffset: number;
  bars: number[];
}

function hslToHex(h: number, s: number, l: number): string {
  s /= 100;
  l /= 100;
  const k = (n: number) => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = (n: number) =>
    l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  const toHex = (x: number) =>
    Math.round(255 * x).toString(16).padStart(2, "0");
  return `#${toHex(f(0))}${toHex(f(8))}${toHex(f(4))}`;
}

function FractalVisualizer({
  frame,
  spreadFactor,
  shapeSize,
}: {
  frame: VisFrame;
  spreadFactor: number;
  shapeSize: number;
}) {
  const { avgAmp, maxAmp, spinAngle, colorOffset } = frame;
  const elements: React.ReactNode[] = [];

  for (let j = 0; j < TOTAL_SPIRALS; j++) {
    const isMirrored = j >= TOTAL_SPIRALS / 2;
    const spiralBase = (j * spreadFactor * Math.PI) / TOTAL_SPIRALS;

    for (let i = 0; i < 360; i += ANGLE_STEP) {
      const frac = i / 360;
      const isSpiral = maxAmp > 128;
      const rad = isSpiral
        ? frac * 150 + (avgAmp / 255) * 110
        : (avgAmp / 255) * 155;
      if (rad < 8) continue;

      const sign = isMirrored ? -1 : 1;
      const rot = spiralBase + sign * ((spinAngle + i) * Math.PI) / 180;
      const x = CX + Math.cos(rot) * rad;
      const y = CY + Math.sin(rot) * rad;

      const hue = Math.round((i + colorOffset + avgAmp * 2 + j * 22) % 360);
      const color = hslToHex(hue, 90, 55);
      const sz = Math.max(3, 9 * shapeSize * (avgAmp / 255 + 0.25));

      if (maxAmp > 190) {
        elements.push(
          <Polygon
            key={`f-${j}-${i}`}
            points={`${x},${y - sz} ${x - sz},${y + sz} ${x + sz},${y + sz}`}
            fill={color}
            opacity={0.85}
          />
        );
      } else if (maxAmp > 120) {
        elements.push(
          <Rect
            key={`f-${j}-${i}`}
            x={x - sz / 2}
            y={y - sz / 2}
            width={sz}
            height={sz}
            fill={color}
            opacity={0.8}
          />
        );
      } else {
        elements.push(
          <Circle
            key={`f-${j}-${i}`}
            cx={x}
            cy={y}
            r={Math.max(2.5, sz * 0.65)}
            fill={color}
            opacity={0.75}
          />
        );
      }
    }
  }

  return <G>{elements}</G>;
}

function SpiralVisualizer({
  frame,
  spreadFactor,
  shapeSize,
}: {
  frame: VisFrame;
  spreadFactor: number;
  shapeSize: number;
}) {
  const { avgAmp, maxAmp, spinAngle, colorOffset } = frame;
  const elements: React.ReactNode[] = [];

  for (let i = 0; i < TOTAL_SPIRALS; i++) {
    const base = (i * spreadFactor * Math.PI) / TOTAL_SPIRALS + (spinAngle * Math.PI) / 180;
    for (let j = 0; j < 360; j += ANGLE_STEP) {
      const radius = j * 0.65 + avgAmp * 0.55;
      const x = CX + Math.cos(base + (j * Math.PI) / 180) * radius;
      const y = CY + Math.sin(base + (j * Math.PI) / 180) * radius;
      const hue = Math.round((j + colorOffset + i * 20) % 360);
      const color = hslToHex(hue, 100, 55);
      const sz = Math.max(2.5, (avgAmp / 10) * shapeSize * 0.65);

      if (maxAmp > 200) {
        elements.push(
          <Polygon
            key={`s-${i}-${j}`}
            points={`${x},${y - sz} ${x - sz},${y + sz} ${x + sz},${y + sz}`}
            fill={color}
            opacity={0.8}
          />
        );
      } else if (maxAmp > 130) {
        elements.push(
          <Rect key={`s-${i}-${j}`} x={x - sz / 2} y={y - sz / 2} width={sz} height={sz} fill={color} opacity={0.75} />
        );
      } else {
        elements.push(
          <Circle key={`s-${i}-${j}`} cx={x} cy={y} r={Math.max(2.5, sz * 0.7)} fill={color} opacity={0.7} />
        );
      }
    }
  }
  return <G>{elements}</G>;
}

function ParticleVisualizer({
  frame,
  shapeSize,
}: {
  frame: VisFrame;
  shapeSize: number;
}) {
  const { avgAmp, maxAmp, spinAngle, colorOffset } = frame;
  const elements: React.ReactNode[] = [];
  const numRings = IS_WEB ? 5 : 7;

  for (let ring = 0; ring < numRings; ring++) {
    const ringRadius = 22 + ring * (avgAmp / 255 + 0.3) * 36;
    const numParticles = IS_WEB ? 8 : 8 + ring * 3;
    const direction = ring % 2 === 0 ? 1 : -1;

    for (let p = 0; p < numParticles; p++) {
      const angle =
        (p / numParticles) * Math.PI * 2 +
        ((spinAngle * Math.PI) / 180) * direction;
      const px = CX + Math.cos(angle) * ringRadius;
      const py = CY + Math.sin(angle) * ringRadius;
      const hue = Math.round((p * (360 / numParticles) + colorOffset + ring * 40) % 360);
      const color = hslToHex(hue, 100, 55);
      const sz = Math.max(3, shapeSize * (avgAmp / 255 + 0.2) * (4.5 - ring * 0.4));

      if (maxAmp > 200) {
        elements.push(
          <Polygon
            key={`p-${ring}-${p}`}
            points={`${px},${py - sz} ${px - sz},${py + sz} ${px + sz},${py + sz}`}
            fill={color}
            opacity={0.85}
          />
        );
      } else {
        elements.push(
          <Circle key={`p-${ring}-${p}`} cx={px} cy={py} r={sz} fill={color} opacity={0.85} />
        );
      }
    }
  }

  elements.push(
    <Circle
      key="glow"
      cx={CX}
      cy={CY}
      r={16 + (avgAmp / 255) * 32}
      fill={hslToHex(Math.round(colorOffset % 360), 100, 70)}
      opacity={0.4}
    />
  );

  return <G>{elements}</G>;
}

function WaveformBars({ bars, colorOffset }: { bars: number[]; colorOffset: number }) {
  const barWidth = SCREEN_WIDTH / bars.length - 1;
  return (
    <G>
      {bars.map((h, i) => {
        const hue = Math.round((i * (360 / bars.length) + colorOffset) % 360);
        return (
          <Rect
            key={i}
            x={i * (barWidth + 1)}
            y={60 - Math.max(2, h)}
            width={barWidth}
            height={Math.max(2, h)}
            fill={hslToHex(hue, 100, 55)}
            rx={barWidth / 2}
            opacity={0.9}
          />
        );
      })}
    </G>
  );
}

export default function VisualizerScreen() {
  const insets = useSafeAreaInsets();
  const topPad = IS_WEB ? Math.max(67, insets.top) : insets.top;
  const bottomPad = IS_WEB ? 34 : insets.bottom;

  const [isListening, setIsListening] = useState(false);
  const [visMode, setVisMode] = useState<VisMode>("fractal");
  const [spinSpeed, setSpinSpeed] = useState(1);
  const [spreadFactor, setSpreadFactor] = useState(4);
  const [shapeSize, setShapeSize] = useState(1);
  const [showControls, setShowControls] = useState(false);
  const [permissionDenied, setPermissionDenied] = useState(false);
  const [frame, setFrame] = useState<VisFrame>({
    avgAmp: 80,
    maxAmp: 130,
    spinAngle: 0,
    colorOffset: 0,
    bars: Array(BAR_COUNT).fill(20),
  });

  const spinAngleRef = useRef(0);
  const colorOffsetRef = useRef(0);
  const spinSpeedRef = useRef(spinSpeed);
  const isListeningRef = useRef(false);
  const ampRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const lastFrameRef = useRef(0);
  const isMountedRef = useRef(true);

  const webAudioRef = useRef<{
    ctx: AudioContext;
    analyser: AnalyserNode;
    stream: MediaStream;
    source: MediaStreamAudioSourceNode;
  } | null>(null);

  useEffect(() => {
    spinSpeedRef.current = spinSpeed;
  }, [spinSpeed]);

  useEffect(() => {
    isListeningRef.current = isListening;
  }, [isListening]);

  const recorder = useAudioRecorder(
    { ...RecordingPresets.HIGH_QUALITY, isMeteringEnabled: true },
    (status) => {
      if (!isListeningRef.current) return;
      const level = (status as any).metering ?? -60;
      const normalized = Math.max(0, Math.min(1, (level + 60) / 60));
      ampRef.current = normalized;
    }
  );

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
      stopWebAudio();
    };
  }, []);

  useEffect(() => {
    if (rafRef.current != null) cancelAnimationFrame(rafRef.current);

    const loop = (ts: number) => {
      if (!isMountedRef.current) return;
      if (ts - lastFrameRef.current < FRAME_MS) {
        rafRef.current = requestAnimationFrame(loop);
        return;
      }
      lastFrameRef.current = ts;

      const listening = isListeningRef.current;

      let normalized = ampRef.current;
      if (!listening) {
        const t = spinAngleRef.current * 0.04;
        normalized = (0.3 + Math.sin(t) * 0.2 + Math.sin(t * 1.7) * 0.12);
      }

      if (IS_WEB && listening && webAudioRef.current) {
        const data = new Uint8Array(webAudioRef.current.analyser.frequencyBinCount);
        webAudioRef.current.analyser.getByteFrequencyData(data);
        const avg = data.reduce((s, v) => s + v, 0) / data.length;
        normalized = Math.min(1, avg / 128);
        ampRef.current = normalized;
      }

      const spin = spinSpeedRef.current * (0.4 + normalized * 1.2);
      spinAngleRef.current += spin;
      colorOffsetRef.current += 0.7 + normalized * 1.5;

      const avgAmp = normalized * 220;
      const maxAmp = normalized * 255;
      const sa = spinAngleRef.current;
      const co = colorOffsetRef.current;

      const bars = Array(BAR_COUNT).fill(0).map((_, i) =>
        Math.max(2,
          normalized * 55 * Math.sin((i / BAR_COUNT) * Math.PI) +
          Math.sin(sa * 0.08 + i * 0.35) * normalized * 18
        )
      );

      setFrame({ avgAmp, maxAmp, spinAngle: sa, colorOffset: co, bars });

      rafRef.current = requestAnimationFrame(loop);
    };

    rafRef.current = requestAnimationFrame(loop);
    return () => { if (rafRef.current != null) cancelAnimationFrame(rafRef.current); };
  }, []);

  function stopWebAudio() {
    if (webAudioRef.current) {
      try {
        webAudioRef.current.source.disconnect();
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
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      analyser.smoothingTimeConstant = 0.75;
      source.connect(analyser);
      webAudioRef.current = { ctx, analyser, stream, source };
    } catch (e) {
      console.error("Web audio error:", e);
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
      setIsListening(true);
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    } catch (e) {
      console.error("Error starting recording:", e);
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
      console.error("Error stopping:", e);
      setIsListening(false);
    }
  }, [recorder]);

  const toggleListening = useCallback(() => {
    if (isListening) stopListening();
    else startListening();
  }, [isListening, startListening, stopListening]);

  const cycleMode = useCallback(() => {
    const modes: VisMode[] = ["fractal", "spiral", "particles"];
    setVisMode((m) => modes[(modes.indexOf(m) + 1) % modes.length]);
    if (!IS_WEB) Haptics.selectionAsync();
  }, []);

  const modeLabel = visMode === "fractal" ? "Fractal" : visMode === "spiral" ? "Spiral" : "Particles";
  const modeIcon: any = visMode === "fractal" ? "git-branch-outline" : visMode === "spiral" ? "sync-outline" : "ellipse-outline";

  return (
    <View style={[styles.container, { paddingTop: topPad }]}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Sound Visualizer</Text>
          <Text style={styles.subtitle}>FOOD4THOTH</Text>
        </View>
        <Pressable
          onPress={() => { setShowControls((v) => !v); if (!IS_WEB) Haptics.selectionAsync(); }}
          style={({ pressed }) => [styles.controlsBtn, pressed && { opacity: 0.7 }]}
        >
          <Ionicons name={showControls ? "close" : "options-outline"} size={20} color={Colors.primary} />
        </Pressable>
      </View>

      {showControls && (
        <View style={styles.controlsPanel}>
          {[
            { label: "Spin Speed", value: spinSpeed, set: setSpinSpeed, step: 0.5, min: 0.1, max: 10 },
            { label: "Spread", value: spreadFactor, set: setSpreadFactor, step: 1, min: 1, max: 12 },
            { label: "Shape Size", value: shapeSize, set: setShapeSize, step: 0.2, min: 0.1, max: 5 },
          ].map(({ label, value, set, step, min, max }) => (
            <View key={label} style={styles.controlRow}>
              <Text style={styles.controlLabel}>{label}</Text>
              <View style={styles.stepper}>
                <Pressable
                  onPress={() => { set((s: number) => Math.max(min, parseFloat((s - step).toFixed(1)))); if (!IS_WEB) Haptics.selectionAsync(); }}
                  style={styles.stepBtn}
                >
                  <Ionicons name="remove" size={16} color={Colors.text} />
                </Pressable>
                <Text style={styles.stepValue}>{value.toFixed(label === "Spread" ? 0 : 1)}</Text>
                <Pressable
                  onPress={() => { set((s: number) => Math.min(max, parseFloat((s + step).toFixed(1)))); if (!IS_WEB) Haptics.selectionAsync(); }}
                  style={styles.stepBtn}
                >
                  <Ionicons name="add" size={16} color={Colors.text} />
                </Pressable>
              </View>
            </View>
          ))}
        </View>
      )}

      <View style={[styles.visContainer, { height: VIS_HEIGHT }]}>
        <Svg width={SCREEN_WIDTH} height={VIS_HEIGHT} style={StyleSheet.absoluteFill}>
          {visMode === "fractal" && <FractalVisualizer frame={frame} spreadFactor={spreadFactor} shapeSize={shapeSize} />}
          {visMode === "spiral" && <SpiralVisualizer frame={frame} spreadFactor={spreadFactor} shapeSize={shapeSize} />}
          {visMode === "particles" && <ParticleVisualizer frame={frame} shapeSize={shapeSize} />}
        </Svg>

        {isListening && (
          <View style={styles.listeningBadge}>
            <View style={styles.listeningDot} />
            <Text style={styles.listeningText}>LIVE</Text>
          </View>
        )}

        {permissionDenied && (
          <View style={styles.permissionBanner}>
            <Ionicons name="mic-off-outline" size={16} color={Colors.pink} />
            <Text style={styles.permissionText}>Mic permission required</Text>
          </View>
        )}
      </View>

      <View style={styles.waveformContainer}>
        <Svg width={SCREEN_WIDTH} height={60}>
          <WaveformBars bars={frame.bars} colorOffset={frame.colorOffset} />
        </Svg>
      </View>

      <View style={[styles.controls, { paddingBottom: bottomPad + 72 }]}>
        <Pressable
          onPress={cycleMode}
          style={({ pressed }) => [styles.modeBtn, pressed && { opacity: 0.7 }]}
        >
          <Ionicons name={modeIcon} size={18} color={Colors.accent} />
          <Text style={styles.modeBtnText}>{modeLabel}</Text>
        </Pressable>

        <Pressable
          onPress={toggleListening}
          style={({ pressed }) => [
            styles.mainBtn,
            isListening && styles.mainBtnActive,
            pressed && { transform: [{ scale: 0.94 }] },
          ]}
        >
          <Ionicons name={isListening ? "stop" : "mic"} size={28} color={Colors.text} />
        </Pressable>

        <View style={styles.ampDisplay}>
          <Text style={styles.ampValue}>{Math.round(frame.avgAmp)}</Text>
          <Text style={styles.ampLabel}>AVG AMP</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  title: { fontFamily: "Inter_700Bold", fontSize: 20, color: Colors.text, letterSpacing: 0.5 },
  subtitle: { fontFamily: "Inter_500Medium", fontSize: 11, color: Colors.primary, letterSpacing: 2 },
  controlsBtn: {
    width: 40, height: 40, borderRadius: 20,
    backgroundColor: Colors.surface, borderWidth: 1, borderColor: Colors.border,
    alignItems: "center", justifyContent: "center",
  },
  controlsPanel: {
    marginHorizontal: 16, marginBottom: 8,
    backgroundColor: Colors.surfaceElevated,
    borderRadius: 16, borderWidth: 1, borderColor: Colors.border,
    padding: 14, gap: 12,
  },
  controlRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  controlLabel: { fontFamily: "Inter_500Medium", fontSize: 13, color: Colors.textSecondary },
  stepper: {
    flexDirection: "row", alignItems: "center",
    backgroundColor: Colors.surface, borderRadius: 10, borderWidth: 1,
    borderColor: Colors.border, overflow: "hidden",
  },
  stepBtn: { width: 34, height: 34, alignItems: "center", justifyContent: "center" },
  stepValue: {
    fontFamily: "Inter_600SemiBold", fontSize: 13, color: Colors.text,
    minWidth: 32, textAlign: "center",
  },
  visContainer: {
    width: SCREEN_WIDTH, backgroundColor: Colors.background, overflow: "hidden",
  },
  listeningBadge: {
    position: "absolute", top: 12, right: 16,
    flexDirection: "row", alignItems: "center",
    backgroundColor: "rgba(255, 64, 129, 0.2)",
    paddingHorizontal: 10, paddingVertical: 5,
    borderRadius: 20, borderWidth: 1, borderColor: Colors.pink, gap: 6,
  },
  listeningDot: { width: 7, height: 7, borderRadius: 3.5, backgroundColor: Colors.pink },
  listeningText: { fontFamily: "Inter_700Bold", fontSize: 10, color: Colors.pink, letterSpacing: 2 },
  permissionBanner: {
    position: "absolute", bottom: 12, alignSelf: "center",
    flexDirection: "row", alignItems: "center",
    backgroundColor: "rgba(255, 64, 129, 0.15)",
    paddingHorizontal: 12, paddingVertical: 6,
    borderRadius: 16, borderWidth: 1, borderColor: Colors.pink, gap: 6,
  },
  permissionText: { fontFamily: "Inter_500Medium", fontSize: 12, color: Colors.pink },
  waveformContainer: {
    height: 60, backgroundColor: Colors.surface,
    borderTopWidth: 1, borderBottomWidth: 1, borderColor: Colors.border,
  },
  controls: {
    flex: 1, flexDirection: "row", alignItems: "center",
    justifyContent: "space-between", paddingHorizontal: 28, paddingTop: 16,
  },
  modeBtn: {
    flexDirection: "row", alignItems: "center",
    backgroundColor: Colors.surface, borderRadius: 16, borderWidth: 1,
    borderColor: Colors.border, paddingHorizontal: 14, paddingVertical: 10, gap: 6,
  },
  modeBtnText: { fontFamily: "Inter_600SemiBold", fontSize: 13, color: Colors.accent },
  mainBtn: {
    width: 72, height: 72, borderRadius: 36,
    backgroundColor: Colors.primary, alignItems: "center", justifyContent: "center",
    shadowColor: Colors.primary, shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.7, shadowRadius: 20, elevation: 10,
  },
  mainBtnActive: { backgroundColor: Colors.pink, shadowColor: Colors.pink },
  ampDisplay: { alignItems: "center", minWidth: 70 },
  ampValue: { fontFamily: "Inter_700Bold", fontSize: 22, color: Colors.text },
  ampLabel: { fontFamily: "Inter_500Medium", fontSize: 9, color: Colors.textMuted, letterSpacing: 1.5 },
});
