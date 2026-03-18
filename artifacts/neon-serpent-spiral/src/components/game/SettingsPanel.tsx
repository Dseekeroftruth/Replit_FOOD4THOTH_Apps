import React, { useState } from 'react';
import { useGameStore } from '../../game/gameState';
import { motion, AnimatePresence } from 'framer-motion';

// Settings stored in localStorage directly
const getSettings = () => ({
  crtIntensity: parseFloat(localStorage.getItem('nss_crt') || '0.4'),
  soundEnabled: localStorage.getItem('nss_sound') !== 'false',
  effectIntensity: parseFloat(localStorage.getItem('nss_fx') || '1.0'),
  textSpeed: parseFloat(localStorage.getItem('nss_speed') || '18'),
  reducedMotion: localStorage.getItem('nss_motion') === 'true',
});

const saveSettings = (key: string, value: string) => {
  localStorage.setItem(key, value);
};

export const useSettings = () => {
  const [settings] = useState(getSettings);
  return settings;
};

export const SettingsPanel = () => {
  const { resetGame } = useGameStore();
  const [isOpen, setIsOpen] = useState(false);
  const [settings, setSettings] = useState(getSettings);
  const [confirmReset, setConfirmReset] = useState(false);

  const update = (key: string, value: string | boolean | number) => {
    const strVal = String(value);
    saveSettings(`nss_${key}`, strVal);
    setSettings(s => ({ ...s, [key]: value }));
    // Apply immediately
    if (key === 'crt') document.documentElement.style.setProperty('--crt-intensity', strVal);
    if (key === 'fx') document.documentElement.style.setProperty('--fx-intensity', strVal);
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-4 right-16 z-40 bg-black border-2 border-white/30 px-3 py-2 text-white/50 hover:text-white hover:border-white transition-all font-display text-xs"
      >
        ⚙
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={(e) => e.target === e.currentTarget && setIsOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-black border-4 border-white/30 w-full max-w-md p-6 flex flex-col gap-5"
              style={{ boxShadow: '0 0 30px rgba(255,255,255,0.1)' }}
            >
              <h2 className="font-display text-white text-xl tracking-widest">SYSTEM SETTINGS</h2>

              {/* Sound */}
              <div className="flex items-center justify-between">
                <label className="font-display text-sm text-white/70">SOUND ENGINE</label>
                <button
                  onClick={() => update('sound', !settings.soundEnabled)}
                  className="px-4 py-1 border font-display text-xs transition-all"
                  style={{
                    borderColor: settings.soundEnabled ? '#39FF14' : '#ffffff30',
                    color: settings.soundEnabled ? '#39FF14' : '#ffffff30',
                    boxShadow: settings.soundEnabled ? '0 0 8px #39FF1444' : 'none'
                  }}
                >
                  {settings.soundEnabled ? 'ENABLED' : 'DISABLED'}
                </button>
              </div>

              {/* CRT Intensity */}
              <div className="flex flex-col gap-2">
                <div className="flex justify-between">
                  <label className="font-display text-sm text-white/70">CRT INTENSITY</label>
                  <span className="font-display text-xs text-white/40">{Math.round(settings.crtIntensity * 100)}%</span>
                </div>
                <input type="range" min="0" max="1" step="0.05" value={settings.crtIntensity}
                  onChange={e => update('crt', +e.target.value)}
                  className="w-full accent-white/50" />
                <div className="flex justify-between text-xs text-white/20 font-display">
                  <span>OFF</span><span>MILD</span><span>HEAVY</span>
                </div>
              </div>

              {/* Effect Intensity */}
              <div className="flex flex-col gap-2">
                <div className="flex justify-between">
                  <label className="font-display text-sm text-white/70">PSYCHEDELIC EFFECTS</label>
                  <span className="font-display text-xs text-white/40">{Math.round(settings.effectIntensity * 100)}%</span>
                </div>
                <input type="range" min="0" max="1" step="0.05" value={settings.effectIntensity}
                  onChange={e => update('fx', +e.target.value)}
                  className="w-full accent-[#FF00FF]" />
                <div className="flex justify-between text-xs text-white/20 font-display">
                  <span>CALM</span><span>MODERATE</span><span>FULL CHAOS</span>
                </div>
              </div>

              {/* Text Speed */}
              <div className="flex flex-col gap-2">
                <div className="flex justify-between">
                  <label className="font-display text-sm text-white/70">TEXT SPEED</label>
                  <span className="font-display text-xs text-white/40">
                    {settings.textSpeed <= 8 ? 'FAST' : settings.textSpeed <= 18 ? 'NORMAL' : 'SLOW'}
                  </span>
                </div>
                <input type="range" min="4" max="40" step="2" value={settings.textSpeed}
                  onChange={e => update('speed', +e.target.value)}
                  className="w-full accent-[#00FFFF]" />
                <div className="flex justify-between text-xs text-white/20 font-display">
                  <span>FAST</span><span>NORMAL</span><span>SLOW</span>
                </div>
              </div>

              {/* Reduced Motion */}
              <div className="flex items-center justify-between">
                <div>
                  <label className="font-display text-sm text-white/70">REDUCED MOTION</label>
                  <p className="text-xs text-white/30 font-sans">Disables animations and parallax</p>
                </div>
                <button
                  onClick={() => update('motion', !settings.reducedMotion)}
                  className="px-4 py-1 border font-display text-xs transition-all"
                  style={{
                    borderColor: settings.reducedMotion ? '#00FFFF' : '#ffffff30',
                    color: settings.reducedMotion ? '#00FFFF' : '#ffffff30'
                  }}
                >
                  {settings.reducedMotion ? 'ON' : 'OFF'}
                </button>
              </div>

              {/* Divider */}
              <div className="border-t border-white/10" />

              {/* Reset + Secrets */}
              <div className="flex flex-col gap-3">
                {!confirmReset ? (
                  <button onClick={() => setConfirmReset(true)}
                    className="px-4 py-2 border border-red-500/40 text-red-500/60 hover:border-red-500 hover:text-red-500 font-display text-xs transition-all">
                    RESET ALL PROGRESS
                  </button>
                ) : (
                  <div className="flex gap-2">
                    <button onClick={() => setConfirmReset(false)}
                      className="flex-1 py-2 border border-white/20 text-white/40 font-display text-xs">
                      CANCEL
                    </button>
                    <button onClick={() => { resetGame(); setIsOpen(false); setConfirmReset(false); }}
                      className="flex-1 py-2 bg-red-900 text-red-400 border border-red-500 font-display text-xs">
                      CONFIRM RESET
                    </button>
                  </div>
                )}

                <p className="text-xs text-white/15 font-sans text-center italic">
                  The game holds your saves automatically. Progress is never really lost — it's just wearing a different hat.
                </p>

                {/* Hidden easter egg */}
                <div
                  className="text-center text-white/5 hover:text-white/20 font-display text-xs cursor-default transition-colors select-none"
                  onClick={() => {
                    // Secret: clicking 5 times reveals a message
                  }}
                >
                  ◈ v1.0.0 — THE NEON SERPENT SPIRAL ◈
                </div>
              </div>

              <button onClick={() => setIsOpen(false)}
                className="self-end px-6 py-2 border border-white/20 text-white/50 hover:text-white hover:border-white font-display text-xs transition-all">
                CLOSE
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
