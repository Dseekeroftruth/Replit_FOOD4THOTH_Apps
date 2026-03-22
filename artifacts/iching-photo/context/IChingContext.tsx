import AsyncStorage from "@react-native-async-storage/async-storage";
import * as StoreReview from "expo-store-review";
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { SoundEngine } from "@/components/SoundEngine";
import hexagramsData from "@/assets/hexagrams.json";
import hexagramTexts from "@/assets/hexagram-texts.json";
import leggeTexts from "@/assets/legge-texts.json";
import contemporaryTexts from "@/assets/contemporary-texts.json";
import { HEXAGRAM_MAP } from "@/assets/hexagram-map";
import { getCelestialData } from "@/utils/celestial";

export type LineType = "open" | "closed" | "changing open" | "changing closed";
export type LineValue = "open" | "closed";
export type AnimationMode = "none" | "yarrow" | "coin3d";

export interface HexagramTranslations {
  wilhelm: { judgement?: string; image?: string };
  legge: { judgement?: string; image?: string };
  contemporary: { judgement?: string; image?: string };
}

export interface HexagramEntry {
  number: number;
  name: string;
  description: string;
  judgement?: string;
  image?: string;
  lines: Record<string, string>;
  changingLines: Record<string, string>;
  translations: HexagramTranslations;
}

export interface ChangingLine {
  line: number;
  meaning: string;
}

export interface ReadingHexagram {
  number: number;
  name: string;
  description: string;
  judgement?: string;
  image?: string;
  lines: LineValue[];
  changingLines: ChangingLine[];
}

export interface Reading {
  id: string;
  date: string;
  method: "coin" | "manual" | "fractal" | "photo";
  primaryHexagram: ReadingHexagram;
  changedHexagram?: {
    number: number;
    name: string;
    description: string;
    judgement?: string;
    image?: string;
    lines: LineValue[];
  };
  note?: string;
  moonPhase?: string;
  moonEmoji?: string;
  lunarDay?: number;
  season?: string;
  seasonEmoji?: string;
  question?: string;
}

interface IChingContextType {
  hexagramData: HexagramEntry[];
  findHexagramByNumber: (num: number) => HexagramEntry | undefined;
  buildReading: (
    lines: LineValue[],
    changedLines: LineValue[],
    method: Reading["method"]
  ) => Reading;
  savedReadings: Reading[];
  saveReading: (reading: Reading) => Promise<void>;
  deleteReading: (id: string) => Promise<void>;
  clearAllReadings: () => Promise<void>;
  updateReadingNote: (id: string, note: string) => Promise<void>;
  animationMode: AnimationMode;
  setAnimationMode: (mode: AnimationMode) => void;
  animationsEnabled: boolean;
  soundEnabled: boolean;
  setSoundEnabled: (enabled: boolean) => void;
}

const IChingContext = createContext<IChingContextType | null>(null);

const READINGS_KEY = "iching_readings_v2";
const SOUND_KEY = "iching_sound_enabled";
const ANIM_KEY = "iching_anim_mode";
const SAVE_COUNT_KEY = "iching_save_count";

const TEXTS = hexagramTexts as Record<string, { judgement: string; image: string }>;
const LEGGE = leggeTexts as Record<string, { judgement: string; image: string }>;
const CONTEMPORARY = contemporaryTexts as Record<string, { judgement: string; image: string }>;

function mergeTexts(entry: { number: number; name: string; description: string; lines: Record<string, string>; changingLines: Record<string, string> }): HexagramEntry {
  const key = String(entry.number);
  const extra = TEXTS[key];
  const legge = LEGGE[key];
  const contemporary = CONTEMPORARY[key];
  return {
    ...entry,
    judgement: extra?.judgement,
    image: extra?.image,
    translations: {
      wilhelm: { judgement: extra?.judgement, image: extra?.image },
      legge: { judgement: legge?.judgement, image: legge?.image },
      contemporary: { judgement: contemporary?.judgement, image: contemporary?.image },
    },
  };
}

function migrateAnimMode(raw: string | null): AnimationMode {
  if (raw === "none") return "none";
  if (raw === "yarrow") return "yarrow";
  if (raw === "coin3d") return "coin3d";
  if (raw === "false") return "none";
  return "yarrow";
}

