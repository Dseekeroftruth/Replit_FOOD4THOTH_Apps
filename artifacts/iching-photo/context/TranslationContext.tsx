import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useCallback, useContext, useEffect, useState } from "react";

export type TranslationKey = "wilhelm" | "legge" | "contemporary";

export interface TranslationInfo {
  key: TranslationKey;
  label: string;
  author: string;
  year: string;
  description: string;
}

export const TRANSLATIONS: TranslationInfo[] = [
  {
    key: "wilhelm",
    label: "Wilhelm",
    author: "Richard Wilhelm",
    year: "1924",
    description: "The definitive Western translation. Poetic, profound, and the standard for a century of practitioners.",
  },
  {
    key: "legge",
    label: "Legge",
    author: "James Legge",
    year: "1899",
    description: "The earliest major English translation. Scholarly and literal, closest to the ancient Chinese source.",
  },
  {
    key: "contemporary",
    label: "Contemporary",
    author: "Modern Rendering",
    year: "Present",
    description: "An accessible, plain-language interpretation for present-day reflection and practice.",
  },
];

interface TranslationContextType {
  activeTranslation: TranslationKey;
  setActiveTranslation: (key: TranslationKey) => void;
  translationInfo: TranslationInfo;
}

const TranslationContext = createContext<TranslationContextType | null>(null);
const STORAGE_KEY = "iching_translation_key";

export function TranslationProvider({ children }: { children: React.ReactNode }) {
  const [activeTranslation, setActiveTranslationState] = useState<TranslationKey>("wilhelm");

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY).then((raw) => {
      if (raw === "wilhelm" || raw === "legge" || raw === "contemporary") {
        setActiveTranslationState(raw);
      }
    });
  }, []);

  const setActiveTranslation = useCallback((key: TranslationKey) => {
    setActiveTranslationState(key);
    AsyncStorage.setItem(STORAGE_KEY, key);
  }, []);

  const translationInfo = TRANSLATIONS.find((t) => t.key === activeTranslation) ?? TRANSLATIONS[0];

  return (
    <TranslationContext.Provider value={{ activeTranslation, setActiveTranslation, translationInfo }}>
      {children}
    </TranslationContext.Provider>
  );
}

export function useTranslation() {
  const ctx = useContext(TranslationContext);
  if (!ctx) throw new Error("useTranslation must be used within TranslationProvider");
  return ctx;
}
