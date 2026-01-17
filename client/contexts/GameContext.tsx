import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

interface GameSettings {
  soundEnabled: boolean;
  musicEnabled: boolean;
  vibrationEnabled: boolean;
  difficulty: "easy" | "normal" | "hard";
}

interface HighScore {
  score: number;
  date: string;
  level: number;
}

interface GameContextType {
  settings: GameSettings;
  updateSettings: (newSettings: Partial<GameSettings>) => void;
  highScores: HighScore[];
  addHighScore: (score: number, level: number) => void;
  clearHighScores: () => void;
}

const defaultSettings: GameSettings = {
  soundEnabled: true,
  musicEnabled: true,
  vibrationEnabled: true,
  difficulty: "normal",
};

const GameContext = createContext<GameContextType | undefined>(undefined);

export function GameProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<GameSettings>(defaultSettings);
  const [highScores, setHighScores] = useState<HighScore[]>([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const savedSettings = await AsyncStorage.getItem("gameSettings");
      if (savedSettings) {
        setSettings(JSON.parse(savedSettings));
      }
      const savedScores = await AsyncStorage.getItem("highScores");
      if (savedScores) {
        setHighScores(JSON.parse(savedScores));
      }
    } catch (error) {
      console.error("Error loading game data:", error);
    }
  };

  const updateSettings = async (newSettings: Partial<GameSettings>) => {
    const updated = { ...settings, ...newSettings };
    setSettings(updated);
    try {
      await AsyncStorage.setItem("gameSettings", JSON.stringify(updated));
    } catch (error) {
      console.error("Error saving settings:", error);
    }
  };

  const addHighScore = async (score: number, level: number) => {
    const newScore: HighScore = {
      score,
      level,
      date: new Date().toISOString(),
    };
    const updated = [...highScores, newScore]
      .sort((a, b) => b.score - a.score)
      .slice(0, 10);
    setHighScores(updated);
    try {
      await AsyncStorage.setItem("highScores", JSON.stringify(updated));
    } catch (error) {
      console.error("Error saving high score:", error);
    }
  };

  const clearHighScores = async () => {
    setHighScores([]);
    try {
      await AsyncStorage.removeItem("highScores");
    } catch (error) {
      console.error("Error clearing high scores:", error);
    }
  };

  return (
    <GameContext.Provider
      value={{
        settings,
        updateSettings,
        highScores,
        addHighScore,
        clearHighScores,
      }}
    >
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error("useGame must be used within a GameProvider");
  }
  return context;
}
