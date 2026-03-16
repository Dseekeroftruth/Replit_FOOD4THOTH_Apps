import { useEffect, useRef, useState, useCallback } from "react";
import * as Tone from "tone";
import DonationModal from "../components/DonationModal";

const CHORD_PRESETS = [
  { label: "-- Custom / Manual --", value: "" },
  { label: "C major", value: "C4 E4 G4" },
  { label: "C minor", value: "C4 Eb4 G4" },
  { label: "Cmaj7", value: "C4 E4 G4 B4" },
  { label: "Cm7", value: "C4 Eb4 G4 Bb4" },
  { label: "C6", value: "C4 E4 G4 A4" },
  { label: "Cm6", value: "C4 Eb4 G4 A4" },
  { label: "C7", value: "C4 E4 G4 Bb4" },
  { label: "Cdim7", value: "C4 Eb4 Gb4 Bb4" },
  { label: "Caug", value: "C4 E4 G#4" },
  { label: "Csus2", value: "C4 D4 G4" },
  { label: "Csus4", value: "C4 F4 G4" },
  { label: "D major", value: "D4 F#4 A4" },
  { label: "D minor", value: "D4 F4 A4" },
  { label: "Dmaj7", value: "D4 F#4 A4 C#5" },
  { label: "Dm7", value: "D4 F4 A4 C5" },
  { label: "D7", value: "D4 F#4 A4 C5" },
  { label: "Ddim7", value: "D4 F4 A4 Cb5" },
  { label: "Daug", value: "D4 F#4 A#4" },
  { label: "Dsus2", value: "D4 E4 A4" },
  { label: "Dsus4", value: "D4 G4 A4" },
  { label: "E major", value: "E4 G#4 B4" },
  { label: "E minor", value: "E4 G4 B4" },
  { label: "Emaj7", value: "E4 G#4 B4 D#5" },
  { label: "Em7", value: "E4 G4 B4 D5" },
  { label: "E7", value: "E4 G#4 B4 D5" },
  { label: "Esus2", value: "E4 F#4 B4" },
  { label: "Esus4", value: "E4 A4 B4" },
  { label: "F major", value: "F4 A4 C5" },
  { label: "F minor", value: "F4 Ab4 C5" },
  { label: "Fmaj7", value: "F4 A4 C5 E5" },
  { label: "Fm7", value: "F4 Ab4 C5 Eb5" },
  { label: "F7", value: "F4 A4 C5 Eb5" },
  { label: "Faug", value: "F4 A4 C#5" },
  { label: "Fsus2", value: "F4 G4 C5" },
  { label: "Fsus4", value: "F4 Bb4 C5" },
  { label: "G major", value: "G4 B4 D5" },
  { label: "G minor", value: "G4 Bb4 D5" },
  { label: "Gmaj7", value: "G4 B4 D5 F#5" },
  { label: "Gm7", value: "G4 Bb4 D5 F5" },
  { label: "G7", value: "G4 B4 D5 F5" },
  { label: "Gdim7", value: "G4 Bb4 Db5 F5" },
  { label: "Gaug", value: "G4 B4 D#5" },
  { label: "Gsus2", value: "G4 A4 D5" },
  { label: "Gsus4", value: "G4 C5 D5" },
  { label: "A major", value: "A4 C#5 E5" },
  { label: "A minor", value: "A4 C5 E5" },
  { label: "Amaj7", value: "A4 C#5 E5 G#5" },
  { label: "Am7", value: "A4 C5 E5 G5" },
  { label: "A7", value: "A4 C#5 E5 G5" },
  { label: "Adim7", value: "A4 C5 Eb5 G5" },
  { label: "Asus2", value: "A4 B4 E5" },
  { label: "Asus4", value: "A4 D5 E5" },
  { label: "B major", value: "B4 D#5 F#5" },
  { label: "B minor", value: "B4 D5 F#5" },
  { label: "Bmaj7", value: "B4 D#5 F#5 A#5" },
  { label: "Bm7", value: "B4 D5 F#5 A5" },
  { label: "B7", value: "B4 D#5 F#5 A5" },
  { label: "Bdim7", value: "B4 D5 F5 A5" },
  { label: "Bsus2", value: "B4 C#5 F#5" },
  { label: "Bsus4", value: "B4 E5 F#5" },
];

type SynthType = "Synth" | "AMSynth" | "FMSynth" | "DuoSynth" | "MonoSynth" | "MembraneSynth" | "MetalSynth";
type OscType = "sine" | "triangle" | "square" | "sawtooth";
type PatternType = "up" | "down" | "upDown" | "downUp" | "random" | "randomOnce" | "randomWalk" | "alternateUp" | "alternateDown";
type StepInterval = "32n" | "16n" | "8n" | "4n" | "2n";
type WarpType = "random" | "wild" | "subtle";
type OctaveShift = -24 | -12 | 0 | 12 | 24;

function convertFFTtoUint8(fftData: Float32Array, out: Uint8Array) {
  for (let i = 0; i < fftData.length; i++) {
    const db = fftData[i];
    const normalized = Math.max(0, Math.min(1, (db + 140) / 140));
    out[i] = Math.round(normalized * 255);
  }
}

