import AsyncStorage from "@react-native-async-storage/async-storage";
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

import { ALL_CARDS, TarotCard } from "@/constants/tarotData";

interface TarotContextValue {
  favorites: number[];
  toggleFavorite: (cardId: number) => void;
  isFavorite: (cardId: number) => boolean;
  dailyCard: TarotCard | null;
  dailyCardDate: string | null;
  drawDailyCard: () => void;
  dailyReversed: boolean;
  viewedCards: number[];
  markViewed: (cardId: number) => void;
}

const TarotContext = createContext<TarotContextValue | null>(null);

const FAVORITES_KEY = "tarot_favorites";
const DAILY_CARD_KEY = "tarot_daily_card";
const DAILY_DATE_KEY = "tarot_daily_date";
const DAILY_REVERSED_KEY = "tarot_daily_reversed";
const VIEWED_KEY = "tarot_viewed";

export function TarotProvider({ children }: { children: React.ReactNode }) {
  const [favorites, setFavorites] = useState<number[]>([]);
  const [dailyCard, setDailyCard] = useState<TarotCard | null>(null);
  const [dailyCardDate, setDailyCardDate] = useState<string | null>(null);
  const [dailyReversed, setDailyReversed] = useState(false);
  const [viewedCards, setViewedCards] = useState<number[]>([]);

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    try {
      const [favStr, cardIdStr, dateStr, revStr, viewedStr] = await Promise.all([
        AsyncStorage.getItem(FAVORITES_KEY),
        AsyncStorage.getItem(DAILY_CARD_KEY),
        AsyncStorage.getItem(DAILY_DATE_KEY),
        AsyncStorage.getItem(DAILY_REVERSED_KEY),
        AsyncStorage.getItem(VIEWED_KEY),
      ]);

      if (favStr) setFavorites(JSON.parse(favStr));
      if (viewedStr) setViewedCards(JSON.parse(viewedStr));

      const today = new Date().toDateString();
      if (dateStr === today && cardIdStr) {
        const card = ALL_CARDS.find((c) => c.id === parseInt(cardIdStr));
        if (card) {
          setDailyCard(card);
          setDailyCardDate(today);
          setDailyReversed(revStr === "true");
        }
      }
    } catch (_e) {}
  }

  const toggleFavorite = useCallback(async (cardId: number) => {
    setFavorites((prev) => {
      const next = prev.includes(cardId)
        ? prev.filter((id) => id !== cardId)
        : [...prev, cardId];
      AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const isFavorite = useCallback(
    (cardId: number) => favorites.includes(cardId),
    [favorites]
  );

  const drawDailyCard = useCallback(async () => {
    const today = new Date().toDateString();
    const randomIndex = Math.floor(Math.random() * ALL_CARDS.length);
    const card = ALL_CARDS[randomIndex];
    const reversed = Math.random() > 0.6;

    setDailyCard(card);
    setDailyCardDate(today);
    setDailyReversed(reversed);

    await Promise.all([
      AsyncStorage.setItem(DAILY_CARD_KEY, String(card.id)),
      AsyncStorage.setItem(DAILY_DATE_KEY, today),
      AsyncStorage.setItem(DAILY_REVERSED_KEY, String(reversed)),
    ]);
  }, []);

  const markViewed = useCallback(async (cardId: number) => {
    setViewedCards((prev) => {
      if (prev.includes(cardId)) return prev;
      const next = [...prev, cardId];
      AsyncStorage.setItem(VIEWED_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  return (
    <TarotContext.Provider
      value={{
        favorites,
        toggleFavorite,
        isFavorite,
        dailyCard,
        dailyCardDate,
        drawDailyCard,
        dailyReversed,
        viewedCards,
        markViewed,
      }}
    >
      {children}
    </TarotContext.Provider>
  );
}

export function useTarot() {
  const ctx = useContext(TarotContext);
  if (!ctx) throw new Error("useTarot must be used inside TarotProvider");
  return ctx;
}
