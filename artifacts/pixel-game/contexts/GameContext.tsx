import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { type SkinId } from '@/constants/theme';

type PurchasedSkins = Record<string, boolean>;
type HighScores = Record<string, number[]>;
export type Difficulty = 'easy' | 'normal' | 'hard';

export interface GameSettings {
  sfxEnabled: boolean;
  musicEnabled: boolean;
  vibrationEnabled: boolean;
  difficulty: Difficulty;
}

interface GameContextValue {
  currentSkin: SkinId;
  setCurrentSkin: (skin: SkinId) => void;
  purchasedSkins: PurchasedSkins;
  purchaseSkin: (skinId: string) => Promise<void>;
  highScores: HighScores;
  addHighScore: (skinId: string, score: number) => void;
  donations: string[];
  addDonation: (donationId: string) => void;
  totalScore: number;
  addToTotalScore: (pts: number) => void;
  settings: GameSettings;
  updateSettings: (patch: Partial<GameSettings>) => void;
}

const GameContext = createContext<GameContextValue | null>(null);

const STORAGE_KEYS = {
  currentSkin: 'pixelquest_current_skin',
  purchasedSkins: 'pixelquest_purchased_skins',
  highScores: 'pixelquest_high_scores',
  donations: 'pixelquest_donations',
  totalScore: 'pixelquest_total_score',
  settings: 'pixelquest_settings',
};

const DEFAULT_SETTINGS: GameSettings = {
  sfxEnabled: true,
  musicEnabled: true,
  vibrationEnabled: true,
  difficulty: 'normal',
};

export function GameProvider({ children }: { children: React.ReactNode }) {
  const [currentSkin, setCurrentSkinState] = useState<SkinId>('bit');
  const [purchasedSkins, setPurchasedSkins] = useState<PurchasedSkins>({ bit: true });
  const [highScores, setHighScores] = useState<HighScores>({});
  const [donations, setDonations] = useState<string[]>([]);
  const [totalScore, setTotalScore] = useState(0);
  const [settings, setSettings] = useState<GameSettings>(DEFAULT_SETTINGS);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [skin, purchased, scores, dons, total, savedSettings] = await Promise.all([
        AsyncStorage.getItem(STORAGE_KEYS.currentSkin),
        AsyncStorage.getItem(STORAGE_KEYS.purchasedSkins),
        AsyncStorage.getItem(STORAGE_KEYS.highScores),
        AsyncStorage.getItem(STORAGE_KEYS.donations),
        AsyncStorage.getItem(STORAGE_KEYS.totalScore),
        AsyncStorage.getItem(STORAGE_KEYS.settings),
      ]);
      if (skin) setCurrentSkinState(skin as SkinId);
      if (purchased) setPurchasedSkins({ bit: true, ...JSON.parse(purchased) });
      if (scores) setHighScores(JSON.parse(scores));
      if (dons) setDonations(JSON.parse(dons));
      if (total) setTotalScore(parseInt(total, 10));
      if (savedSettings) setSettings({ ...DEFAULT_SETTINGS, ...JSON.parse(savedSettings) });
    } catch {}
  };

  const updateSettings = useCallback(async (patch: Partial<GameSettings>) => {
    setSettings(prev => {
      const next = { ...prev, ...patch };
      AsyncStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(next));
      return next;
    });
  }, []);

  const setCurrentSkin = useCallback(async (skin: SkinId) => {
    setCurrentSkinState(skin);
    await AsyncStorage.setItem(STORAGE_KEYS.currentSkin, skin);
  }, []);

  const purchaseSkin = useCallback(async (skinId: string) => {
    const updated = { ...purchasedSkins, [skinId]: true };
    setPurchasedSkins(updated);
    await AsyncStorage.setItem(STORAGE_KEYS.purchasedSkins, JSON.stringify(updated));
  }, [purchasedSkins]);

  const addHighScore = useCallback(async (skinId: string, score: number) => {
    setHighScores(prev => {
      const existing = prev[skinId] ?? [];
      const updated = [...existing, score].sort((a, b) => b - a).slice(0, 5);
      const next = { ...prev, [skinId]: updated };
      AsyncStorage.setItem(STORAGE_KEYS.highScores, JSON.stringify(next));
      return next;
    });
  }, []);

  const addDonation = useCallback(async (donationId: string) => {
    const updated = [...donations, donationId];
    setDonations(updated);
    await AsyncStorage.setItem(STORAGE_KEYS.donations, JSON.stringify(updated));
  }, [donations]);

  const addToTotalScore = useCallback(async (pts: number) => {
    setTotalScore(prev => {
      const next = prev + pts;
      AsyncStorage.setItem(STORAGE_KEYS.totalScore, String(next));
      return next;
    });
  }, []);

  return (
    <GameContext.Provider value={{
      currentSkin,
      setCurrentSkin,
      purchasedSkins,
      purchaseSkin,
      highScores,
      addHighScore,
      donations,
      addDonation,
      totalScore,
      addToTotalScore,
      settings,
      updateSettings,
    }}>
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGame must be used inside GameProvider');
  return ctx;
}
