import AsyncStorage from "@react-native-async-storage/async-storage";
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import hexagramsData from "@/assets/hexagrams.json";
import { HEXAGRAM_MAP } from "@/assets/hexagram-map";

export type LineType = "open" | "closed" | "changing open" | "changing closed";
export type LineValue = "open" | "closed";

export interface HexagramEntry {
  number: number;
  name: string;
  description: string;
  lines: Record<string, string>;
  changingLines: Record<string, string>;
}

export interface ChangingLine {
  line: number;
  meaning: string;
}

export interface ReadingHexagram {
  number: number;
  name: string;
  description: string;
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
    lines: LineValue[];
  };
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
  animationsEnabled: boolean;
  toggleAnimations: () => void;
}

const IChingContext = createContext<IChingContextType | null>(null);

const READINGS_KEY = "iching_readings_v2";
const ANIM_KEY = "iching_animations_enabled";

export function IChingProvider({ children }: { children: React.ReactNode }) {
  const hexagramDataArr = (hexagramsData as { hexagrams: HexagramEntry[] })
    .hexagrams;
  const [savedReadings, setSavedReadings] = useState<Reading[]>([]);
  const [animationsEnabled, setAnimationsEnabled] = useState(true);

  useEffect(() => {
    AsyncStorage.multiGet([READINGS_KEY, ANIM_KEY]).then(([[, raw], [, animRaw]]) => {
      if (raw) {
        try { setSavedReadings(JSON.parse(raw)); } catch {}
      }
      if (animRaw !== null) {
        setAnimationsEnabled(animRaw !== "false");
      }
    });
  }, []);

  const toggleAnimations = useCallback(() => {
    setAnimationsEnabled((prev) => {
      const next = !prev;
      AsyncStorage.setItem(ANIM_KEY, String(next));
      return next;
    });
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

      const reading: Reading = {
        id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
        date: new Date().toISOString(),
        method,
        primaryHexagram: {
          number: primaryNum ?? 0,
          name: primaryHex?.name ?? "Unknown",
          description: primaryHex?.description ?? "",
          lines,
          changingLines: changingLineIndices.map((lineIdx) => ({
            line: lineIdx,
            meaning:
              primaryHex?.changingLines?.[String(lineIdx)] ?? "No meaning found",
          })),
        },
      };

      if (changedNum && changedHex && changedNum !== primaryNum) {
        reading.changedHexagram = {
          number: changedNum,
          name: changedHex.name,
          description: changedHex.description,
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
        animationsEnabled,
        toggleAnimations,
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
