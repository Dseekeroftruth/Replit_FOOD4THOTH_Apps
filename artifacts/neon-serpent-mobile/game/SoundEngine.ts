import { Platform } from 'react-native';
import * as FileSystem from 'expo-file-system/legacy';
import { createAudioPlayer, setAudioModeAsync } from 'expo-audio';
import { useSettingsStore } from './settingsStore';

function isSoundEnabled(): boolean {
  return useSettingsStore.getState().soundEnabled;
}

// ─── Web Audio API (browser) ──────────────────────────────────────────────────

let _audioCtx: AudioContext | null = null;

function getWebCtx(): AudioContext {
  if (!_audioCtx) {
    const AC = (window as any).AudioContext ?? (window as any).webkitAudioContext;
    _audioCtx = new AC() as AudioContext;
  }
  if (_audioCtx!.state === 'suspended') _audioCtx!.resume();
  return _audioCtx!;
}

// ─── Base64 encoder ───────────────────────────────────────────────────────────

function b64(bytes: Uint8Array): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
  let out = '';
  const len = bytes.length;
  for (let i = 0; i < len; i += 3) {
    const b0 = bytes[i], b1 = i + 1 < len ? bytes[i + 1] : 0, b2 = i + 2 < len ? bytes[i + 2] : 0;
    out += chars[b0 >> 2] + chars[((b0 & 3) << 4) | (b1 >> 4)];
    out += i + 1 < len ? chars[((b1 & 15) << 2) | (b2 >> 6)] : '=';
    out += i + 2 < len ? chars[b2 & 63] : '=';
  }
  return out;
}

function writeWAVHeader(dv: DataView, n: number, SR: number) {
  const ws = (off: number, s: string) => { for (let i = 0; i < s.length; i++) dv.setUint8(off + i, s.charCodeAt(i)); };
  ws(0, 'RIFF'); dv.setUint32(4, 36 + n * 2, true);
  ws(8, 'WAVE'); ws(12, 'fmt ');
  dv.setUint32(16, 16, true); dv.setUint16(20, 1, true); dv.setUint16(22, 1, true);
  dv.setUint32(24, SR, true); dv.setUint32(28, SR * 2, true);
  dv.setUint16(32, 2, true); dv.setUint16(34, 16, true);
  ws(36, 'data'); dv.setUint32(40, n * 2, true);
}

type Wave = 'sine' | 'triangle' | 'square' | 'sawtooth';

// ─── Single-frequency WAV ─────────────────────────────────────────────────────

function makeWAV(freq: number, dur: number, shape: Wave, vol: number): string {
  const SR = 22050;
  const n = Math.max(1, Math.floor(SR * dur));
  const buf = new ArrayBuffer(44 + n * 2);
  const dv = new DataView(buf);
  writeWAVHeader(dv, n, SR);
  const atkEnd = 0.008, decEnd = 0.04, sus = 0.55, relSt = dur * 0.72;
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    let env: number;
    if      (t < atkEnd) env = t / atkEnd;
    else if (t < decEnd) env = 1 - (1 - sus) * ((t - atkEnd) / (decEnd - atkEnd));
    else if (t < relSt)  env = sus;
    else                 env = Math.max(0, sus * (1 - (t - relSt) / (dur - relSt)));
    const ph = (freq * t) % 1;
    let raw: number;
    if      (shape === 'sine')     raw = Math.sin(2 * Math.PI * freq * t);
    else if (shape === 'triangle') raw = 4 * Math.abs(ph - 0.5) - 1;
    else if (shape === 'sawtooth') raw = 2 * ph - 1;
    else                           raw = ph < 0.5 ? 1 : -1;
    dv.setInt16(44 + i * 2, Math.round(raw * env * vol * 32767), true);
  }
  return b64(new Uint8Array(buf));
}

// ─── Frequency-sweep WAV (chirp) ──────────────────────────────────────────────