export default function ArpSynth() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const canvas1Ref = useRef<HTMLCanvasElement>(null);
  const canvas2Ref = useRef<HTMLCanvasElement>(null);

  const synthRef = useRef<Tone.PolySynth | Tone.DuoSynth | Tone.MetalSynth | null>(null);
  const patternRef = useRef<Tone.Pattern<string> | null>(null);
  const analyzerRef = useRef<Tone.Analyser | null>(null);
  const masterGainRef = useRef<Tone.Volume | null>(null);
  const reverbRef = useRef<Tone.Reverb | null>(null);
  const delayRef = useRef<Tone.FeedbackDelay | null>(null);
  const delayVolumeRef = useRef<Tone.Volume | null>(null);
  const distortionRef = useRef<Tone.Distortion | null>(null);
  const chorusRef = useRef<Tone.Chorus | null>(null);
  const phaserRef = useRef<Tone.Phaser | null>(null);
  const autoWahRef = useRef<Tone.AutoWah | null>(null);
  const vibratoRef = useRef<Tone.Vibrato | null>(null);
  const autoFilterRef = useRef<Tone.AutoFilter | null>(null);
  const bitCrusherRef = useRef<Tone.BitCrusher | null>(null);

  const animFrameRef = useRef<number | null>(null);
  const animFrame1Ref = useRef<number | null>(null);
  const animFrame2Ref = useRef<number | null>(null);
  const angleRef = useRef(0);
  const colorOffsetRef = useRef(0);
  const angle1Ref = useRef(0);
  const colorOffset1Ref = useRef(0);
  const angle2Ref = useRef(0);
  const colorOffset2Ref = useRef(0);
  const chordNotesRef = useRef<string[]>(["C4", "E4", "G4", "B4"]);

  const [isStarted, setIsStarted] = useState(false);
  const [isTransparent, setIsTransparent] = useState(false);
  const [showDonation, setShowDonation] = useState(false);
  const [isArpMuted, setIsArpMuted] = useState(false);
  const [warning, setWarning] = useState("");
  const [showVisControls, setShowVisControls] = useState(false);
  const [isVis0Running, setIsVis0Running] = useState(true);
  const [isVis1Running, setIsVis1Running] = useState(true);
  const [isVis2Running, setIsVis2Running] = useState(true);

  const [bpm, setBpm] = useState(120);
  const [chordInput, setChordInput] = useState("C4 E4 G4 B4");
  const [chordPreset, setChordPreset] = useState("");
  const [synthType, setSynthType] = useState<SynthType>("Synth");
  const [oscType, setOscType] = useState<OscType>("triangle");
  const [patternType, setPatternType] = useState<PatternType>("up");
  const [stepInterval, setStepInterval] = useState<StepInterval>("8n");
  const [octaveShift, setOctaveShift] = useState<OctaveShift>(0);
  const [warpType, setWarpType] = useState<WarpType>("random");

  const [spinSpeed, setSpinSpeed] = useState(1);
  const [spiralSpread, setSpiralSpread] = useState(4);
  const [shapeSizeFactor, setShapeSizeFactor] = useState(1);
  const [spinSpeed1, setSpinSpeed1] = useState(1);
  const [spiralSpread1, setSpiralSpread1] = useState(4);
  const [shapeSizeFactor1, setShapeSizeFactor1] = useState(1);
  const [spinSpeed2, setSpinSpeed2] = useState(1);
  const [spiralSpread2, setSpiralSpread2] = useState(4);
  const [shapeSizeFactor2, setShapeSizeFactor2] = useState(1);

  const [reverbWet, setReverbWet] = useState(0.2);
  const [delayOn, setDelayOn] = useState(true);
  const [delayTime, setDelayTime] = useState(0.3);
  const [delayFeedback, setDelayFeedback] = useState(0.5);
  const [delayWet, setDelayWet] = useState(0.5);
  const [delayVolume, setDelayVolume] = useState(-10);
  const [distOn, setDistOn] = useState(true);
  const [distAmount, setDistAmount] = useState(0.3);
  const [distWet, setDistWet] = useState(0.5);
  const [chorusOn, setChorusOn] = useState(true);
  const [chorusFreq, setChorusFreq] = useState(1.5);
  const [chorusDepth, setChorusDepth] = useState(0.7);
  const [chorusWet, setChorusWet] = useState(0.5);
  const [phaserOn, setPhaserOn] = useState(true);
  const [phaserFreq, setPhaserFreq] = useState(2);
  const [phaserOctaves, setPhaserOctaves] = useState(3);
  const [phaserWet, setPhaserWet] = useState(0.5);
  const [autoWahOn, setAutoWahOn] = useState(true);
  const [awBaseFreq, setAwBaseFreq] = useState(300);
  const [awOctaves, setAwOctaves] = useState(3);
  const [awWet, setAwWet] = useState(0.8);
  const [vibratoOn, setVibratoOn] = useState(true);
  const [vibratoFreq, setVibratoFreq] = useState(5);
  const [vibratoDepth, setVibratoDepth] = useState(0.1);
  const [vibratoWet, setVibratoWet] = useState(0.5);
  const [afOn, setAfOn] = useState(true);
  const [afFreq, setAfFreq] = useState(1);
  const [afDepth, setAfDepth] = useState(1);
  const [afWet, setAfWet] = useState(0.5);
  const [bcOn, setBcOn] = useState(true);
  const [bcBits, setBcBits] = useState(4);
  const [bcWet, setBcWet] = useState(0.5);

  const spinSpeedRef = useRef(1);
  const spiralSpreadRef = useRef(4);
  const shapeSizeRef = useRef(1);
  const spinSpeed1Ref = useRef(1);
  const spiralSpread1Ref = useRef(4);
  const shapeSize1Ref = useRef(1);
  const spinSpeed2Ref = useRef(2);
  const spiralSpread2Ref = useRef(4);
  const shapeSize2Ref = useRef(1);
  const isVis0Ref = useRef(true);
  const isVis1Ref = useRef(true);
  const isVis2Ref = useRef(true);

  function showWarn(msg: string) {
    setWarning(msg);
    setTimeout(() => setWarning(""), 3000);
  }

  function buildChain(synth: Tone.PolySynth | Tone.DuoSynth | Tone.MetalSynth) {
    const dist = distortionRef.current!;
    const chorus = chorusRef.current!;
    const phaser = phaserRef.current!;
    const aw = autoWahRef.current!;
    const vib = vibratoRef.current!;
    const af = autoFilterRef.current!;
    const bc = bitCrusherRef.current!;
    const delay = delayRef.current!;
    const dv = delayVolumeRef.current!;
    const rev = reverbRef.current!;
    const mg = masterGainRef.current!;
    const an = analyzerRef.current!;
    (synth as Tone.PolySynth).chain(dist, chorus, phaser, aw, vib, af, bc, delay, dv, rev, mg, an);
  }

  function createSynth(type: SynthType): Tone.PolySynth | Tone.DuoSynth | Tone.MetalSynth {
    if (synthRef.current) {
      try { synthRef.current.dispose(); } catch {}
    }
    let s: Tone.PolySynth | Tone.DuoSynth | Tone.MetalSynth;
    switch (type) {
      case "AMSynth": s = new Tone.PolySynth(Tone.AMSynth); break;
      case "FMSynth": s = new Tone.PolySynth(Tone.FMSynth); break;
      case "DuoSynth":
        s = new Tone.DuoSynth({ vibratoRate: 5, vibratoAmount: 0.2, harmonicity: 1.5 });
        break;
      case "MonoSynth": s = new Tone.PolySynth(Tone.MonoSynth); break;
      case "MembraneSynth": s = new Tone.PolySynth(Tone.MembraneSynth); break;
      case "MetalSynth":
        s = new Tone.MetalSynth({ harmonicity: 12, modulationIndex: 32, resonance: 4000, octaves: 1.5 });
        break;
      default:
        s = new Tone.PolySynth(Tone.Synth, {
          oscillator: { type: "triangle" },
          envelope: { attack: 0.01, decay: 0.1, sustain: 0.5, release: 0.2 }
        });
    }
    buildChain(s);
    return s;
  }

  useEffect(() => {
    const masterGain = new Tone.Volume(0).toDestination();
    const reverb = new Tone.Reverb({ decay: 2, wet: reverbWet });
    const delay = new Tone.FeedbackDelay({ delayTime: 0.3, feedback: 0.5, maxDelay: 60 });
    delay.wet.value = 0.5;
    const dv = new Tone.Volume(-10);
    const dist = new Tone.Distortion({ distortion: 0.3, oversample: "4x" });
    dist.wet.value = 0.5;
    const chorus = new Tone.Chorus({ frequency: 1.5, depth: 0.7, wet: 0.5 }).start();
    const phaser = new Tone.Phaser({ frequency: 2, octaves: 3, wet: 0.5 });
    const autoWah = new Tone.AutoWah({ baseFrequency: 300, octaves: 3, sensitivity: -55, wet: 0.8 });
    const vibrato = new Tone.Vibrato({ frequency: 5, depth: 0.1, wet: 0.5 });
    const autoFilter = new Tone.AutoFilter({ frequency: 1, type: "sine", depth: 1, wet: 0.5 }).start();
    const bitCrusher = new Tone.BitCrusher({ bits: 4, wet: 0.5 });
    const analyzer = new Tone.Analyser("fft", 256);

    masterGainRef.current = masterGain;
    reverbRef.current = reverb;
    delayRef.current = delay;
    delayVolumeRef.current = dv;
    distortionRef.current = dist;
    chorusRef.current = chorus;
    phaserRef.current = phaser;
    autoWahRef.current = autoWah;
    vibratoRef.current = vibrato;
    autoFilterRef.current = autoFilter;
    bitCrusherRef.current = bitCrusher;
    analyzerRef.current = analyzer;

    const synth = new Tone.PolySynth(Tone.Synth, {
      oscillator: { type: "triangle" },
      envelope: { attack: 0.01, decay: 0.1, sustain: 0.5, release: 0.2 }
    });
    (synth as Tone.PolySynth).chain(dist, chorus, phaser, autoWah, vibrato, autoFilter, bitCrusher, delay, dv, reverb, masterGain, analyzer);
    synthRef.current = synth;

    const pattern = new Tone.Pattern((time, note) => {
      synthRef.current?.triggerAttackRelease(note as string, "8n", time);
    }, ["C4", "E4", "G4", "B4"], "up" as any);
    pattern.interval = "8n";
    pattern.mute = true;
    pattern.loop = true;
    pattern.start(0);
    patternRef.current = pattern;

    Tone.getTransport().start();

    return () => {
      Tone.getTransport().stop();
      pattern.stop();
      pattern.dispose();
      try { synth.dispose(); } catch {}
      [masterGain, reverb, delay, dv, dist, chorus, phaser, autoWah, vibrato, autoFilter, bitCrusher, analyzer].forEach(n => {
        try { n.dispose(); } catch {}
      });
    };
  }, []);

  const drawFractal = useCallback(() => {
    if (!isVis0Ref.current) return;
    const canvas = canvasRef.current;
    const analyzer = analyzerRef.current;
    if (!canvas || !analyzer) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const fftData = analyzer.getValue() as Float32Array;
    const bufferLength = fftData.length;
    const dataArray = new Uint8Array(bufferLength);
    convertFFTtoUint8(fftData, dataArray);

    const avgAmp = dataArray.reduce((a, b) => a + b, 0) / bufferLength;
    const maxAmp = Math.max(...dataArray);
    const normMax = maxAmp / 255;

    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const spread = spiralSpreadRef.current;

    ctx.save();
    ctx.translate(cx, cy);

    const spiralBaseAngle = angleRef.current * (Math.PI / 180);
    const totalArms = spread;
    const isMirrored = true;
    const patType = "spiral";

    for (let j = 0; j < totalArms; j++) {
      for (let i = 0; i < bufferLength; i++) {
        const fraction = i / bufferLength;
        const amp = dataArray[i];
        let rad: number;
        if (patType === "spiral") {
          rad = fraction * 200 + (amp / 255) * 150;
        } else {
          rad = (amp / 255) * 200;
        }
        const sign = isMirrored ? -1 : 1;
        const shapeRotation = spiralBaseAngle + sign * (angleRef.current + i) * (Math.PI / 180);
        ctx.save();
        ctx.rotate(shapeRotation + (j * Math.PI * 2) / totalArms);
        const hue = (i + colorOffsetRef.current + amp * 2 + j * 18) % 360;
        const sat = 50 + (amp / 255) * 50;
        ctx.fillStyle = `hsl(${hue},${sat}%,50%)`;
        const rectSize = 10 * shapeSizeRef.current;
        ctx.fillRect(rad, rad * 0.01, rectSize, rectSize);
        ctx.restore();
      }
    }

    ctx.restore();

    const ampFactor = 0.2 + normMax * 1.0;
    angleRef.current += spinSpeedRef.current * ampFactor;
    colorOffsetRef.current += 0.9 + avgAmp / 255;

    animFrameRef.current = requestAnimationFrame(drawFractal);
  }, []);

  const drawVisualization1 = useCallback(() => {
    if (!isVis1Ref.current) return;
    const canvas = canvas1Ref.current;
    const analyzer = analyzerRef.current;
    if (!canvas || !analyzer) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const fftData = analyzer.getValue() as Float32Array;
    const bufferLength = fftData.length;
    const dataArray = new Uint8Array(bufferLength);
    convertFFTtoUint8(fftData, dataArray);

    const avgAmp = dataArray.reduce((a, b) => a + b, 0) / bufferLength;
    const maxAmp = Math.max(...dataArray);
    const normMax = maxAmp / 255;

    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    ctx.save();
    ctx.translate(cx, cy);

    const spread = spiralSpread1Ref.current;
    const baseAngle = angle1Ref.current * (Math.PI / 180);

    for (let j = 0; j < spread; j++) {
      for (let i = 0; i < bufferLength; i++) {
        const amp = dataArray[i];
        const rad = (i / bufferLength) * 250 + (amp / 255) * 100;
        ctx.save();
        ctx.rotate(baseAngle + (j * Math.PI * 2) / spread + i * 0.05);
        const hue = (i * 2 + colorOffset1Ref.current + j * 30) % 360;
        ctx.strokeStyle = `hsl(${hue}, 80%, 60%)`;
        ctx.lineWidth = 1.5 * shapeSize1Ref.current;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(rad, 0);
        ctx.stroke();
        ctx.restore();
      }
    }

    ctx.restore();

    const ampFactor = 0.1 + normMax * 0.8;
    angle1Ref.current += spinSpeed1Ref.current * ampFactor;
    colorOffset1Ref.current += 0.5 + avgAmp / 512;

    animFrame1Ref.current = requestAnimationFrame(drawVisualization1);
  }, []);

  const drawVisualization2 = useCallback(() => {
    if (!isVis2Ref.current) return;
    const canvas = canvas2Ref.current;
    const analyzer = analyzerRef.current;
    if (!canvas || !analyzer) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const fftData = analyzer.getValue() as Float32Array;
    const bufferLength = fftData.length;
    const dataArray = new Uint8Array(bufferLength);
    convertFFTtoUint8(fftData, dataArray);

    const avgAmp = dataArray.reduce((a, b) => a + b, 0) / bufferLength;
    const maxAmp = Math.max(...dataArray);
    const normMax = maxAmp / 255;

    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    ctx.save();
    ctx.translate(cx, cy);

    const spread = spiralSpread2Ref.current;
    const baseAngle = angle2Ref.current * (Math.PI / 180);
    const numRings = Math.floor(spread * 1.5);

    for (let ring = 0; ring < numRings; ring++) {
      const radius = (ring + 1) * 30 + (avgAmp / 255) * 40;
      const points = Math.floor(bufferLength / (numRings));
      ctx.beginPath();
      for (let i = 0; i <= points; i++) {
        const idx = Math.floor((i / points) * bufferLength);
        const amp = dataArray[idx] || 0;
        const angle = baseAngle + (i / points) * Math.PI * 2 + (ring * Math.PI) / numRings;
        const r = radius + (amp / 255) * 60 * shapeSize2Ref.current;
        const x = Math.cos(angle) * r;
        const y = Math.sin(angle) * r;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      const hue = (colorOffset2Ref.current + ring * 40) % 360;
      ctx.strokeStyle = `hsl(${hue}, 90%, 60%)`;
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }

    ctx.restore();

    const ampFactor = 0.15 + normMax * 0.9;
    angle2Ref.current += spinSpeed2Ref.current * ampFactor;
    colorOffset2Ref.current += 0.7 + avgAmp / 400;

    animFrame2Ref.current = requestAnimationFrame(drawVisualization2);
  }, []);

  function resizeAllCanvases() {
    [canvasRef, canvas1Ref, canvas2Ref].forEach(ref => {
      if (ref.current) {
        ref.current.width = window.innerWidth;
        ref.current.height = window.innerHeight;
      }
    });
  }

  useEffect(() => {
    resizeAllCanvases();
    window.addEventListener("resize", resizeAllCanvases);
    return () => window.removeEventListener("resize", resizeAllCanvases);
  }, []);

  async function handleStartStop() {
    if (!isStarted) {
      if (Tone.getContext().state !== "running") {
        await Tone.start();
      }
      Tone.getTransport().start();
      if (patternRef.current) patternRef.current.mute = false;
      isVis0Ref.current = true;
      isVis1Ref.current = true;
      isVis2Ref.current = true;
      setIsVis0Running(true);
      setIsVis1Running(true);
      setIsVis2Running(true);
      drawFractal();
      drawVisualization1();
      drawVisualization2();
      setIsStarted(true);
      setIsArpMuted(false);
    } else {
      Tone.getTransport().pause();
      if (patternRef.current) patternRef.current.mute = true;
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
      if (animFrame1Ref.current) cancelAnimationFrame(animFrame1Ref.current);
      if (animFrame2Ref.current) cancelAnimationFrame(animFrame2Ref.current);
      [canvasRef, canvas1Ref, canvas2Ref].forEach(ref => {
        const ctx = ref.current?.getContext("2d");
        if (ctx && ref.current) ctx.clearRect(0, 0, ref.current.width, ref.current.height);
      });
      setIsStarted(false);
    }
  }

  function handleToggleArp() {
    if (!isStarted) {
      showWarn("Please start the audio before toggling the arpeggiator.");
      return;
    }
    if (patternRef.current) {
      patternRef.current.mute = !patternRef.current.mute;
      setIsArpMuted(patternRef.current.mute);
    }
  }

  function handleSetBPM() {
    Tone.getTransport().bpm.rampTo(bpm, 0.5);
  }

  function handleSetChord() {
    const validRoots = ["A", "B", "C", "D", "E", "F", "G"];
    const validMods = ["#", "b"];
    const notes = chordInput.trim().split(/\s+/);
    const sanitized: string[] = [];
    const bad: string[] = [];
    notes.forEach(note => {
      const root = note.charAt(0).toUpperCase();
      const rest = note.slice(1);
      if (validRoots.includes(root)) {
        const mod = rest.charAt(0);
        const octMatch = rest.match(/\d+$/);
        const oct = octMatch ? octMatch[0] : "4";
        if (mod && validMods.includes(mod)) {
          sanitized.push(`${root}${mod}${oct}`);
        } else if (!mod || /\d/.test(mod)) {
          sanitized.push(`${root}${oct}`);
        } else {
          bad.push(note);
        }
      } else {
        bad.push(note);
      }
    });
    if (bad.length) showWarn(`Invalid notes ignored: ${bad.join(", ")}`);
    if (sanitized.length > 0) {
      chordNotesRef.current = sanitized;
      if (patternRef.current) (patternRef.current as any).values = sanitized;
    }
  }

  function handleChordPreset(val: string) {
    setChordPreset(val);
    if (val) {
      setChordInput(val);
      const notes = val.split(" ");
      chordNotesRef.current = notes;
      if (patternRef.current) (patternRef.current as any).values = notes;
    }
  }

  function handleRandomChord() {
    const roots = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
    const root = roots[Math.floor(Math.random() * roots.length)];
    const octave = 3 + Math.floor(Math.random() * 3);
    const isMinor = Math.random() < 0.5;
    const hasSeventh = Math.random() < 0.5;
    let intervals: number[];
    if (!isMinor) {
      intervals = [0, 4, 7];
      if (hasSeventh) intervals.push(Math.random() < 0.5 ? 11 : 10);
    } else {
      intervals = [0, 3, 7];
      if (hasSeventh) intervals.push(10);
    }
    const notes = intervals.map(i => {
      const idx = roots.indexOf(root) + i;
      return roots[idx % 12] + (octave + Math.floor(idx / 12));
    });
    const str = notes.join(" ");
    setChordInput(str);
    setChordPreset("");
    chordNotesRef.current = notes;
    if (patternRef.current) (patternRef.current as any).values = notes;
  }

  function handleSynthType(val: SynthType) {
    setSynthType(val);
    const newSynth = createSynth(val);
    synthRef.current = newSynth;
    if (patternRef.current) {
      patternRef.current.callback = (time: number, note: string) => {
        synthRef.current?.triggerAttackRelease(note, "8n", time);
      };
    }
  }

  function handleOscType(val: OscType) {
    setOscType(val);
    const s = synthRef.current;
    if (!s) return;
    if (s instanceof Tone.DuoSynth) {
      (s as any).voice0.oscillator.type = val;
      (s as any).voice1.oscillator.type = val;
    } else if (s instanceof Tone.MetalSynth) {
      // MetalSynth doesn't have direct osc type
    } else {
      (s as Tone.PolySynth).set({ oscillator: { type: val } });
    }
  }

  function handlePatternType(val: PatternType) {
    setPatternType(val);
    if (patternRef.current) (patternRef.current as any).pattern = val;
  }

  function handleStepInterval(val: StepInterval) {
    setStepInterval(val);
    if (patternRef.current) patternRef.current.interval = val;
  }

  function handleApplyOctaveShift() {
    const semitones = octaveShift;
    const notes = chordNotesRef.current;
    const shifted = shiftNotesBySemitones(notes, semitones);
    chordNotesRef.current = shifted;
    const str = shifted.join(" ");
    setChordInput(str);
    if (patternRef.current) (patternRef.current as any).values = shifted;
  }

  function shiftNotesBySemitones(notes: string[], semitones: number): string[] {
    const roots = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
    return notes.map(note => {
      const match = note.match(/^([A-G][#b]?)(\d+)$/);
      if (!match) return note;
      const noteName = match[1];
      const octave = parseInt(match[2]);
      let idx = roots.indexOf(noteName);
      if (idx === -1) return note;
      const totalSemitone = idx + octave * 12 + semitones;
      const newIdx = ((totalSemitone % 12) + 12) % 12;
      const newOctave = Math.floor(totalSemitone / 12);
      return roots[newIdx] + newOctave;
    });
  }

  function handleWarp() {
    const s = synthRef.current;
    if (!s) return;
    const oscTypes = ["sine", "triangle", "square", "sawtooth"];
    const randOsc = oscTypes[Math.floor(Math.random() * oscTypes.length)];
    let detune: number;
    if (warpType === "random") detune = (Math.random() - 0.5) * 400;
    else if (warpType === "wild") detune = (Math.random() - 0.5) * 1200;
    else detune = (Math.random() - 0.5) * 50;
    if (s instanceof Tone.PolySynth) {
      s.set({ oscillator: { type: randOsc as any }, detune });
    }
  }

  function handleReverbWet(v: number) {
    setReverbWet(v);
    if (reverbRef.current) reverbRef.current.wet.value = v;
  }

  function handleDelayOn(v: boolean) {
    setDelayOn(v);
    if (delayRef.current) delayRef.current.wet.value = v ? delayWet : 0;
  }
  function handleDelayTime(v: number) {
    setDelayTime(v);
    if (delayRef.current) delayRef.current.delayTime.value = v;
  }
  function handleDelayFeedback(v: number) {
    setDelayFeedback(v);
    if (delayRef.current) delayRef.current.feedback.value = v;
  }
  function handleDelayWet(v: number) {
    setDelayWet(v);
    if (delayRef.current && delayOn) delayRef.current.wet.value = v;
  }
  function handleDelayVolume(v: number) {
    setDelayVolume(v);
    if (delayVolumeRef.current) delayVolumeRef.current.volume.value = v;
  }
  function handleResetDelay() {
    const newDelay = new Tone.FeedbackDelay({ delayTime: 0.3, feedback: 0.5, maxDelay: 60 });
    newDelay.wet.value = 0.5;
    const old = delayRef.current;
    delayRef.current = newDelay;
    if (old) try { old.dispose(); } catch {}
    if (delayVolumeRef.current) delayVolumeRef.current.volume.value = -10;
    setDelayTime(0.3); setDelayFeedback(0.5); setDelayWet(0.5); setDelayVolume(-10);
    const s = synthRef.current;
    if (s) buildChain(s);
  }
  function handleDistOn(v: boolean) {
    setDistOn(v);
    if (distortionRef.current) distortionRef.current.wet.value = v ? distWet : 0;
  }
  function handleDistAmount(v: number) {
    setDistAmount(v);
    if (distortionRef.current) distortionRef.current.distortion = v;
  }
  function handleDistWet(v: number) {
    setDistWet(v);
    if (distortionRef.current && distOn) distortionRef.current.wet.value = v;
  }
  function handleChorusOn(v: boolean) {
    setChorusOn(v);
    if (chorusRef.current) chorusRef.current.wet.value = v ? chorusWet : 0;
  }
  function handleChorusFreq(v: number) {
    setChorusFreq(v);
    if (chorusRef.current) (chorusRef.current as any).frequency.value = v;
  }
  function handleChorusDepth(v: number) {
    setChorusDepth(v);
    if (chorusRef.current) (chorusRef.current as any).depth = v;
  }
  function handleChorusWet(v: number) {
    setChorusWet(v);
    if (chorusRef.current && chorusOn) chorusRef.current.wet.value = v;
  }
  function handlePhaserOn(v: boolean) {
    setPhaserOn(v);
    if (phaserRef.current) phaserRef.current.wet.value = v ? phaserWet : 0;
  }
  function handlePhaserFreq(v: number) {
    setPhaserFreq(v);
    if (phaserRef.current) (phaserRef.current as any).frequency.value = v;
  }
  function handlePhaserOctaves(v: number) {
    setPhaserOctaves(v);
    if (phaserRef.current) (phaserRef.current as any).octaves = v;
  }
  function handlePhaserWet(v: number) {
    setPhaserWet(v);
    if (phaserRef.current && phaserOn) phaserRef.current.wet.value = v;
  }
  function handleAutoWahOn(v: boolean) {
    setAutoWahOn(v);
    if (autoWahRef.current) autoWahRef.current.wet.value = v ? awWet : 0;
  }
  function handleAwBaseFreq(v: number) {
    setAwBaseFreq(v);
    if (autoWahRef.current) (autoWahRef.current as any).baseFrequency = v;
  }
  function handleAwOctaves(v: number) {
    setAwOctaves(v);
    if (autoWahRef.current) (autoWahRef.current as any).octaves = v;
  }
  function handleAwWet(v: number) {
    setAwWet(v);
    if (autoWahRef.current && autoWahOn) autoWahRef.current.wet.value = v;
  }
  function handleVibratoOn(v: boolean) {
    setVibratoOn(v);
    if (vibratoRef.current) vibratoRef.current.wet.rampTo(v ? vibratoWet : 0, 0.05);
  }
  function handleVibratoFreq(v: number) {
    setVibratoFreq(v);
    if (vibratoRef.current) (vibratoRef.current as any).frequency.rampTo(v, 0.05);
  }
  function handleVibratoDepth(v: number) {
    setVibratoDepth(v);
    if (vibratoRef.current) (vibratoRef.current as any).depth = v;
  }
  function handleVibratoWet(v: number) {
    setVibratoWet(v);
    if (vibratoRef.current && vibratoOn) vibratoRef.current.wet.rampTo(v, 0.05);
  }
  function handleAfOn(v: boolean) {
    setAfOn(v);
    if (autoFilterRef.current) autoFilterRef.current.wet.rampTo(v ? afWet : 0, 0.05);
  }
  function handleAfFreq(v: number) {
    setAfFreq(v);
    if (autoFilterRef.current) (autoFilterRef.current as any).frequency.rampTo(v, 0.05);
  }
  function handleAfDepth(v: number) {
    setAfDepth(v);
    if (autoFilterRef.current) (autoFilterRef.current as any).depth = v;
  }
  function handleAfWet(v: number) {
    setAfWet(v);
    if (autoFilterRef.current && afOn) autoFilterRef.current.wet.rampTo(v, 0.05);
  }
  function handleBcOn(v: boolean) {
    setBcOn(v);
    if (bitCrusherRef.current) bitCrusherRef.current.wet.value = v ? bcWet : 0;
  }
  function handleBcBits(v: number) {
    setBcBits(v);
    if (bitCrusherRef.current) (bitCrusherRef.current as any).bits = v;
  }
  function handleBcWet(v: number) {
    setBcWet(v);
    if (bitCrusherRef.current && bcOn) bitCrusherRef.current.wet.value = v;
  }

  function handleToggleVis0() {
    const next = !isVis0Running;
    setIsVis0Running(next);
    isVis0Ref.current = next;
    if (!next) {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
      const ctx = canvasRef.current?.getContext("2d");
      if (ctx && canvasRef.current) ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
    } else if (isStarted) {
      drawFractal();
    }
  }
  function handleToggleVis1() {
    const next = !isVis1Running;
    setIsVis1Running(next);
    isVis1Ref.current = next;
    if (!next) {
      if (animFrame1Ref.current) cancelAnimationFrame(animFrame1Ref.current);
      const ctx = canvas1Ref.current?.getContext("2d");
      if (ctx && canvas1Ref.current) ctx.clearRect(0, 0, canvas1Ref.current.width, canvas1Ref.current.height);
    } else if (isStarted) {
      drawVisualization1();
    }
  }
  function handleToggleVis2() {
    const next = !isVis2Running;
    setIsVis2Running(next);
    isVis2Ref.current = next;
    if (!next) {
      if (animFrame2Ref.current) cancelAnimationFrame(animFrame2Ref.current);
      const ctx = canvas2Ref.current?.getContext("2d");
      if (ctx && canvas2Ref.current) ctx.clearRect(0, 0, canvas2Ref.current.width, canvas2Ref.current.height);
    } else if (isStarted) {
      drawVisualization2();
    }
  }

  function updateSpinSpeed(v: number) {
    setSpinSpeed(v); spinSpeedRef.current = v;
  }
  function updateSpiralSpread(v: number) {
    setSpiralSpread(v); spiralSpreadRef.current = v;
  }
  function updateShapeSize(v: number) {
    setShapeSizeFactor(v); shapeSizeRef.current = v;
  }
  function updateSpinSpeed1(v: number) {
    setSpinSpeed1(v); spinSpeed1Ref.current = v;
  }
  function updateSpiralSpread1(v: number) {
    setSpiralSpread1(v); spiralSpread1Ref.current = v;
  }
  function updateShapeSize1(v: number) {
    setShapeSizeFactor1(v); shapeSize1Ref.current = v;
  }
  function updateSpinSpeed2(v: number) {
    setSpinSpeed2(v); spinSpeed2Ref.current = v;
  }
  function updateSpiralSpread2(v: number) {
    setSpiralSpread2(v); spiralSpread2Ref.current = v;
  }
  function updateShapeSize2(v: number) {
    setShapeSizeFactor2(v); shapeSize2Ref.current = v;
  }

  return (
    <div className="app-root">
      <canvas ref={canvasRef} className="vis-canvas" />
      <canvas ref={canvas1Ref} className="vis-canvas" />
      <canvas ref={canvas2Ref} className="vis-canvas" />

      <div className="ui-layer">
        <h1 className="app-title">Arp Synth Seq</h1>

        {warning && <div className="warning-msg">{warning}</div>}

        <div className="top-controls">
          <button
            className="btn-toggle"
            onClick={handleStartStop}
            style={{ backgroundColor: isStarted ? "#c0392b" : "#27ae60" }}
          >
            {isStarted ? "Stop Audio" : "Tap to Start Audio"}
          </button>
          <button
            className="btn-small"
            onClick={handleToggleArp}
            title="Toggle Arpeggiator"
          >
            {isArpMuted ? "▶ Arp" : "⏸ Arp"}
          </button>
          <button
            className="btn-small btn-vis-toggle"
            onClick={() => setShowVisControls(v => !v)}
          >
            {showVisControls ? "✖ Visuals" : "☰ Visuals"}
          </button>
          <button
            className={`btn-small btn-transparency ${isTransparent ? "btn-transparency--on" : ""}`}
            onClick={() => setIsTransparent(v => !v)}
            title="Toggle overlay transparency"
          >
            {isTransparent ? "◈ Opaque" : "◇ See-through"}
          </button>
          <button
            className="btn-small btn-donate"
            onClick={() => setShowDonation(true)}
            title="Support the project"
          >
            💛 Donate
          </button>
        </div>

        {showDonation && <DonationModal onClose={() => setShowDonation(false)} />}

        {showVisControls && (
          <div className={`panel vis-panel${isTransparent ? " panel--transparent" : ""}`}>
            <div className="vis-section">
              <h3>Fractal (Canvas 0)</h3>
              <SliderRow label="Spin Speed" min={0.05} max={10} step={0.05} value={spinSpeed} onChange={updateSpinSpeed} />
              <SliderRow label="Spiral Spread" min={1} max={12} step={1} value={spiralSpread} onChange={updateSpiralSpread} />
              <SliderRow label="Shape Size" min={0.1} max={5} step={0.1} value={shapeSizeFactor} onChange={updateShapeSize} />
              <button className="btn-small" onClick={handleToggleVis0}>{isVis0Running ? "Hide" : "Show"} Fractal</button>
            </div>
            <div className="vis-section">
              <h3>Radial Lines (Canvas 1)</h3>
              <SliderRow label="Spin Speed" min={0.05} max={10} step={0.05} value={spinSpeed1} onChange={updateSpinSpeed1} />
              <SliderRow label="Spiral Spread" min={1} max={12} step={1} value={spiralSpread1} onChange={updateSpiralSpread1} />
              <SliderRow label="Shape Size" min={0.1} max={5} step={0.1} value={shapeSizeFactor1} onChange={updateShapeSize1} />
              <button className="btn-small" onClick={handleToggleVis1}>{isVis1Running ? "Hide" : "Show"} Radial</button>
            </div>
            <div className="vis-section">
              <h3>Ring Waves (Canvas 2)</h3>
              <SliderRow label="Spin Speed" min={0.05} max={10} step={0.05} value={spinSpeed2} onChange={updateSpinSpeed2} />
              <SliderRow label="Spiral Spread" min={1} max={12} step={1} value={spiralSpread2} onChange={updateSpiralSpread2} />
              <SliderRow label="Shape Size" min={0.1} max={5} step={0.1} value={shapeSizeFactor2} onChange={updateShapeSize2} />
              <button className="btn-small" onClick={handleToggleVis2}>{isVis2Running ? "Hide" : "Show"} Rings</button>
            </div>
          </div>
        )}

        <div className={`panel main-panel${isTransparent ? " panel--transparent" : ""}`}>
          <div className="panel-columns">
            <div className="panel-col">
              <h3>Sequencer</h3>
              <div className="row">
                <label>BPM:</label>
                <input type="number" value={bpm} min={30} max={300} onChange={e => setBpm(Number(e.target.value))} className="input-small" />
                <button className="btn-small" onClick={handleSetBPM}>Set</button>
              </div>
              <div className="row">
                <label>Chord:</label>
                <input type="text" value={chordInput} onChange={e => setChordInput(e.target.value)} className="input-chord" title="Space-separated notes e.g. C4 E4 G4" />
                <button className="btn-small" onClick={handleSetChord}>Set</button>
              </div>
              <div className="row">
                <label>Preset:</label>
                <select value={chordPreset} onChange={e => handleChordPreset(e.target.value)} className="select-input">
                  {CHORD_PRESETS.map(p => <option key={p.label} value={p.value}>{p.label}</option>)}
                </select>
              </div>
              <div className="row">
                <button className="btn-small" onClick={handleRandomChord}>Random Chord</button>
              </div>
              <div className="row">
                <label>Pattern:</label>
                <select value={patternType} onChange={e => handlePatternType(e.target.value as PatternType)} className="select-input">
                  <option value="up">Up</option>
                  <option value="down">Down</option>
                  <option value="upDown">Up-Down</option>
                  <option value="downUp">Down-Up</option>
                  <option value="random">Random</option>
                  <option value="randomOnce">Random Once</option>
                  <option value="randomWalk">Random Walk</option>
                  <option value="alternateUp">Alternate Up</option>
                  <option value="alternateDown">Alternate Down</option>
                </select>
              </div>
              <div className="row">
                <label>Step Interval:</label>
                <select value={stepInterval} onChange={e => handleStepInterval(e.target.value as StepInterval)} className="select-input">
                  <option value="32n">32nd</option>
                  <option value="16n">16th</option>
                  <option value="8n">8th</option>
                  <option value="4n">Quarter</option>
                  <option value="2n">Half</option>
                </select>
              </div>
              <div className="row">
                <label>Synth Type:</label>
                <select value={synthType} onChange={e => handleSynthType(e.target.value as SynthType)} className="select-input">
                  <option value="Synth">Synth</option>
                  <option value="AMSynth">AMSynth</option>
                  <option value="FMSynth">FMSynth</option>
                  <option value="DuoSynth">DuoSynth</option>
                  <option value="MonoSynth">MonoSynth</option>
                  <option value="MembraneSynth">MembraneSynth</option>
                  <option value="MetalSynth">MetalSynth</option>
                </select>
              </div>
              <div className="row">
                <label>Osc Type:</label>
                <select value={oscType} onChange={e => handleOscType(e.target.value as OscType)} className="select-input">
                  <option value="sine">Sine</option>
                  <option value="triangle">Triangle</option>
                  <option value="square">Square</option>
                  <option value="sawtooth">Sawtooth</option>
                </select>
              </div>
              <div className="row">
                <label>Octave Shift:</label>
                <select value={octaveShift} onChange={e => setOctaveShift(Number(e.target.value) as OctaveShift)} className="select-input">
                  <option value={-24}>-2</option>
                  <option value={-12}>-1</option>
                  <option value={0}>0</option>
                  <option value={12}>+1</option>
                  <option value={24}>+2</option>
                </select>
                <button className="btn-small" onClick={handleApplyOctaveShift}>Apply</button>
              </div>
              <div className="row">
                <label>Warp Type:</label>
                <select value={warpType} onChange={e => setWarpType(e.target.value as WarpType)} className="select-input">
                  <option value="random">Random</option>
                  <option value="wild">Wild</option>
                  <option value="subtle">Subtle</option>
                </select>
                <button className="btn-small" onClick={handleWarp}>Warp!</button>
              </div>
            </div>

            <div className="panel-col">
              <h3>Effects</h3>
              <div className="fx-section">
                <h4>Reverb</h4>
                <SliderRow label="Wet" min={0} max={1} step={0.01} value={reverbWet} onChange={handleReverbWet} />
              </div>
              <div className="fx-section">
                <h4>Delay</h4>
                <div className="row"><label>On:</label><input type="checkbox" checked={delayOn} onChange={e => handleDelayOn(e.target.checked)} /></div>
                <SliderRow label="Time (s)" min={0} max={2} step={0.01} value={delayTime} onChange={handleDelayTime} />
                <SliderRow label="Feedback" min={0} max={0.95} step={0.01} value={delayFeedback} onChange={handleDelayFeedback} />
                <SliderRow label="Wet" min={0} max={1} step={0.01} value={delayWet} onChange={handleDelayWet} />
                <SliderRow label="Volume (dB)" min={-40} max={0} step={1} value={delayVolume} onChange={handleDelayVolume} />
                <button className="btn-small" onClick={handleResetDelay}>Reset Delay</button>
              </div>
              <div className="fx-section">
                <h4>Distortion</h4>
                <div className="row"><label>On:</label><input type="checkbox" checked={distOn} onChange={e => handleDistOn(e.target.checked)} /></div>
                <SliderRow label="Amount" min={0} max={1} step={0.01} value={distAmount} onChange={handleDistAmount} />
                <SliderRow label="Wet" min={0} max={1} step={0.01} value={distWet} onChange={handleDistWet} />
              </div>
              <div className="fx-section">
                <h4>Chorus</h4>
                <div className="row"><label>On:</label><input type="checkbox" checked={chorusOn} onChange={e => handleChorusOn(e.target.checked)} /></div>
                <SliderRow label="Freq (Hz)" min={0.1} max={10} step={0.1} value={chorusFreq} onChange={handleChorusFreq} />
                <SliderRow label="Depth" min={0} max={1} step={0.01} value={chorusDepth} onChange={handleChorusDepth} />
                <SliderRow label="Wet" min={0} max={1} step={0.01} value={chorusWet} onChange={handleChorusWet} />
              </div>
            </div>

            <div className="panel-col">
              <h3>More FX</h3>
              <div className="fx-section">
                <h4>Phaser</h4>
                <div className="row"><label>On:</label><input type="checkbox" checked={phaserOn} onChange={e => handlePhaserOn(e.target.checked)} /></div>
                <SliderRow label="Freq (Hz)" min={0.1} max={10} step={0.1} value={phaserFreq} onChange={handlePhaserFreq} />
                <SliderRow label="Octaves" min={1} max={6} step={1} value={phaserOctaves} onChange={handlePhaserOctaves} />
                <SliderRow label="Wet" min={0} max={1} step={0.01} value={phaserWet} onChange={handlePhaserWet} />
              </div>
              <div className="fx-section">
                <h4>AutoWah</h4>
                <div className="row"><label>On:</label><input type="checkbox" checked={autoWahOn} onChange={e => handleAutoWahOn(e.target.checked)} /></div>
                <SliderRow label="Base Freq" min={100} max={1000} step={10} value={awBaseFreq} onChange={handleAwBaseFreq} />
                <SliderRow label="Octaves" min={1} max={6} step={1} value={awOctaves} onChange={handleAwOctaves} />
                <SliderRow label="Wet" min={0} max={1} step={0.01} value={awWet} onChange={handleAwWet} />
              </div>
              <div className="fx-section">
                <h4>Vibrato</h4>
                <div className="row"><label>On:</label><input type="checkbox" checked={vibratoOn} onChange={e => handleVibratoOn(e.target.checked)} /></div>
                <SliderRow label="Freq (Hz)" min={0.1} max={20} step={0.1} value={vibratoFreq} onChange={handleVibratoFreq} />
                <SliderRow label="Depth" min={0} max={1} step={0.01} value={vibratoDepth} onChange={handleVibratoDepth} />
                <SliderRow label="Wet" min={0} max={1} step={0.01} value={vibratoWet} onChange={handleVibratoWet} />
              </div>
              <div className="fx-section">
                <h4>Auto Filter</h4>
                <div className="row"><label>On:</label><input type="checkbox" checked={afOn} onChange={e => handleAfOn(e.target.checked)} /></div>
                <SliderRow label="Freq (Hz)" min={0.1} max={10} step={0.1} value={afFreq} onChange={handleAfFreq} />
                <SliderRow label="Depth" min={0} max={1} step={0.01} value={afDepth} onChange={handleAfDepth} />
                <SliderRow label="Wet" min={0} max={1} step={0.01} value={afWet} onChange={handleAfWet} />
              </div>
              <div className="fx-section">
                <h4>Bit Crusher</h4>
                <div className="row"><label>On:</label><input type="checkbox" checked={bcOn} onChange={e => handleBcOn(e.target.checked)} /></div>
                <SliderRow label="Bits" min={1} max={8} step={1} value={bcBits} onChange={handleBcBits} />
                <SliderRow label="Wet" min={0} max={1} step={0.01} value={bcWet} onChange={handleBcWet} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SliderRow({ label, min, max, step, value, onChange }: {
  label: string; min: number; max: number; step: number; value: number; onChange: (v: number) => void;
}) {
  return (
    <div className="row">
      <label>{label}:</label>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={e => onChange(Number(e.target.value))}
        className="slider"
      />
      <span className="slider-val">{value}</span>
    </div>
  );
}
