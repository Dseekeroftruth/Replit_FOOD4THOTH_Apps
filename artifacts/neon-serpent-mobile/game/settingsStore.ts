import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface Settings {
  soundEnabled: boolean;
  crtIntensity: number;
  effectIntensity: number;
  textSpeed: number;
  reducedMotion: boolean;
}

interface SettingsStore extends Settings {
  isOpen: boolean;
  openSettings: () => void;
  closeSettings: () => void;
  toggleSettings: () => void;
  update: (patch: Partial<Settings>) => void;
}

export const useSettingsStore = create<SettingsStore>()(
  persist(
    (set) => ({
      soundEnabled: true,
      crtIntensity: 0.1,
      effectIntensity: 0.35,
      textSpeed: 18,
      reducedMotion: false,
      isOpen: false,
      openSettings: () => set({ isOpen: true }),
      closeSettings: () => set({ isOpen: false }),
      toggleSettings: () => set((s) => ({ isOpen: !s.isOpen })),
      update: (patch) => set((s) => ({ ...s, ...patch })),
    }),
    {
      name: 'neon-serpent-settings-mobile',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (s) => ({
        soundEnabled: s.soundEnabled,
        crtIntensity: s.crtIntensity,
        effectIntensity: s.effectIntensity,
        textSpeed: s.textSpeed,
        reducedMotion: s.reducedMotion,
      }),
    }
  )
);
