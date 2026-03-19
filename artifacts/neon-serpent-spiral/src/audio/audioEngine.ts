let audioCtx: AudioContext | null = null;
let masterGain: GainNode | null = null;
let currentDrone: OscillatorNode | null = null;

export const initAudio = () => {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
    masterGain = audioCtx.createGain();
    masterGain.gain.value = 0.3;
    masterGain.connect(audioCtx.destination);
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
};

export const playDrone = (zoneId: string) => {
  if (!audioCtx || !masterGain) return;
  if (currentDrone) {
    currentDrone.stop();
    currentDrone.disconnect();
  }

  const freqs: Record<string, number> = {
    "cosmic-bus-stop": 55, // A1
    "neon-desert": 73.42, // D2
    "dream-mall": 65.41, // C2
    "space-tv": 43.65, // F1
    "ritual-arcade": 82.41, // E2
    "motel-corridor": 61.74, // B1
    "memory-swamp": 69.30, // C#2
    "digital-temple": 110.00, // A2
    "cosmic-diner": 55, // A1
  };

  const freq = freqs[zoneId] || 55;
  
  currentDrone = audioCtx.createOscillator();
  currentDrone.type = 'sawtooth';
  currentDrone.frequency.setValueAtTime(freq, audioCtx.currentTime);

  const filter = audioCtx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(200, audioCtx.currentTime);
  // LFO for filter
  const lfo = audioCtx.createOscillator();
  lfo.type = 'sine';
  lfo.frequency.value = 0.1;
  const lfoGain = audioCtx.createGain();
  lfoGain.gain.value = 100;
  lfo.connect(lfoGain);
  lfoGain.connect(filter.frequency);
  lfo.start();

  currentDrone.connect(filter);
  filter.connect(masterGain);
  currentDrone.start();
};

export const playBloop = () => {
  if (!audioCtx || !masterGain) return;
  const osc = audioCtx.createOscillator();
  osc.type = 'square';
  osc.frequency.setValueAtTime(400, audioCtx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(800, audioCtx.currentTime + 0.1);
  const gain = audioCtx.createGain();
  gain.gain.setValueAtTime(0.3, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.1);
  osc.connect(gain);
  gain.connect(masterGain);
  osc.start();
  osc.stop(audioCtx.currentTime + 0.1);
};

export const playGlitch = () => {
  if (!audioCtx || !masterGain) return;
  const bufferSize = audioCtx.sampleRate * 0.2;
  const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  const noise = audioCtx.createBufferSource();
  noise.buffer = buffer;
  const filter = audioCtx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.value = 1000;
  noise.connect(filter);
  filter.connect(masterGain);
  noise.start();
};

export const playNote = (freq: number) => {
  if (!audioCtx || !masterGain) return;
  const osc = audioCtx.createOscillator();
  osc.type = 'sine';
  osc.frequency.value = freq;
  const gain = audioCtx.createGain();
  gain.gain.setValueAtTime(0.5, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.5);
  osc.connect(gain);
  gain.connect(masterGain);
  osc.start();
  osc.stop(audioCtx.currentTime + 0.5);
};

export const stopAll = () => {
  if (currentDrone) {
    currentDrone.stop();
    currentDrone.disconnect();
    currentDrone = null;
  }
};
