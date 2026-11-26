import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Deck, CardProgress } from "../types";
import { INITIAL_DECKS } from "../data/initialDecks";

function mergeInitialPublicDecks(storedDecks: Deck[] = []): Deck[] {
  const result = [...storedDecks];

  INITIAL_DECKS.forEach((pubDeck) => {
    const idx = result.findIndex((d) => d.id === pubDeck.id);
    if (idx === -1) {
      // Колоди ще немає у збереженому стані — додаємо її в кінець
      result.push(pubDeck);
    } else if (
      result[idx].isPublic &&
      result[idx].updatedAt <= result[idx].createdAt
    ) {
      // Публічна колода ще не редагувалась вручну — оновлюємо до версії з коду
      result[idx] = pubDeck;
    }
  });

  return result;
}

interface DeckState {
  decks: Deck[];
  activeDeckId: string;
  pinnedIds: string[];
  progressMap: Record<string, CardProgress>;

  setDecks: (decks: Deck[]) => void;
  setActiveDeckId: (id: string) => void;
  setPinnedIds: (ids: string[]) => void;
  setProgressMap: (map: Record<string, CardProgress>) => void;
}

export const useDeckStore = create<DeckState>()(
  persist(
    (set) => ({
      // Початковий стан до гідрації (якщо localStorage ще порожній)
      decks: INITIAL_DECKS,
      activeDeckId: INITIAL_DECKS[0]?.id ?? "public_verbs_prep",
      pinnedIds: INITIAL_DECKS.filter((d) => d.isPinned).map((d) => d.id),
      progressMap: {},

      setDecks: (decks) => set({ decks }),
      setActiveDeckId: (activeDeckId) => set({ activeDeckId }),
      setPinnedIds: (pinnedIds) => set({ pinnedIds }),
      setProgressMap: (progressMap) => set({ progressMap }),
    }),
    {
      name: "deutschcards-storage",
      merge: (persistedState: unknown, currentState) => {
        const persisted =
          (persistedState as Partial<DeckState> | undefined) ?? {};
        const storedDecks = Array.isArray(persisted.decks)
          ? persisted.decks
          : currentState.decks;

        return {
          ...currentState,
          ...persisted,
          decks: mergeInitialPublicDecks(storedDecks),
        };
      },
    },
  ),
);