function makeSweepWAV(f0: number, f1: number, dur: number, shape: Wave, vol: number): string {
  const SR = 22050;
  const n = Math.max(1, Math.floor(SR * dur));
  const buf = new ArrayBuffer(44 + n * 2);
  const dv = new DataView(buf);
  writeWAVHeader(dv, n, SR);
  let phase = 0;
  for (let i = 0; i < n; i++) {
    const progress = i / n;
    const freq = f0 + (f1 - f0) * progress;
    phase = (phase + freq / SR) % 1;
    const t = i / SR;
    const env = t < 0.01
      ? t / 0.01
      : Math.max(0, 1 - ((t - 0.01) / (dur - 0.01)) * 0.9);
    let raw: number;
    if      (shape === 'sine')     raw = Math.sin(2 * Math.PI * phase);
    else if (shape === 'triangle') raw = 4 * Math.abs(phase - 0.5) - 1;
    else if (shape === 'sawtooth') raw = 2 * phase - 1;
    else                           raw = phase < 0.5 ? 1 : -1;
    dv.setInt16(44 + i * 2, Math.round(raw * env * vol * 32767), true);
  }
  return b64(new Uint8Array(buf));
}

// ─── White-noise WAV ──────────────────────────────────────────────────────────

function makeNoiseWAV(dur: number, vol: number): string {
  const SR = 22050;
  const n = Math.max(1, Math.floor(SR * dur));
  const buf = new ArrayBuffer(44 + n * 2);
  const dv = new DataView(buf);
  writeWAVHeader(dv, n, SR);
  let lpState = 0;
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const noise = Math.random() * 2 - 1;
    lpState = lpState * 0.7 + noise * 0.3;
    const env = t < 0.005 ? t / 0.005 : Math.max(0, 1 - (t / dur) * 1.1);
    dv.setInt16(44 + i * 2, Math.round(lpState * env * vol * 32767), true);
  }
  return b64(new Uint8Array(buf));
}

// ─── Drone WAV (layered, slow tremolo) ───────────────────────────────────────

function makeDroneWAV(baseFreq: number, dur: number, vol: number): string {
  const SR = 22050;
  const n = Math.max(1, Math.floor(SR * dur));
  const buf = new ArrayBuffer(44 + n * 2);
  const dv = new DataView(buf);
  writeWAVHeader(dv, n, SR);
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const lfo = 0.5 + 0.5 * Math.sin(2 * Math.PI * 0.3 * t);
    const fadeIn  = Math.min(1, t / 0.8);
    const fadeOut = Math.min(1, (dur - t) / 0.8);
    const env = fadeIn * fadeOut * (0.6 + 0.4 * lfo);
    const raw =
      Math.sin(2 * Math.PI * baseFreq * t) * 0.5 +
      Math.sin(2 * Math.PI * baseFreq * 1.5 * t) * 0.25 +
      Math.sin(2 * Math.PI * baseFreq * 0.5 * t) * 0.25;
    dv.setInt16(44 + i * 2, Math.round(raw * env * vol * 32767), true);
  }
  return b64(new Uint8Array(buf));
}

// ─── Native audio init ────────────────────────────────────────────────────────

let _nativeInit = false;
const _wavPaths: Record<string, string> = {};

async function ensureAudioMode() {
  if (_nativeInit) return;
  try {
    await setAudioModeAsync({
      playsInSilentMode: true,
      interruptionMode: 'mixWithOthers',
      allowsRecording: false,
      shouldPlayInBackground: false,
    } as any);
    _nativeInit = true;
  } catch (e) {
    console.warn('[SoundEngine] setAudioMode failed:', e);
    _nativeInit = true;
  }
}

export async function initAudio(): Promise<void> {
  if (Platform.OS === 'web') return;
  await ensureAudioMode();
}

