let audioCtx: AudioContext | null = null;
let masterGain: GainNode | null = null;
let currentDrone: OscillatorNode | null = null;
let currentLfo: OscillatorNode | null = null;

let soundEnabled = localStorage.getItem('nss_sound') !== 'false';

export const setSoundEnabled = (v: boolean) => { soundEnabled = v; };

export const initAudio = () => {
  soundEnabled = localStorage.getItem('nss_sound') !== 'false';
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
    masterGain = audioCtx.createGain();
    masterGain.gain.value = 0.28;
    masterGain.connect(audioCtx.destination);
  }
  if (audioCtx.state === 'suspended') audioCtx.resume();
};

// Zone drone personalities — each zone has a unique character
const ZONE_DRONES: Record<string, { freq: number; type: OscillatorType; filterFreq: number; lfoRate: number; lfoDepth: number }> = {
  "cosmic-bus-stop":  { freq: 55,    type: 'sawtooth',  filterFreq: 180, lfoRate: 0.08, lfoDepth: 80  },
  "neon-desert":      { freq: 73.42, type: 'sawtooth',  filterFreq: 250, lfoRate: 0.05, lfoDepth: 120 },
  "dream-mall":       { freq: 65.41, type: 'square',    filterFreq: 220, lfoRate: 0.12, lfoDepth: 100 },
  "space-tv":         { freq: 43.65, type: 'sawtooth',  filterFreq: 160, lfoRate: 0.15, lfoDepth: 60  },
  "ritual-arcade":    { freq: 82.41, type: 'square',    filterFreq: 300, lfoRate: 0.2,  lfoDepth: 150 },
  "solarpunk-garden": { freq: 87.31, type: 'sine',      filterFreq: 400, lfoRate: 0.06, lfoDepth: 80  },
  "motel-corridor":   { freq: 61.74, type: 'sawtooth',  filterFreq: 170, lfoRate: 0.07, lfoDepth: 70  },
  "memory-swamp":     { freq: 69.30, type: 'sawtooth',  filterFreq: 140, lfoRate: 0.04, lfoDepth: 50  },
  "digital-temple":   { freq: 110.0, type: 'sine',      filterFreq: 600, lfoRate: 0.1,  lfoDepth: 200 },
  "cosmic-diner":     { freq: 55,    type: 'triangle',  filterFreq: 300, lfoRate: 0.09, lfoDepth: 90  },
};

export const playDrone = (zoneId: string) => {
  if (!audioCtx || !masterGain) return;

  // Fade out current drone
  if (currentDrone) {
    try { currentDrone.stop(); currentDrone.disconnect(); } catch {}
    currentDrone = null;
  }
  if (currentLfo) {
    try { currentLfo.stop(); currentLfo.disconnect(); } catch {}
    currentLfo = null;
  }

  if (!soundEnabled) return;

  const config = ZONE_DRONES[zoneId] || ZONE_DRONES['cosmic-bus-stop'];

  // Create filter
  const filter = audioCtx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(config.filterFreq, audioCtx.currentTime);
  filter.Q.value = 2;

  // LFO for filter sweep
  const lfo = audioCtx.createOscillator();
  lfo.type = 'sine';
  lfo.frequency.value = config.lfoRate;
  const lfoGain = audioCtx.createGain();
  lfoGain.gain.value = config.lfoDepth;
  lfo.connect(lfoGain);
  lfoGain.connect(filter.frequency);
  lfo.start();
  currentLfo = lfo;

  // Main drone
  const osc = audioCtx.createOscillator();
  osc.type = config.type;
  osc.frequency.setValueAtTime(config.freq, audioCtx.currentTime);

  // Sub bass
  const sub = audioCtx.createOscillator();
  sub.type = 'sine';
  sub.frequency.setValueAtTime(config.freq / 2, audioCtx.currentTime);
  const subGain = audioCtx.createGain();
  subGain.gain.value = 0.4;
  sub.connect(subGain);
  subGain.connect(filter);

  // Drone gain with fade in
  const droneGain = audioCtx.createGain();
  droneGain.gain.setValueAtTime(0, audioCtx.currentTime);
  droneGain.gain.linearRampToValueAtTime(0.6, audioCtx.currentTime + 2);

  osc.connect(droneGain);
  droneGain.connect(filter);
  filter.connect(masterGain);
  sub.connect(masterGain);

  osc.start();
  sub.start();
  currentDrone = osc;
};

