import { useState, useRef, useEffect } from "react";

export default function SoundLab() {
  const [oscillatorType, setOscillatorType] = useState<OscillatorType>('sawtooth');
  const [volume, setVolume] = useState(60);
  const [filterFreq, setFilterFreq] = useState(2000);
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeNote, setActiveNote] = useState<string | null>(null);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const droneOscRef = useRef<OscillatorNode | null>(null);
  const droneGainRef = useRef<GainNode | null>(null);
  const filterRef = useRef<BiquadFilterNode | null>(null);
  const activeOscillators = useRef<Map<string, { osc: OscillatorNode, gain: GainNode }>>(new Map());

  const initAudio = () => {
    if (!audioCtxRef.current) {
      audioCtxRef.current = new window.AudioContext();
      
      const filter = audioCtxRef.current.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = filterFreq;
      filter.Q.value = 5;
      filter.connect(audioCtxRef.current.destination);
      filterRef.current = filter;
    }
    if (audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume();
    }
  };

  useEffect(() => {
    if (filterRef.current && audioCtxRef.current) {
      filterRef.current.frequency.setTargetAtTime(filterFreq, audioCtxRef.current.currentTime, 0.1);
    }
  }, [filterFreq]);

  const toggleDrone = () => {
    initAudio();
    if (!audioCtxRef.current || !filterRef.current) return;

    if (isPlaying) {
      if (droneGainRef.current) {
        droneGainRef.current.gain.setTargetAtTime(0, audioCtxRef.current.currentTime, 0.1);
        setTimeout(() => {
          droneOscRef.current?.stop();
          droneOscRef.current?.disconnect();
          droneOscRef.current = null;
        }, 500);
      }
      setIsPlaying(false);
    } else {
      const osc = audioCtxRef.current.createOscillator();
      const gain = audioCtxRef.current.createGain();
      
      osc.type = oscillatorType;
      osc.frequency.value = 65.41; // C2 drone
      
      gain.gain.value = 0;
      gain.gain.setTargetAtTime((volume / 100) * 0.5, audioCtxRef.current.currentTime, 0.1);
      
      osc.connect(gain);
      gain.connect(filterRef.current);
      osc.start();
      
      droneOscRef.current = osc;
      droneGainRef.current = gain;
      setIsPlaying(true);
    }
  };

  const playNote = (note: string, freq: number) => {
    initAudio();
    if (!audioCtxRef.current || !filterRef.current) return;
    
    setActiveNote(note);

    const osc = audioCtxRef.current.createOscillator();
    const gain = audioCtxRef.current.createGain();
    
    osc.type = oscillatorType;
    osc.frequency.value = freq;
    
    gain.gain.value = 0;
    gain.gain.setTargetAtTime(volume / 100, audioCtxRef.current.currentTime, 0.05);
    
    osc.connect(gain);
    gain.connect(filterRef.current);
    osc.start();
    
    activeOscillators.current.set(note, { osc, gain });
  };

  const stopNote = (note: string) => {
    setActiveNote(null);
    const nodes = activeOscillators.current.get(note);
    if (nodes && audioCtxRef.current) {
      nodes.gain.gain.setTargetAtTime(0, audioCtxRef.current.currentTime, 0.1);
      setTimeout(() => {
        nodes.osc.stop();
        nodes.osc.disconnect();
      }, 500);
      activeOscillators.current.delete(note);
    }
  };

  const resetAll = () => {
    if (isPlaying) toggleDrone();
    activeOscillators.current.forEach((nodes, note) => stopNote(note));
    setOscillatorType('sawtooth');
    setVolume(60);
    setFilterFreq(2000);
  };

  const keys = [
    { note: 'C4', freq: 261.63 },
    { note: 'D4', freq: 293.66 },
    { note: 'E4', freq: 329.63 },
    { note: 'F4', freq: 349.23 },
    { note: 'G4', freq: 392.00 },
    { note: 'A4', freq: 440.00 },
    { note: 'B4', freq: 493.88 },
    { note: 'C5', freq: 523.25 }
  ];

  const currentText = `[ OSC:${oscillatorType} | NOTE:${activeNote || 'NONE'} | FILTER:${filterFreq}hz ]`;

  return (
    <div className="glass glow-pink" style={{ borderRadius: '28px', padding: '32px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '48px' }}>
        
        {/* Controls */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.85rem', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 700 }}>Oscillator Shape</label>
            <select 
              value={oscillatorType}
              onChange={e => setOscillatorType(e.target.value as OscillatorType)}
              style={{ 
                width: '100%', padding: '12px', background: 'rgba(0,0,0,0.5)', 
                border: '1px solid var(--line)', borderRadius: '12px', color: 'white',
                outline: 'none', fontFamily: 'var(--font-mono)'
              }}
            >
              <option value="sine">Sine (Smooth)</option>
              <option value="square">Square (Hollow)</option>
              <option value="sawtooth">Sawtooth (Bright)</option>
              <option value="triangle">Triangle (Warm)</option>
            </select>
          </div>

          <div>
            <label style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '0.85rem', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 700 }}>
              <span>Lowpass Filter</span>
              <span style={{ color: 'var(--pink)', fontFamily: 'var(--font-mono)' }}>{filterFreq} Hz</span>
            </label>
            <input 
              type="range" min="200" max="8000" step="10" value={filterFreq}
              onChange={e => setFilterFreq(Number(e.target.value))}
            />
          </div>

          <div>
            <label style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '0.85rem', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 700 }}>
              <span>Output Volume</span>
              <span style={{ color: 'var(--cyan)', fontFamily: 'var(--font-mono)' }}>{volume}%</span>
            </label>
            <input 
              type="range" min="0" max="100" value={volume}
              onChange={e => setVolume(Number(e.target.value))}
            />
          </div>

          <div style={{ display: 'flex', gap: '12px', marginTop: '12px' }}>
            <button 
              onClick={toggleDrone}
              style={{
                flex: 1, padding: '12px', borderRadius: '12px', fontWeight: 700,
                background: isPlaying ? 'rgba(255,79,216,0.2)' : 'rgba(255,255,255,0.05)',
                border: `1px solid ${isPlaying ? 'var(--pink)' : 'var(--line)'}`,
                color: isPlaying ? 'var(--pink)' : 'white', cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
            >
              {isPlaying ? '■ STOP DRONE' : '▶ PLAY DRONE'}
            </button>
            <button 
              onClick={resetAll}
              style={{
                padding: '12px 24px', borderRadius: '12px', fontWeight: 700,
                background: 'rgba(255,255,255,0.05)', border: '1px solid var(--line)',
                color: 'white', cursor: 'pointer'
              }}
            >
              ⊕ RESET
            </button>
          </div>

          <div style={{
            marginTop: 'auto', padding: '16px', background: '#050505',
            border: '1px solid var(--line)', borderRadius: '12px',
            fontFamily: 'var(--font-mono)', fontSize: '0.85rem', color: 'var(--lime)',
            boxShadow: 'inset 0 0 20px rgba(0,0,0,0.8)'
          }}>
            {currentText}
          </div>
        </div>

        {/* Keyboard */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px' }}>
          {keys.map(k => (
            <button
              key={k.note}
              onMouseDown={() => playNote(k.note, k.freq)}
              onMouseUp={() => stopNote(k.note)}
              onMouseLeave={() => activeNote === k.note && stopNote(k.note)}
              onTouchStart={(e) => { e.preventDefault(); playNote(k.note, k.freq); }}
              onTouchEnd={(e) => { e.preventDefault(); stopNote(k.note); }}
              style={{
                background: activeNote === k.note ? 'var(--cyan)' : 'rgba(255,255,255,0.03)',
                border: `1px solid ${activeNote === k.note ? 'var(--cyan)' : 'rgba(255,255,255,0.1)'}`,
                borderRadius: '12px', minHeight: '120px',
                display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end',
                padding: '16px', cursor: 'pointer', transition: 'background 0.1s, transform 0.1s',
                transform: activeNote === k.note ? 'scale(0.95)' : 'scale(1)',
                color: activeNote === k.note ? 'black' : 'white',
                fontWeight: 800, fontSize: '1.2rem',
                boxShadow: activeNote === k.note ? '0 0 30px rgba(83,249,255,0.5)' : 'none'
              }}
            >
              {k.note.replace(/\d/, '')}
              <span style={{ fontSize: '0.7rem', opacity: 0.7, marginTop: '4px', fontFamily: 'var(--font-mono)' }}>{k.freq.toFixed(0)}</span>
            </button>
          ))}
        </div>

      </div>
    </div>
  );
}