async function playNativeB64(key: string, data: string, vol: number) {
  await ensureAudioMode();
  let path = _wavPaths[key];
  if (!path) {
    path = `${FileSystem.cacheDirectory}snd_${key}.wav`;
    await FileSystem.writeAsStringAsync(path, data, { encoding: 'base64' as any });
    _wavPaths[key] = path;
  }
  try {
    const player = createAudioPlayer({ uri: path });
    player.volume = vol;
    player.play();
    setTimeout(() => { try { player.remove(); } catch (_) {} }, 3000);
  } catch (e) {
    console.warn('[SoundEngine] playNativeB64 error:', e);
  }
}

async function playNative(freq: number, dur: number, shape: Wave, vol: number) {
  const key = `${Math.round(freq)}_${Math.round(dur * 1000)}_${shape}`;
  await playNativeB64(key, makeWAV(freq, dur, shape, vol), vol);
}

async function playSweepNative(f0: number, f1: number, dur: number, shape: Wave, vol: number) {
  const key = `sweep_${Math.round(f0)}_${Math.round(f1)}_${Math.round(dur * 1000)}_${shape}`;
  await playNativeB64(key, makeSweepWAV(f0, f1, dur, shape, vol), vol);
}

async function playNoiseNative(dur: number, vol: number) {
  const key = `noise_${Math.round(dur * 1000)}_${Math.round(vol * 100)}`;
  await playNativeB64(key, makeNoiseWAV(dur, vol), vol);
}

// ─── Public API ───────────────────────────────────────────────────────────────

export async function playTone(
  frequency: number,
  duration = 0.28,
  shape: Wave = 'sine',
  volume = 0.38,
  force = false,
) {
  if (!force && !isSoundEnabled()) return;
  if (frequency <= 0) return;
  try {
    if (Platform.OS === 'web') {
      const ctx = getWebCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain); gain.connect(ctx.destination);
      osc.type = shape === 'sawtooth' ? 'sawtooth' : shape as OscillatorType;
      osc.frequency.setValueAtTime(frequency, ctx.currentTime);
      gain.gain.setValueAtTime(volume, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.0001, ctx.currentTime + duration);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + duration);
    } else {
      await playNative(frequency, duration, shape, volume);
    }
  } catch (e) {
    console.warn('[SoundEngine] playTone error:', e);
  }
}

// ─── Tick — typewriter sync ───────────────────────────────────────────────────

export function playTick() {
  if (!isSoundEnabled()) return;
  const freq = 1200 + Math.random() * 400;
  try {
    if (Platform.OS === 'web') {
      const ctx = getWebCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain); gain.connect(ctx.destination);
      osc.type = 'square';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(0.12, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.0001, ctx.currentTime + 0.04);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.04);
    } else {
      playNative(freq, 0.04, 'square', 0.18).catch(() => {});
    }
  } catch (e) {}
}

// ─── Bloop — UI choice interaction ───────────────────────────────────────────

export function playBloop() {
  if (!isSoundEnabled()) return;
  try {
    if (Platform.OS === 'web') {
      const ctx = getWebCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain); gain.connect(ctx.destination);
      osc.type = 'square';
      osc.frequency.setValueAtTime(350, ctx.currentTime);
      osc.frequency.linearRampToValueAtTime(750, ctx.currentTime + 0.14);
      gain.gain.setValueAtTime(0.22, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.0001, ctx.currentTime + 0.16);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.16);
    } else {
      playSweepNative(350, 750, 0.14, 'square', 0.25).catch(() => {});
    }
  } catch (e) {}
}

// ─── Glitch — digital interference ───────────────────────────────────────────

export function playGlitch() {
  if (!isSoundEnabled()) return;
  try {
    if (Platform.OS === 'web') {
      const ctx = getWebCtx();
      const bufSize = Math.floor(ctx.sampleRate * 0.12);
      const noiseBuffer = ctx.createBuffer(1, bufSize, ctx.sampleRate);
      const data = noiseBuffer.getChannelData(0);
      for (let i = 0; i < bufSize; i++) data[i] = Math.random() * 2 - 1;
      const source = ctx.createBufferSource();
      source.buffer = noiseBuffer;
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 1800;
      filter.Q.value = 3;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.28, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.0001, ctx.currentTime + 0.12);
      source.connect(filter); filter.connect(gain); gain.connect(ctx.destination);
      source.start(ctx.currentTime);
      source.stop(ctx.currentTime + 0.12);
    } else {
      playNoiseNative(0.10, 0.30).catch(() => {});
    }
  } catch (e) {}
}

