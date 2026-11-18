// src/hooks/useStudySession.ts
import { useEffect, useCallback } from "react";
import confetti from "canvas-confetti";
import { useDeckStore } from "../store/deckStore";
import { useUIStore } from "../store/uiStore";
import { useStudyStore } from "../store/studyStore";
import { CardProgress } from "../types";
import { getTranslation } from "../utils/translations";

export const useStudySession = () => {
  // 1. Дані з deckStore
  const decks = useDeckStore((state) => state.decks);
  const activeDeckId = useDeckStore((state) => state.activeDeckId);
  const progressMap = useDeckStore((state) => state.progressMap);
  const setProgressMap = useDeckStore((state) => state.setProgressMap);

  const activeDeck = decks.find((d) => d.id === activeDeckId) || decks[0];

  // 2. Дані з uiStore
  const uiLanguage = useUIStore((state) => state.uiLanguage);
  const showToast = useUIStore((state) => state.showToast);

  // 3. Дані та екшени зі studyStore
  const {
    currentCards,
    currentCardIndex,
    studyMode,
    isFlipped,
    isUnseenOnlyMode,
    initSession,
    setIsFlipped,
    setStudyMode,
    setIsUnseenOnlyMode,
    toggleUnseenOnlyMode,
    nextCard,
    prevCard,
    nextCardWithFlip,
    prevCardWithFlip,
    shuffleCards,
  } = useStudyStore();

  // Фільтрація карток при зміні колоди або режиму "тільки невивчені"
  useEffect(() => {
    if (!activeDeck || !activeDeck.cards) {
      initSession([]);
      return;
    }

    let cardsToShow = activeDeck.cards;

    if (isUnseenOnlyMode) {
      cardsToShow = activeDeck.cards.filter((card) => {
        const cardKey = `${activeDeck.id}_${card.id}`;
        const progress = progressMap[cardKey];
        return !progress || progress.status !== "known";
      });

      if (cardsToShow.length === 0) {
        showToast(getTranslation(uiLanguage, "allWordsLearned"));
        setIsUnseenOnlyMode(false);
        cardsToShow = activeDeck.cards;
      }
    }

    initSession(cardsToShow);
  }, [activeDeck?.id, isUnseenOnlyMode]);

  // Перемішування зі сповіщенням
  const handleShuffleCards = useCallback(() => {
    if (currentCards.length === 0) return;
    shuffleCards();
    showToast(`${getTranslation(uiLanguage, "shuffle")} 🔀`);
  }, [currentCards.length, shuffleCards, showToast, uiLanguage]);

  // Перемикання фільтра зі сповіщенням
  const handleToggleUnseenOnly = useCallback(() => {
    if (!activeDeck) return;
    const nextState = !isUnseenOnlyMode;
    toggleUnseenOnlyMode();
    showToast(
      getTranslation(uiLanguage, nextState ? "modeUnseenOnly" : "modeAllWords"),
    );
  }, [
    activeDeck,
    isUnseenOnlyMode,
    toggleUnseenOnlyMode,
    showToast,
    uiLanguage,
  ]);

  // Позначення статусу картки ("known" | "learning")
  const handleMarkStatus = useCallback(
    (status: "learning" | "known") => {
      if (!activeDeck || currentCards.length === 0) return;

      const card = currentCards[currentCardIndex];
      if (!card) return;

      const cardKey = `${activeDeck.id}_${card.id}`;
      const existing = progressMap[cardKey];

      const newProgress: CardProgress = {
        cardId: card.id,
        deckId: activeDeck.id,
        status,
        timesCorrect:
          (existing?.timesCorrect || 0) + (status === "known" ? 1 : 0),
        timesIncorrect:
          (existing?.timesIncorrect || 0) + (status === "learning" ? 1 : 0),
        starred: existing?.starred || false,
      };

      const updatedMap = {
        ...progressMap,
        [cardKey]: newProgress,
      };

      // Zustand persist автоматично збереже updatedMap у localStorage
      setProgressMap(updatedMap);

      if (status === "known") {
        const allKnown = activeDeck.cards.every((c) => {
          const key = `${activeDeck.id}_${c.id}`;
          return updatedMap[key]?.status === "known";
        });

        if (allKnown) {
          confetti({
            particleCount: 100,
            spread: 120,
            origin: { y: 0.6 },
          });
          showToast(`🏆 ${getTranslation(uiLanguage, "markedAsKnown")}!`);
        }
      }
    },
    [
      activeDeck,
      currentCards,
      currentCardIndex,
      progressMap,
      setProgressMap,
      uiLanguage,
      showToast,
    ],
  );

  // Додавання/видалення з обраного
  const handleToggleStar = useCallback(() => {
    if (!activeDeck || currentCards.length === 0) return;
    const card = currentCards[currentCardIndex];
    if (!card) return;

    const cardKey = `${activeDeck.id}_${card.id}`;
    const existing = progressMap[cardKey];

    const newProgress: CardProgress = {
      cardId: card.id,
      deckId: activeDeck.id,
      status: existing?.status || "unseen",
      timesCorrect: existing?.timesCorrect || 0,
      timesIncorrect: existing?.timesIncorrect || 0,
      starred: !(existing?.starred || false),
    };

    setProgressMap({
      ...progressMap,
      [cardKey]: newProgress,
    });

    showToast(
      newProgress.starred
        ? getTranslation(uiLanguage, "addedFavorite")
        : getTranslation(uiLanguage, "removedFavorite"),
    );
  }, [
    activeDeck,
    currentCards,
    currentCardIndex,
    progressMap,
    setProgressMap,
    uiLanguage,
    showToast,
  ]);

  return {
    currentCards,
    currentCardIndex,
    studyMode,
    isFlipped,
    isUnseenOnlyMode,
    setIsFlipped,
    setStudyMode,
    toggleUnseenOnlyMode: handleToggleUnseenOnly,
    handleNextCard: nextCard,
    handlePrevCard: prevCard,
    handleNextCardWithFlip: nextCardWithFlip,
    handlePrevCardWithFlip: prevCardWithFlip,
    handleShuffleCards,
    handleMarkStatus,
    handleToggleStar,
  };
};
