import { useDeckStore } from "../store/deckStore";
import { useUIStore } from "../store/uiStore";
import { useStudyStore } from "../store/studyStore";
import { Deck } from "../types";
import { importDataFromJSON, resetDeckProgress } from "../utils/storage";
import { getTranslation } from "../utils/translations";

interface DecksProps {
  onDeckReset?: () => void;
}

export const useDecks = ({ onDeckReset }: DecksProps = {}) => {
  // 1. Беремо UI-стейт з глобального стору
  const uiLanguage = useUIStore((state) => state.uiLanguage);
  const showToast = useUIStore((state) => state.showToast);

  // 2. Беремо дані колод зі стору
  const {
    decks,
    activeDeckId,
    pinnedIds,
    progressMap,
    setDecks,
    setActiveDeckId,
    setPinnedIds,
    setProgressMap,
  } = useDeckStore();

  const activeDeck = decks.find((d) => d.id === activeDeckId) || decks[0];

  const handleTogglePin = (deckId: string) => {
    const updated = pinnedIds.includes(deckId)
      ? pinnedIds.filter((id) => id !== deckId)
      : [...pinnedIds, deckId];

    setPinnedIds(updated);
    // savePinnedDecks(updated) — ВИДАЛЕНО, Zustand збереже сам
    showToast(
      pinnedIds.includes(deckId)
        ? getTranslation(uiLanguage, "deckUnpinned")
        : getTranslation(uiLanguage, "deckPinned"),
    );
  };

  const handleSaveDeck = (savedDeck: Deck) => {
    const existingIdx = decks.findIndex((d) => d.id === savedDeck.id);
    const updatedDecks = [...decks];

    if (existingIdx >= 0) {
      updatedDecks[existingIdx] = savedDeck;
    } else {
      updatedDecks.push(savedDeck);
    }

    setDecks(updatedDecks);
    setActiveDeckId(savedDeck.id);

    useStudyStore.getState().resetSession(savedDeck);

    showToast(`${getTranslation(uiLanguage, "saveDeck")} ✨`);
  };

  const handleDeleteDeck = () => {
    if (!activeDeck || activeDeck.isPublic) return;
    if (
      window.confirm(
        `${getTranslation(uiLanguage, "deleteDeck")} "${activeDeck.title}"?`,
      )
    ) {
      const updated = decks.filter((d) => d.id !== activeDeck.id);
      setDecks(updated);
      setActiveDeckId(updated.length > 0 ? updated[0].id : "");
      showToast(getTranslation(uiLanguage, "deleteDeck"));
    }
  };

  const handleResetProgress = () => {
    if (!activeDeck) return;
    if (
      window.confirm(
        `${getTranslation(uiLanguage, "resetProgress")} "${activeDeck.title}"?`,
      )
    ) {
      // Якщо логіка resetDeckProgress складна, залишаємо її в utils,
      // але просто передаємо новий масив у setProgressMap
      const updated = resetDeckProgress(activeDeck.id);
      setProgressMap(updated);
      if (onDeckReset) onDeckReset();
      showToast(getTranslation(uiLanguage, "resetProgress"));
    }
  };

  const handleImportFile = () => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = ".json";
    input.onchange = async (e: any) => {
      const file = e.target.files?.[0];
      if (file) {
        const text = await file.text();
        const res = importDataFromJSON(text); // Функція парсингу з utils

        if (res.success && res.data) {
          // Оновлюємо стор розпарсеними даними
          if (res.data.decks) setDecks(res.data.decks);
          if (res.data.progressMap) setProgressMap(res.data.progressMap);
          if (res.data.pinnedIds) setPinnedIds(res.data.pinnedIds);
          showToast(res.message);
        } else {
          alert(res.message);
        }
      }
    };
    input.click();
  };

  return {
    decks,
    activeDeck,
    activeDeckId,
    setActiveDeckId,
    pinnedIds,
    progressMap,
    setProgressMap,
    handleTogglePin,
    handleSaveDeck,
    handleDeleteDeck,
    handleResetProgress,
    handleImportFile,
  };
};