// ─── Item pickup — 4-note ascending arpeggio ─────────────────────────────────

export function playItemPickup() {
  if (!isSoundEnabled()) return;
  const notes = [261.63, 329.63, 392.00, 523.25];
  try {
    if (Platform.OS === 'web') {
      const ctx = getWebCtx();
      notes.forEach((freq, i) => {
        const t = ctx.currentTime + i * 0.09;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain); gain.connect(ctx.destination);
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, t);
        gain.gain.setValueAtTime(0.28, t);
        gain.gain.linearRampToValueAtTime(0.0001, t + 0.18);
        osc.start(t);
        osc.stop(t + 0.18);
      });
    } else {
      notes.forEach((freq, i) => {
        setTimeout(() => playNative(freq, 0.16, 'triangle', 0.30).catch(() => {}), i * 90);
      });
    }
  } catch (e) {}
}

// ─── Zone transition — descending whoosh ─────────────────────────────────────

export function playZoneTransition() {
  if (!isSoundEnabled()) return;
  try {
    if (Platform.OS === 'web') {
      const ctx = getWebCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain); gain.connect(ctx.destination);
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(700, ctx.currentTime);
      osc.frequency.linearRampToValueAtTime(120, ctx.currentTime + 0.5);
      gain.gain.setValueAtTime(0.30, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.0001, ctx.currentTime + 0.5);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.5);
    } else {
      playSweepNative(700, 120, 0.5, 'sawtooth', 0.30).catch(() => {});
    }
  } catch (e) {}
}

// ─── Zone drone — ambient background ─────────────────────────────────────────

const DRONE_FREQS: Record<string, number> = {
  'cosmic-bus-stop': 80,
  'neon-desert':     65,
  'dream-mall':      90,
  'space-tv':        55,
  'ritual-arcade':   110,
  'solarpunk-garden':70,
  'motel-corridor':  75,
  'memory-swamp':    50,
  'digital-temple':  100,
  'cosmic-diner':    85,
};

let _droneTimer: ReturnType<typeof setInterval> | null = null;
let _droneWebNode: { osc: OscillatorNode; gain: GainNode; lfo: OscillatorNode } | null = null;

export function startDrone(zoneId: string) {
  if (!isSoundEnabled()) return;
  stopDrone();
  const baseFreq = DRONE_FREQS[zoneId] ?? 80;
  try {
    if (Platform.OS === 'web') {
      const ctx = getWebCtx();
      const osc = ctx.createOscillator();
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(baseFreq, ctx.currentTime);
      lfo.type = 'sine';
      lfo.frequency.setValueAtTime(0.3, ctx.currentTime);
      lfoGain.gain.setValueAtTime(4, ctx.currentTime);
      lfo.connect(lfoGain); lfoGain.connect(osc.frequency);
      gain.gain.setValueAtTime(0.0001, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.12, ctx.currentTime + 1.5);
      osc.connect(gain); gain.connect(ctx.destination);
      lfo.start(ctx.currentTime); osc.start(ctx.currentTime);
      _droneWebNode = { osc, gain, lfo };
    } else {
      const DRONE_DURATION = 3.5;
      const playDroneChunk = () => {
        const key = `drone_${Math.round(baseFreq)}_${Math.round(DRONE_DURATION * 1000)}`;
        playNativeB64(key, makeDroneWAV(baseFreq, DRONE_DURATION, 0.14), 0.14).catch(() => {});
      };
      playDroneChunk();
      _droneTimer = setInterval(playDroneChunk, (DRONE_DURATION - 0.8) * 1000);
    }
  } catch (e) {}
}

