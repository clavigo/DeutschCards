import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Deck, CardProgress } from "../types";
import { INITIAL_DECKS } from "../data/initialDecks";

interface DeckState {
  decks: Deck[];
  activeDeckId: string;
  pinnedIds: string[];
  progressMap: Record<string, CardProgress>;

  // Базові функції для оновлення стану
  setDecks: (decks: Deck[]) => void;
  setActiveDeckId: (id: string) => void;
  setPinnedIds: (ids: string[]) => void;
  setProgressMap: (map: Record<string, CardProgress>) => void;
}

export const useDeckStore = create<DeckState>()(
  persist(
    (set) => ({
      decks: INITIAL_DECKS, // Або defaultDecks
      activeDeckId: "public_verbs_prep",
      pinnedIds: [],
      progressMap: {},

      setDecks: (decks) => set({ decks }),
      setActiveDeckId: (id) => set({ activeDeckId: id }),
      setPinnedIds: (pinnedIds) => set({ pinnedIds }),
      setProgressMap: (progressMap) => set({ progressMap }),
    }),
    {
      name: "deutschcards-storage", // Унікальний ключ для localStorage
    },
  ),
);
