import React from "react";
import {
  Shuffle,
  RotateCcw,
  Edit3,
  Trash2,
  Menu,
  Layers,
  BookOpen,
  HelpCircle,
  CheckCircle2,
  Filter,
} from "lucide-react";
import { useUIStore } from "../store/uiStore";
import { useDeckStore } from "../store/deckStore";
import { useStudyStore } from "../store/studyStore";
import { calculateDeckStats } from "../utils/storage";
import { getTranslation } from "../utils/translations";

interface StudyHeaderProps {
  onShuffle: () => void;
  onResetProgress: () => void;
  onDeleteDeck: () => void;
  onToggleUnseenOnly?: () => void;
}

const formatModeText = (text: string, separator: string) => {
  if (!text.includes(separator)) return { main: text, sub: "" };
  const parts = text.split(separator);
  return { main: parts[0], sub: separator + parts.slice(1).join(separator) };
};

export const StudyHeader: React.FC<StudyHeaderProps> = ({
  onShuffle,
  onResetProgress,
  onDeleteDeck,
  onToggleUnseenOnly,
}) => {
  // 1. UI-стор
  const uiLanguage = useUIStore((state) => state.uiLanguage);
  const openEditor = useUIStore((state) => state.openEditor);
  const toggleSidebar = useUIStore((state) => state.toggleSidebar);

  // 2. Стор колод і прогресу
  const decks = useDeckStore((state) => state.decks);
  const activeDeckId = useDeckStore((state) => state.activeDeckId);
  const progressMap = useDeckStore((state) => state.progressMap);
  const deck = decks.find((d) => d.id === activeDeckId) || decks[0];

  // 3. Стор сесії навчання
  const currentCards = useStudyStore((state) => state.currentCards);
  const currentCardIndex = useStudyStore((state) => state.currentCardIndex);
  const studyMode = useStudyStore((state) => state.studyMode);
  const isUnseenOnlyMode = useStudyStore((state) => state.isUnseenOnlyMode);
  const setStudyMode = useStudyStore((state) => state.setStudyMode);

  if (!deck) return null;

  const totalCards = currentCards.length;

  let knownCount = 0;
  let learningCount = 0;

  currentCards.forEach((card) => {
    const status = progressMap[`${deck.id}_${card.id}`]?.status;
    if (status === "known") knownCount++;
    else if (status === "learning") learningCount++;
  });

  const percentage =
    totalCards > 0 ? Math.round((knownCount / totalCards) * 100) : 0;

  const reverseModeTexts = formatModeText(
    getTranslation(uiLanguage, "modeReverse"),
    " (",
  );
  const quizModeTexts = formatModeText(
    getTranslation(uiLanguage, "modeQuiz"),
    " / ",
  );

  return (
    <header className="w-full flex flex-col gap-4 mb-4">
      <div className="flex flex-col md:flex-row justify-between gap-3 md:gap-4">
        {/* ЛІВА ГРУПА: Гамбургер + Іконка + Текст + Опис */}
        <div className="flex flex-col gap-1 md:gap-0 flex-1 min-w-0">
          <div className="flex items-center gap-2.5 w-full">
            <button
              id="mobile-sidebar-toggle"
              onClick={toggleSidebar}
              className="md:hidden p-2 -ml-2 rounded-xl hover:bg-gray-200 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-300 transition-colors shrink-0"
              title="Open Decks"
            >
              <Menu className="w-5 h-5" />
            </button>

            <span className="text-2xl shrink-0">{deck.icon || "📘"}</span>

            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-gray-900 dark:text-gray-100 truncate min-w-0 flex-1">
              {deck.title}
            </h1>

            {/* Кнопки управління */}
            <div className="flex items-center gap-1.5 self-end shrink-0">
              <button
                id="shuffle-deck-btn"
                onClick={onShuffle}
                className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-300 transition-colors"
                title={getTranslation(uiLanguage, "shuffle")}
              >
                <Shuffle className="w-4 h-4" />
              </button>

              <button
                id="reset-progress-btn"
                onClick={onResetProgress}
                className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-300 transition-colors"
                title={getTranslation(uiLanguage, "resetProgress")}
              >
                <RotateCcw className="w-4 h-4" />
              </button>

              {onToggleUnseenOnly && (
                <button
                  id="filter-unseen-btn"
                  onClick={onToggleUnseenOnly}
                  className={`p-2 rounded-xl transition-colors box-border ${
                    isUnseenOnlyMode
                      ? "bg-blue-100 dark:bg-blue-900/60 text-blue-600 dark:text-blue-400 ring-1 ring-blue-200 dark:ring-blue-800/50 shadow-sm"
                      : "hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-300 ring-1 ring-transparent"
                  }`}
                  title="Повторити лише не вивчені слова"
                >
                  <Filter
                    className={`w-4 h-4 ${isUnseenOnlyMode ? "fill-current/20" : ""}`}
                  />
                </button>
              )}

              {!deck.isPublic && (
                <>
                  <button
                    id="edit-deck-btn"
                    onClick={() => openEditor(deck)}
                    className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-300 transition-colors"
                    title={getTranslation(uiLanguage, "editDeck")}
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>

                  <button
                    id="delete-deck-btn"
                    onClick={onDeleteDeck}
                    className="p-2 rounded-xl hover:bg-rose-100 dark:hover:bg-rose-950/60 text-rose-600 transition-colors"
                    title={getTranslation(uiLanguage, "deleteDeck")}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </>
              )}
            </div>
          </div>

          <p className="hidden md:block text-xs text-gray-500 dark:text-gray-400 mt-1 break-words line-clamp-1 w-full">
            {deck.description}
          </p>
        </div>
      </div>

      {/* Перемикач режимів */}
      <div className="flex w-full sm:w-auto items-center gap-1 p-1 rounded-2xl bg-gray-100 dark:bg-[#1e1f20] border border-gray-200/60 dark:border-gray-800">
        <button
          id="mode-classic-btn"
          onClick={() => setStudyMode("classic")}
          className={`flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-2 sm:px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all ${
            studyMode === "classic"
              ? "bg-white dark:bg-gray-800 text-blue-600 dark:text-blue-400 shadow-xs font-semibold"
              : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200"
          }`}
        >
          <BookOpen className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">
            {getTranslation(uiLanguage, "modeClassic")}
          </span>
        </button>

        <button
          id="mode-reverse-btn"
          onClick={() => setStudyMode("reverse")}
          className={`flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-2 sm:px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all ${
            studyMode === "reverse"
              ? "bg-white dark:bg-gray-800 text-indigo-600 dark:text-indigo-400 shadow-xs font-semibold"
              : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200"
          }`}
        >
          <Layers className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">
            {reverseModeTexts.main}
            <span className="hidden sm:inline">{reverseModeTexts.sub}</span>
          </span>
        </button>

        <button
          id="mode-quiz-btn"
          onClick={() => setStudyMode("quiz")}
          className={`flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-2 sm:px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all ${
            studyMode === "quiz"
              ? "bg-white dark:bg-gray-800 text-emerald-600 dark:text-emerald-400 shadow-xs font-semibold"
              : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200"
          }`}
        >
          <HelpCircle className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">
            {quizModeTexts.main}
            <span className="hidden sm:inline">{quizModeTexts.sub}</span>
          </span>
        </button>
      </div>

      {/* Прогрес-бар і лічильник */}
      <div className="flex flex-col gap-1.5 pt-1">
        <div className="flex flex-row flex-wrap items-center justify-between text-xs text-gray-500 dark:text-gray-400 font-medium gap-x-4 gap-y-2">
          <span className="whitespace-nowrap">
            {getTranslation(uiLanguage, "cardCount", {
              current: totalCards > 0 ? currentCardIndex + 1 : 0,
              total: totalCards,
            })}
          </span>

          <div className="flex items-center gap-3 flex-wrap">
            <span className="text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1 whitespace-nowrap">
              <CheckCircle2 className="w-3 h-3" /> {knownCount}{" "}
              {getTranslation(uiLanguage, "learned")}
            </span>
            <span className="text-amber-500 font-semibold whitespace-nowrap">
              {learningCount} {getTranslation(uiLanguage, "learning")}
            </span>
            <span className="font-bold text-gray-800 dark:text-gray-200 whitespace-nowrap">
              {percentage}%
            </span>
          </div>
        </div>

        <div className="w-full bg-gray-200 dark:bg-gray-800 rounded-full h-2 overflow-hidden flex">
          <div
            className="bg-emerald-500 h-full transition-all duration-300"
            style={{
              width: `${totalCards > 0 ? (knownCount / totalCards) * 100 : 0}%`,
            }}
          />
          <div
            className="bg-amber-400 h-full transition-all duration-300"
            style={{
              width: `${totalCards > 0 ? (learningCount / totalCards) * 100 : 0}%`,
            }}
          />
        </div>
      </div>
    </header>
  );
};