export function stopDrone() {
  if (_droneTimer) { clearInterval(_droneTimer); _droneTimer = null; }
  if (_droneWebNode) {
    try {
      const ctx = getWebCtx();
      _droneWebNode.gain.gain.linearRampToValueAtTime(0.0001, ctx.currentTime + 1.0);
      const { osc, lfo } = _droneWebNode;
      setTimeout(() => { try { osc.stop(); lfo.stop(); } catch (e) {} }, 1100);
    } catch (e) {}
    _droneWebNode = null;
  }
}

// ─── Note frequency table ─────────────────────────────────────────────────────

export const FREQ: Record<string, number> = {
  'C4': 261.63, 'D4': 293.66, 'E4': 329.63, 'F4': 349.23,
  'G4': 392.00, 'A4': 440.00, 'B4': 493.88, 'C5': 523.25,
  'F3': 174.61, 'A3': 220.00, 'Charp': 261.63, 'Eharp': 329.63, 'Gharp': 392.00, 'Bharp': 493.88,
  'MC': 261.63, 'ME': 329.63, 'MG': 392.00, 'MB': 493.88,
  'OM': 110, 'RE': 165, 'MI': 220, 'FA': 277, 'SOL': 330, 'LA': 440,
  'GOLD': 523, 'VIOLET': 587, 'GREEN': 659, 'CYAN': 698, 'EMBER': 784,
  'PO0': 330, 'PO1': 440, 'PO2': 220, 'PO3': 550,
  'P0':  130, 'P1':  146, 'P2':  165, 'P3':  175,
  'P4':  196, 'P5':  220, 'P6':  247, 'P7':  261,
  'P8':  294, 'P9':  330, 'P10': 349, 'P11': 392,
  'P12': 440, 'P13': 494, 'P14': 523, 'P15': 587,
  'SWAMP': 70, 'FOGHIT': 180, 'MTAP': 380, 'DPULSE': 50,
  'MEM_0': 261, 'MEM_1': 329, 'MEM_2': 392, 'MEM_3': 523,
  'SUCCESS': 880, 'WIN2': 1046, 'ERROR': 150, 'TICK': 1400, 'CLICK': 440,
  'JBX': 220,
};

export function playNote(name: string, dur?: number, shape?: Wave) {
  const freq = FREQ[name] ?? 440;
  const isPerc = freq < 100;
  return playTone(freq, dur ?? (isPerc ? 0.18 : 0.28), shape ?? (isPerc ? 'triangle' : 'sine'));
}

export function playSuccess() {
  if (!isSoundEnabled()) return;
  playTone(FREQ.SUCCESS, 0.18, 'sine', 0.38)
    .then(() => setTimeout(() => playTone(FREQ.WIN2, 0.28, 'sine', 0.35), 190));
}

export function playError() {
  if (!isSoundEnabled()) return;
  playTone(FREQ.ERROR, 0.18, 'square', 0.30);
}

// ─── Music variants — bypass mute toggle (instrument minigames always sound) ──

export const playToneMusic = (freq: number, dur = 0.28, shape: Wave = 'sine', vol = 0.38) =>
  playTone(freq, dur, shape, vol, true);

export function playNoteMusic(name: string, dur?: number, shape?: Wave) {
  const freq = FREQ[name] ?? 440;
  const isPerc = freq < 100;
  return playTone(freq, dur ?? (isPerc ? 0.18 : 0.28), shape ?? (isPerc ? 'triangle' : 'sine'), 0.38, true);
}

export function playSuccessMusic() {
  playTone(FREQ.SUCCESS, 0.18, 'sine', 0.38, true)
    .then(() => setTimeout(() => playTone(FREQ.WIN2, 0.28, 'sine', 0.35, true), 190));
}

export function playErrorMusic() {
  playTone(FREQ.ERROR, 0.18, 'square', 0.30, true);
}