export function IChingProvider({ children }: { children: React.ReactNode }) {
  const rawHexagrams = (hexagramsData as { hexagrams: typeof hexagramsData["hexagrams"] }).hexagrams;
  const hexagramDataArr = rawHexagrams.map(mergeTexts);

  const [savedReadings, setSavedReadings] = useState<Reading[]>([]);
  const [animationMode, setAnimationModeState] = useState<AnimationMode>("yarrow");
  const [soundEnabled, setSoundEnabledState] = useState(true);

  useEffect(() => {
    AsyncStorage.multiGet([READINGS_KEY, ANIM_KEY, SOUND_KEY]).then(
      ([[, raw], [, animRaw], [, soundRaw]]) => {
        if (raw) {
          try { setSavedReadings(JSON.parse(raw)); } catch {}
        }
        if (animRaw !== null) {
          setAnimationModeState(migrateAnimMode(animRaw));
        }
        const enabled = soundRaw !== "0";
        setSoundEnabledState(enabled);
        SoundEngine.setEnabled(enabled);
      }
    );
  }, []);

  const setAnimationMode = useCallback((mode: AnimationMode) => {
    setAnimationModeState(mode);
    AsyncStorage.setItem(ANIM_KEY, mode);
  }, []);

  const setSoundEnabled = useCallback((enabled: boolean) => {
    setSoundEnabledState(enabled);
    SoundEngine.setEnabled(enabled);
    AsyncStorage.setItem(SOUND_KEY, enabled ? "1" : "0");
  }, []);

  const findHexagramByNumber = useCallback(
    (num: number) => hexagramDataArr.find((h) => h.number === num),
    [hexagramDataArr]
  );

  const buildReading = useCallback(
    (
      lines: LineValue[],
      changedLines: LineValue[],
      method: Reading["method"]
    ): Reading => {
      const hexKey = lines.slice().reverse().join(",");
      const changedKey = changedLines.slice().reverse().join(",");
      const primaryNum = HEXAGRAM_MAP[hexKey];
      const changedNum = HEXAGRAM_MAP[changedKey];
      const primaryHex = primaryNum ? findHexagramByNumber(primaryNum) : null;
      const changedHex = changedNum ? findHexagramByNumber(changedNum) : null;

      const changingLineIndices = lines.reduce<number[]>(
        (acc, line, idx) =>
          line !== changedLines[idx] ? [...acc, idx + 1] : acc,
        []
      );

      const celestial = getCelestialData(new Date());

      const reading: Reading = {
        id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
        date: new Date().toISOString(),
        method,
        primaryHexagram: {
          number: primaryNum ?? 0,
          name: primaryHex?.name ?? "Unknown",
          description: primaryHex?.description ?? "",
          judgement: primaryHex?.judgement,
          image: primaryHex?.image,
          lines,
          changingLines: changingLineIndices.map((lineIdx) => ({
            line: lineIdx,
            meaning:
              primaryHex?.changingLines?.[String(lineIdx)] ?? "No meaning found",
          })),
        },
        moonPhase: celestial.moonPhase,
        moonEmoji: celestial.moonEmoji,
        lunarDay: celestial.lunarDay,
        season: celestial.season,
        seasonEmoji: celestial.seasonEmoji,
      };

      if (changedNum && changedHex && changedNum !== primaryNum) {
        reading.changedHexagram = {
          number: changedNum,
          name: changedHex.name,
          description: changedHex.description,
          judgement: changedHex.judgement,
          image: changedHex.image,
          lines: changedLines,
        };
      }

      return reading;
    },
    [findHexagramByNumber]
  );

  const saveReading = useCallback(async (reading: Reading) => {
    setSavedReadings((prev) => {
      const updated = [reading, ...prev];
      AsyncStorage.setItem(READINGS_KEY, JSON.stringify(updated));
      return updated;
    });

    try {
      const raw = await AsyncStorage.getItem(SAVE_COUNT_KEY);
      const count = raw ? parseInt(raw, 10) : 0;
      const newCount = count + 1;
      await AsyncStorage.setItem(SAVE_COUNT_KEY, String(newCount));
      if (newCount === 3 && (await StoreReview.isAvailableAsync())) {
        await StoreReview.requestReview();
      }
    } catch {}
  }, []);

  const deleteReading = useCallback(async (id: string) => {
    setSavedReadings((prev) => {
      const updated = prev.filter((r) => r.id !== id);
      AsyncStorage.setItem(READINGS_KEY, JSON.stringify(updated));
      return updated;
    });
  }, []);

  const clearAllReadings = useCallback(async () => {
    await AsyncStorage.removeItem(READINGS_KEY);
    setSavedReadings([]);
  }, []);

  const updateReadingNote = useCallback(async (id: string, note: string) => {
    setSavedReadings((prev) => {
      const updated = prev.map((r) => (r.id === id ? { ...r, note } : r));
      AsyncStorage.setItem(READINGS_KEY, JSON.stringify(updated));
      return updated;
    });
  }, []);

  return (
    <IChingContext.Provider
      value={{
        hexagramData: hexagramDataArr,
        findHexagramByNumber,
        buildReading,
        savedReadings,
        saveReading,
        deleteReading,
        clearAllReadings,
        updateReadingNote,
        animationMode,
        setAnimationMode,
        animationsEnabled: animationMode !== "none",
        soundEnabled,
        setSoundEnabled,
      }}
    >
      {children}
    </IChingContext.Provider>
  );
}

export function useIChing() {
  const ctx = useContext(IChingContext);
  if (!ctx) throw new Error("useIChing must be used within IChingProvider");
  return ctx;
}
