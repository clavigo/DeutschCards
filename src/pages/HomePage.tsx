// src/pages/HomePage.tsx
import { useState, useEffect } from "react";
import { useUIStore } from "../store/uiStore";
import { useStudyStore } from "../store/studyStore";
import { calculateDeckStats, exportDataAsJSON } from "../utils/storage";
import { Deck } from "../types";
import { Sidebar } from "../components/Sidebar";
import { StudyHeader } from "../components/StudyHeader";
import { Flashcard as FlashcardComponent } from "../components/Flashcard";
import { StudyModeQuiz } from "../components/StudyModeQuiz";
import { DeckEditorModal } from "../components/DeckEditorModal";
import { StatsModal } from "../components/StatsModal";
import { getTranslation } from "../utils/translations";
import {
  ChevronLeft,
  ChevronRight,
  Sparkles,
  BookOpen,
  Plus,
} from "lucide-react";
import { useKeyboardShortcuts, useDecks, useStudySession } from "../hooks";

interface HomePageProps {
  isDarkMode: boolean;
}

export const HomePage = ({ isDarkMode }: HomePageProps) => {
  const uiLanguage = useUIStore((state) => state.uiLanguage);
  const toastMessage = useUIStore((state) => state.toastMessage);
  const isSidebarOpen = useUIStore((state) => state.isSidebarOpen);

  const isEditorOpen = useUIStore((state) => state.isEditorOpen);
  const deckToEdit = useUIStore((state) => state.deckToEdit);
  const isStatsOpen = useUIStore((state) => state.isStatsOpen);
  const closeEditor = useUIStore((state) => state.closeEditor);
  const toggleStats = useUIStore((state) => state.toggleStats);

  const openEditor = useUIStore((state) => state.openEditor);

  const toggleFlip = useStudyStore((state) => state.toggleFlip);

  const {
    activeDeck,
    progressMap,
    handleTogglePin,
    handleSaveDeck,
    handleDeleteDeck,
    handleImportFile,
    handleResetProgress,
  } = useDecks();

  const {
    currentCards,
    currentCardIndex,
    studyMode,
    isFlipped,
    toggleUnseenOnlyMode,
    handleNextCard,
    handleNextCardWithFlip,
    handlePrevCardWithFlip,
    handleShuffleCards,
    handleMarkStatus,
    handleToggleStar,
  } = useStudySession();

  useEffect(() => {
    const isMobile = window.innerWidth < 1024;

    if (isSidebarOpen && isMobile) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isSidebarOpen]);

  // Гарячі клавіші тепер теж плавно перевертають картку назад без спойлерів
  useKeyboardShortcuts({
    onNext: handleNextCardWithFlip,
    onPrev: handlePrevCardWithFlip,
    onMarkKnown: () => handleNextCardWithFlip(() => handleMarkStatus("known")),
    onMarkLearning: () =>
      handleNextCardWithFlip(() => handleMarkStatus("learning")),
    isDisabled: isEditorOpen || isStatsOpen,
  });

  const currentCard = currentCards[currentCardIndex];
  const cardKey =
    activeDeck && currentCard ? `${activeDeck.id}_${currentCard.id}` : "";
  const currentProgress = progressMap[cardKey];

  const stats = activeDeck
    ? calculateDeckStats(activeDeck, progressMap)
    : { total: 0, known: 0, learning: 0, unseen: 0, percentage: 0 };

  return (
    <div
      className={`min-h-[100dvh] overflow-x-hidden flex flex-col sm:flex-row font-sans transition-colors duration-300 ${
        isDarkMode ? "bg-[#131314] text-gray-100" : "bg-[#f8f9fa] text-gray-900"
      }`}
    >
      {toastMessage && (
        <div className="fixed top-5 left-5 z-50 flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-gray-900 text-white dark:bg-white dark:text-gray-900 shadow-xl text-xs font-medium border border-gray-700/50 animate-bounce">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      <Sidebar
        isDarkMode={isDarkMode}
        onTogglePin={handleTogglePin}
        onExportData={exportDataAsJSON}
        onImportData={handleImportFile}
      />

      <main className="flex-1 flex flex-col md:pl-24 lg:pl-8 min-w-0 max-w-5xl sm:mx-auto px-4 py-6 sm:px-8 overflow-x-hidden">
        {activeDeck ? (
          <>
            <StudyHeader
              onShuffle={handleShuffleCards}
              onResetProgress={handleResetProgress}
              onDeleteDeck={handleDeleteDeck}
              onToggleUnseenOnly={toggleUnseenOnlyMode}
            />

            <div className="flex-1 flex flex-col items-center justify-center">
              {currentCards.length === 0 ? (
                <div className="text-center py-12 px-6 rounded-3xl border border-dashed border-gray-300 dark:border-gray-800 my-8">
                  <BookOpen className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                  <h3 className="text-lg font-bold">
                    {getTranslation(uiLanguage, "emptyDeckNotice")}
                  </h3>
                  <p className="text-xs text-gray-400 mt-1 mb-4">
                    {getTranslation(uiLanguage, "emptyDeckPrompt")}
                  </p>
                  <button
                    onClick={() => openEditor(activeDeck)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-blue-600 text-white font-medium text-xs shadow-md"
                  >
                    <Plus className="w-4 h-4" />{" "}
                    {getTranslation(uiLanguage, "addToList")}
                  </button>
                </div>
              ) : studyMode === "quiz" ? (
                <StudyModeQuiz />
              ) : currentCard ? (
                <FlashcardComponent
                  deckType={activeDeck.type}
                  status={currentProgress?.status || "unseen"}
                  isStarred={currentProgress?.starred || false}
                  onToggleStar={handleToggleStar}
                  onMarkStatus={handleMarkStatus}
                />
              ) : null}

              {/* Navigation Controls Bar */}
              {currentCards.length > 0 && studyMode !== "quiz" && (
                <div className="grid grid-cols-[1fr_auto_1fr] items-center w-full max-w-xs mx-auto gap-4 mt-2 sm:px-0">
                  <button
                    id="prev-card-btn"
                    onClick={() => handlePrevCardWithFlip()}
                    className="w-full flex items-center justify-center gap-1.5 py-2.5 rounded-2xl bg-white dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 border border-gray-200 dark:border-gray-700 font-medium text-xs shadow-xs transition-all"
                  >
                    <ChevronLeft className="w-4 h-4 shrink-0" />
                    <span className="hidden sm:inline truncate">
                      {getTranslation(uiLanguage, "prevWord")}
                    </span>
                  </button>

                  <span className="text-xs font-semibold text-gray-400 text-center whitespace-nowrap">
                    {currentCardIndex + 1} / {currentCards.length}
                  </span>

                  <button
                    id="next-card-btn"
                    onClick={() => handleNextCardWithFlip()}
                    className="w-full flex items-center justify-center gap-1.5 py-2.5 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold text-xs shadow-md transition-all"
                  >
                    <span className="truncate">
                      {getTranslation(uiLanguage, "nextWord")}
                    </span>
                    <ChevronRight className="w-4 h-4 shrink-0" />
                  </button>
                </div>
              )}
            </div>
          </>
        ) : (
          <div className="text-center py-20">
            <h2 className="text-xl font-bold">
              {getTranslation(uiLanguage, "selectDeckPlaceholder")}
            </h2>
          </div>
        )}
      </main>

      {isEditorOpen && (
        <DeckEditorModal isDarkMode={isDarkMode} onSave={handleSaveDeck} />
      )}

      {isStatsOpen && (
        <StatsModal isDarkMode={isDarkMode} onClose={toggleStats} />
      )}
    </div>
  );
};
