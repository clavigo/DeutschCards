import { create } from "zustand";
import { Flashcard, StudyMode, Deck } from "../types";

export const ANIMATION_DURATION = 0.5;
export const FLIP_DELAY_MS = ANIMATION_DURATION * 500;

interface StudyState {
  currentCards: Flashcard[];
  currentCardIndex: number;
  studyMode: StudyMode;
  isFlipped: boolean;
  isUnseenOnlyMode: boolean;

  // Екшени ініціалізації
  initSession: (cards: Flashcard[]) => void;

  // Екшени керування
  setIsFlipped: (flipped: boolean) => void;
  setIsUnseenOnlyMode: (value: boolean) => void;
  setStudyMode: (mode: StudyMode) => void;
  toggleUnseenOnlyMode: () => void;
  toggleFlip: () => void;
  resetSession: (deck: Deck) => void;

  // Навігація
  nextCard: () => void;
  prevCard: () => void;
  nextCardWithFlip: (action?: () => void) => void;
  prevCardWithFlip: (action?: () => void) => void;
  shuffleCards: () => void;
}

export const useStudyStore = create<StudyState>((set, get) => ({
  currentCards: [],
  currentCardIndex: 0,
  studyMode: "classic",
  isFlipped: false,
  isUnseenOnlyMode: false,

  initSession: (cards) =>
    set({
      currentCards: cards,
      currentCardIndex: 0,
      isFlipped: false,
    }),

  setIsFlipped: (flipped) => set({ isFlipped: flipped }),
  setStudyMode: (mode) => set({ studyMode: mode }),

  setIsUnseenOnlyMode: (value) => set({ isUnseenOnlyMode: value }),

  toggleUnseenOnlyMode: () =>
    set((state) => ({
      isUnseenOnlyMode: !state.isUnseenOnlyMode,
    })),

  toggleFlip: () => set((state) => ({ isFlipped: !state.isFlipped })),

  resetSession: (deck: Deck) =>
    set({
      currentCards: deck.cards || [],
      currentCardIndex: 0,
      isFlipped: false,
    }),

  nextCard: () => {
    const { currentCards, currentCardIndex } = get();
    if (currentCards.length === 0) return;
    set({
      currentCardIndex:
        currentCardIndex < currentCards.length - 1 ? currentCardIndex + 1 : 0,
    });
  },

  prevCard: () => {
    const { currentCards, currentCardIndex } = get();
    if (currentCards.length === 0) return;
    set({
      currentCardIndex:
        currentCardIndex > 0 ? currentCardIndex - 1 : currentCards.length - 1,
    });
  },

  nextCardWithFlip: (action) => {
    const { isFlipped, nextCard } = get();
    if (isFlipped) {
      set({ isFlipped: false });
      setTimeout(() => {
        action?.();
        nextCard();
      }, FLIP_DELAY_MS);
    } else {
      action?.();
      nextCard();
    }
  },

  prevCardWithFlip: (action) => {
    const { isFlipped, prevCard } = get();
    if (isFlipped) {
      set({ isFlipped: false });
      setTimeout(() => {
        action?.();
        prevCard();
      }, FLIP_DELAY_MS);
    } else {
      action?.();
      prevCard();
    }
  },

  shuffleCards: () => {
    const { currentCards } = get();
    if (currentCards.length === 0) return;
    const shuffled = [...currentCards].sort(() => Math.random() - 0.5);
    set({
      currentCards: shuffled,
      currentCardIndex: 0,
      isFlipped: false,
    });
  },
}));