// UI: short upward bloop
export const playBloop = () => {
  if (!audioCtx || !masterGain || !soundEnabled) return;
  const osc = audioCtx.createOscillator();
  osc.type = 'square';
  osc.frequency.setValueAtTime(440, audioCtx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(880, audioCtx.currentTime + 0.08);
  const gain = audioCtx.createGain();
  gain.gain.setValueAtTime(0.2, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.12);
  osc.connect(gain); gain.connect(masterGain);
  osc.start(); osc.stop(audioCtx.currentTime + 0.12);
};

// Item pickup: magical ascending arpeggio
export const playItemPickup = () => {
  if (!audioCtx || !masterGain || !soundEnabled) return;
  const notes = [523.25, 659.25, 783.99, 1046.5]; // C5 E5 G5 C6
  notes.forEach((freq, i) => {
    const osc = audioCtx!.createOscillator();
    osc.type = 'sine';
    osc.frequency.value = freq;
    const gain = audioCtx!.createGain();
    const t = audioCtx!.currentTime + i * 0.08;
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(0.25, t + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.3);
    osc.connect(gain); gain.connect(masterGain!);
    osc.start(t); osc.stop(t + 0.32);
  });
};

// Navigation: zone transition whoosh
export const playZoneTransition = () => {
  if (!audioCtx || !masterGain || !soundEnabled) return;
  const osc = audioCtx.createOscillator();
  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(200, audioCtx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(40, audioCtx.currentTime + 0.6);
  const gain = audioCtx.createGain();
  gain.gain.setValueAtTime(0.3, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.6);
  const filter = audioCtx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(1000, audioCtx.currentTime);
  filter.frequency.exponentialRampToValueAtTime(100, audioCtx.currentTime + 0.6);
  osc.connect(filter); filter.connect(gain); gain.connect(masterGain);
  osc.start(); osc.stop(audioCtx.currentTime + 0.65);
};

// Glitch noise burst
export const playGlitch = () => {
  if (!audioCtx || !masterGain || !soundEnabled) return;
  const bufferSize = Math.floor(audioCtx.sampleRate * 0.15);
  const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
  }
  const noise = audioCtx.createBufferSource();
  noise.buffer = buffer;
  const filter = audioCtx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.value = 1200;
  filter.Q.value = 3;
  const gain = audioCtx.createGain();
  gain.gain.value = 0.4;
  noise.connect(filter); filter.connect(gain); gain.connect(masterGain);
  noise.start();
};

// Dialogue: subtle text tick
export const playTick = () => {
  if (!audioCtx || !masterGain || !soundEnabled) return;
  const osc = audioCtx.createOscillator();
  osc.type = 'square';
  osc.frequency.value = 1200 + Math.random() * 400;
  const gain = audioCtx.createGain();
  gain.gain.setValueAtTime(0.04, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.025);
  osc.connect(gain); gain.connect(masterGain);
  osc.start(); osc.stop(audioCtx.currentTime + 0.03);
};

// Musical note for instruments
export const playNote = (freq: number, duration = 0.5, type: OscillatorType = 'sine') => {
  if (!audioCtx || !masterGain || !soundEnabled) return;
  const osc = audioCtx.createOscillator();
  osc.type = type;
  osc.frequency.value = freq;
  const gain = audioCtx.createGain();
  gain.gain.setValueAtTime(0.4, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
  osc.connect(gain); gain.connect(masterGain);
  osc.start(); osc.stop(audioCtx.currentTime + duration + 0.05);
};

// Ending stinger
export const playEndingStinger = (endingId: string) => {
  if (!audioCtx || !masterGain || !soundEnabled) return;
  const configs: Record<string, { notes: number[]; type: OscillatorType }> = {
    'transcendent':    { notes: [262, 330, 392, 523, 659, 784], type: 'sine' },
    'weird-goes-pro':  { notes: [196, 247, 294, 370, 440, 554], type: 'square' },
    'anarchic':        { notes: [146, 185, 220, 277, 330], type: 'sawtooth' },
    'cosmic-comedy':   { notes: [262, 330, 392, 494, 587], type: 'triangle' },
    'cosmic-creator':  { notes: [294, 370, 440, 554, 659], type: 'sine' },
    'bittersweet':     { notes: [220, 277, 330, 415, 494], type: 'sine' },
  };
  const config = configs[endingId] || configs['bittersweet'];
  config.notes.forEach((freq, i) => {
    const t = audioCtx!.currentTime + i * 0.15;
    const osc = audioCtx!.createOscillator();
    osc.type = config.type;
    osc.frequency.value = freq;
    const gain = audioCtx!.createGain();
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(0.25, t + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 1.5);
    osc.connect(gain); gain.connect(masterGain!);
    osc.start(t); osc.stop(t + 1.6);
  });
};

export const stopAll = () => {
  if (currentDrone) {
    try { currentDrone.stop(); currentDrone.disconnect(); } catch {}
    currentDrone = null;
  }
  if (currentLfo) {
    try { currentLfo.stop(); currentLfo.disconnect(); } catch {}
    currentLfo = null;
  }
};
