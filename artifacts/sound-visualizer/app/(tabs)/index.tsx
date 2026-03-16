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

type VisMode = "fractal" | "spiral" | "particles";

interface VisualizerState {
  avgAmp: number;
  maxAmp: number;
  spinAngle: number;
  colorOffset: number;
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
  state,
  spreadFactor,
  shapeSize,
}: {
  state: VisualizerState;
  spreadFactor: number;
  shapeSize: number;
}) {
  const { avgAmp, maxAmp, spinAngle, colorOffset } = state;
  const totalSpirals = IS_WEB ? 10 : 16;
  const angleStep = IS_WEB ? 20 : 12;
  const elements: React.ReactNode[] = [];

  for (let j = 0; j < totalSpirals; j++) {
    const isMirrored = j >= totalSpirals / 2;
    const spiralBaseAngle = (j * spreadFactor * Math.PI) / totalSpirals;

    for (let i = 0; i < 360; i += angleStep) {
      const fraction = i / 360;
      const isSpiral = maxAmp > 128;
      const rad = isSpiral
        ? fraction * 160 + (avgAmp / 255) * 120
        : (avgAmp / 255) * 160;
      if (rad < 8) continue;

      const sign = isMirrored ? -1 : 1;
      const shapeRotation = spiralBaseAngle + sign * ((spinAngle + i) * Math.PI) / 180;
      const x = CX + Math.cos(shapeRotation) * rad;
      const y = CY + Math.sin(shapeRotation) * rad;

      const hue = Math.round((i + colorOffset + avgAmp * 2 + j * 18) % 360);
      const saturation = 60 + Math.round((avgAmp / 255) * 40);
      const color = hslToHex(hue, saturation, 55);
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
      } else if (maxAmp > 130) {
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
  state,
  spreadFactor,
  shapeSize,
}: {
  state: VisualizerState;
  spreadFactor: number;
  shapeSize: number;
}) {
  const { avgAmp, maxAmp, spinAngle, colorOffset } = state;
  const totalSpirals = IS_WEB ? 10 : 16;
  const angleStep = IS_WEB ? 18 : 12;
  const elements: React.ReactNode[] = [];

  for (let i = 0; i < totalSpirals; i++) {
    const baseAngle = (i * spreadFactor * Math.PI) / totalSpirals + (spinAngle * Math.PI) / 180;

    for (let j = 0; j < 360; j += angleStep) {
      const radius = j * 0.7 + avgAmp * 0.6;
      const x = CX + Math.cos(baseAngle + (j * Math.PI) / 180) * radius;
      const y = CY + Math.sin(baseAngle + (j * Math.PI) / 180) * radius;

      const hue = Math.round((j + colorOffset + i * 18) % 360);
      const color = hslToHex(hue, 100, 55);
      const sz = Math.max(2.5, (avgAmp / 10) * shapeSize * 0.7);

      if (maxAmp > 210) {
        elements.push(
          <Polygon
            key={`s-${i}-${j}`}
            points={`${x},${y - sz} ${x - sz},${y + sz} ${x + sz},${y + sz}`}
            fill={color}
            opacity={0.8}
          />
        );
      } else if (maxAmp > 140) {
        elements.push(
          <Rect
            key={`s-${i}-${j}`}
            x={x - sz / 2}
            y={y - sz / 2}
            width={sz}
            height={sz}
            fill={color}
            opacity={0.75}
          />
        );
      } else {
        elements.push(
          <Circle
            key={`s-${i}-${j}`}
            cx={x}
            cy={y}
            r={Math.max(2.5, sz * 0.7)}
            fill={color}
            opacity={0.7}
          />
        );
      }
    }
  }

  return <G>{elements}</G>;
}

function ParticleVisualizer({
  state,
  shapeSize,
}: {
  state: VisualizerState;
  shapeSize: number;
}) {
  const { avgAmp, maxAmp, spinAngle, colorOffset } = state;
  const elements: React.ReactNode[] = [];
  const numRings = IS_WEB ? 5 : 7;

  for (let ring = 0; ring < numRings; ring++) {
    const ringRadius = 25 + ring * (avgAmp / 255 + 0.3) * 38;
    const numParticles = IS_WEB ? 8 : 8 + ring * 3;
    const direction = ring % 2 === 0 ? 1 : -1;

    for (let p = 0; p < numParticles; p++) {
      const angle =
        (p / numParticles) * Math.PI * 2 +
        ((spinAngle * Math.PI) / 180) * direction;
      const px = CX + Math.cos(angle) * ringRadius;
      const py = CY + Math.sin(angle) * ringRadius;

      const hue = Math.round(
        (p * (360 / numParticles) + colorOffset + ring * 40) % 360
      );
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
      key="inner-glow"
      cx={CX}
      cy={CY}
      r={18 + (avgAmp / 255) * 35}
      fill={hslToHex(Math.round(colorOffset % 360), 100, 70)}
      opacity={0.4}
    />
  );

  return <G>{elements}</G>;
}

function WaveformBars({
  bars,
  colorOffset,
}: {
  bars: number[];
  colorOffset: number;
}) {
  const barCount = bars.length;
  const barWidth = SCREEN_WIDTH / barCount - 1;
  return (
    <G>
      {bars.map((h, i) => {
        const hue = Math.round((i * (360 / barCount) + colorOffset) % 360);
        const color = hslToHex(hue, 100, 55);
        return (
          <Rect
            key={i}
            x={i * (barWidth + 1)}
            y={60 - Math.max(2, h)}
            width={barWidth}
            height={Math.max(2, h)}
            fill={color}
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

  const BAR_COUNT = IS_WEB ? 20 : 28;

  const [isListening, setIsListening] = useState(false);
  const [visMode, setVisMode] = useState<VisMode>("fractal");
  const [spinSpeed, setSpinSpeed] = useState(1);
  const [spreadFactor, setSpreadFactor] = useState(4);
  const [shapeSize, setShapeSize] = useState(1);
  const [showControls, setShowControls] = useState(false);
  const [permissionDenied, setPermissionDenied] = useState(false);

  const [visState, setVisState] = useState<VisualizerState>({
    avgAmp: 80,
    maxAmp: 130,
    spinAngle: 0,
    colorOffset: 0,
  });
  const [waveformBars, setWaveformBars] = useState<number[]>(Array(BAR_COUNT).fill(20));

  const recorder = useAudioRecorder(
    { ...RecordingPresets.HIGH_QUALITY, isMeteringEnabled: true },
    (status) => {
      const level = (status as any).metering ?? -60;
      const normalized = Math.max(0, Math.min(1, (level + 60) / 60));

      spinAngleRef.current += spinSpeedRef.current * (0.3 + normalized * 0.8);
      colorOffsetRef.current += 0.9 + normalized;

      const avgAmp = normalized * 220;
      const maxAmp = normalized * 255;

      setWaveformBars(
        Array(BAR_COUNT).fill(0).map((_, i) =>
          Math.max(2, normalized * 52 * Math.sin((i / BAR_COUNT) * Math.PI) +
            Math.sin(spinAngleRef.current * 0.1 + i * 0.3) * normalized * 14)
        )
      );
      setVisState({
        avgAmp,
        maxAmp,
        spinAngle: spinAngleRef.current,
        colorOffset: colorOffsetRef.current,
      });
    }
  );

  const rafRef = useRef<number | null>(null);
  const spinAngleRef = useRef(0);
  const colorOffsetRef = useRef(0);
  const isMountedRef = useRef(true);
  const isListeningRef = useRef(false);
  const spinSpeedRef = useRef(spinSpeed);
  const lastFrameRef = useRef(0);

  useEffect(() => { spinSpeedRef.current = spinSpeed; }, [spinSpeed]);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  useEffect(() => {
    isListeningRef.current = isListening;

    if (!isListening) {
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current);

      const FRAME_INTERVAL = IS_WEB ? 80 : 50;

      const idleLoop = (timestamp: number) => {
        if (!isMountedRef.current || isListeningRef.current) return;

        if (timestamp - lastFrameRef.current < FRAME_INTERVAL) {
          rafRef.current = requestAnimationFrame(idleLoop);
          return;
        }
        lastFrameRef.current = timestamp;

        spinAngleRef.current += spinSpeedRef.current * 0.8;
        colorOffsetRef.current += 0.5;

        const t = spinAngleRef.current * 0.04;
        const idleAmp = 80 + Math.sin(t) * 50 + Math.sin(t * 1.7) * 30;

        setVisState({
          avgAmp: idleAmp,
          maxAmp: idleAmp * 1.8,
          spinAngle: spinAngleRef.current,
          colorOffset: colorOffsetRef.current,
        });

        setWaveformBars(
          Array(BAR_COUNT).fill(0).map((_, i) =>
            Math.max(3,
              28 + Math.sin(t + (i * Math.PI) / (BAR_COUNT / 2)) * 22 +
              Math.sin(t * 1.5 + i * 0.3) * 12
            )
          )
        );

        rafRef.current = requestAnimationFrame(idleLoop);
      };

      rafRef.current = requestAnimationFrame(idleLoop);
    } else {
      if (rafRef.current != null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    }
  }, [isListening, BAR_COUNT]);

  const startListening = useCallback(async () => {
    try {
      const { granted } = await requestRecordingPermissionsAsync();
      if (!granted) {
        setPermissionDenied(true);
        return;
      }

      await setAudioModeAsync({
        allowsRecording: true,
        playsInSilentMode: true,
      });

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
      await recorder.stop();
      await setAudioModeAsync({ allowsRecording: false, playsInSilentMode: false });
      setIsListening(false);
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    } catch (e) {
      console.error("Error stopping recording:", e);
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
    Haptics.selectionAsync();
  }, []);

  const modeLabel = visMode === "fractal" ? "Fractal" : visMode === "spiral" ? "Spiral" : "Particles";
  const modeIcon = visMode === "fractal" ? "git-branch-outline" : visMode === "spiral" ? "sync-outline" : "ellipse-outline";

  return (
    <View style={[styles.container, { paddingTop: topPad }]}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Sound Visualizer</Text>
          <Text style={styles.subtitle}>FOOD4THOTH</Text>
        </View>
        <Pressable
          onPress={() => { setShowControls((v) => !v); Haptics.selectionAsync(); }}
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
                  onPress={() => { set((s: number) => Math.max(min, parseFloat((s - step).toFixed(1)))); Haptics.selectionAsync(); }}
                  style={styles.stepBtn}
                >
                  <Ionicons name="remove" size={16} color={Colors.text} />
                </Pressable>
                <Text style={styles.stepValue}>{value.toFixed(label === "Spread" ? 0 : 1)}</Text>
                <Pressable
                  onPress={() => { set((s: number) => Math.min(max, parseFloat((s + step).toFixed(1)))); Haptics.selectionAsync(); }}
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
          {visMode === "fractal" && (
            <FractalVisualizer state={visState} spreadFactor={spreadFactor} shapeSize={shapeSize} />
          )}
          {visMode === "spiral" && (
            <SpiralVisualizer state={visState} spreadFactor={spreadFactor} shapeSize={shapeSize} />
          )}
          {visMode === "particles" && (
            <ParticleVisualizer state={visState} shapeSize={shapeSize} />
          )}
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
          <WaveformBars bars={waveformBars} colorOffset={visState.colorOffset} />
        </Svg>
      </View>

      <View style={[styles.controls, { paddingBottom: bottomPad + 72 }]}>
        <Pressable
          onPress={cycleMode}
          style={({ pressed }) => [styles.modeBtn, pressed && { opacity: 0.7 }]}
        >
          <Ionicons name={modeIcon as any} size={18} color={Colors.accent} />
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
          <Text style={styles.ampValue}>{Math.round(visState.avgAmp)}</Text>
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
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: "center",
    justifyContent: "center",
  },
  controlsPanel: {
    marginHorizontal: 16,
    marginBottom: 8,
    backgroundColor: Colors.surfaceElevated,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 14,
    gap: 12,
  },
  controlRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  controlLabel: { fontFamily: "Inter_500Medium", fontSize: 13, color: Colors.textSecondary },
  stepper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.surface,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: "hidden",
  },
  stepBtn: { width: 34, height: 34, alignItems: "center", justifyContent: "center" },
  stepValue: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 13,
    color: Colors.text,
    minWidth: 32,
    textAlign: "center",
  },
  visContainer: { width: SCREEN_WIDTH, backgroundColor: Colors.background, overflow: "hidden" },
  listeningBadge: {
    position: "absolute",
    top: 12,
    right: 16,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255, 64, 129, 0.2)",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: Colors.pink,
    gap: 6,
  },
  listeningDot: { width: 7, height: 7, borderRadius: 3.5, backgroundColor: Colors.pink },
  listeningText: { fontFamily: "Inter_700Bold", fontSize: 10, color: Colors.pink, letterSpacing: 2 },
  permissionBanner: {
    position: "absolute",
    bottom: 12,
    alignSelf: "center",
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255, 64, 129, 0.15)",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.pink,
    gap: 6,
  },
  permissionText: { fontFamily: "Inter_500Medium", fontSize: 12, color: Colors.pink },
  waveformContainer: {
    height: 60,
    backgroundColor: Colors.surface,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: Colors.border,
  },
  controls: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 28,
    paddingTop: 16,
  },
  modeBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: 14,
    paddingVertical: 10,
    gap: 6,
  },
  modeBtnText: { fontFamily: "Inter_600SemiBold", fontSize: 13, color: Colors.accent },
  mainBtn: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: Colors.primary,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.7,
    shadowRadius: 20,
    elevation: 10,
  },
  mainBtnActive: { backgroundColor: Colors.pink, shadowColor: Colors.pink },
  ampDisplay: { alignItems: "center", minWidth: 70 },
  ampValue: { fontFamily: "Inter_700Bold", fontSize: 22, color: Colors.text },
  ampLabel: { fontFamily: "Inter_500Medium", fontSize: 9, color: Colors.textMuted, letterSpacing: 1.5 },
});
