import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { type SkinId } from '@/constants/theme';

type PurchasedSkins = Record<string, boolean>;
type HighScores = Record<string, number[]>;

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
}

const GameContext = createContext<GameContextValue | null>(null);

const STORAGE_KEYS = {
  currentSkin: 'pixelquest_current_skin',
  purchasedSkins: 'pixelquest_purchased_skins',
  highScores: 'pixelquest_high_scores',
  donations: 'pixelquest_donations',
  totalScore: 'pixelquest_total_score',
};

export function GameProvider({ children }: { children: React.ReactNode }) {
  const [currentSkin, setCurrentSkinState] = useState<SkinId>('bit');
  const [purchasedSkins, setPurchasedSkins] = useState<PurchasedSkins>({ bit: true });
  const [highScores, setHighScores] = useState<HighScores>({});
  const [donations, setDonations] = useState<string[]>([]);
  const [totalScore, setTotalScore] = useState(0);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [skin, purchased, scores, dons, total] = await Promise.all([
        AsyncStorage.getItem(STORAGE_KEYS.currentSkin),
        AsyncStorage.getItem(STORAGE_KEYS.purchasedSkins),
        AsyncStorage.getItem(STORAGE_KEYS.highScores),
        AsyncStorage.getItem(STORAGE_KEYS.donations),
        AsyncStorage.getItem(STORAGE_KEYS.totalScore),
      ]);
      if (skin) setCurrentSkinState(skin as SkinId);
      if (purchased) setPurchasedSkins({ bit: true, ...JSON.parse(purchased) });
      if (scores) setHighScores(JSON.parse(scores));
      if (dons) setDonations(JSON.parse(dons));
      if (total) setTotalScore(parseInt(total, 10));
    } catch {}
  };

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
