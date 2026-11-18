// src/components/Flashcard.tsx
import React from "react";
import { motion } from "motion/react";
import { CheckCircle2, XCircle } from "lucide-react";

import { FlashcardFront } from "./FlashcardFront";
import { FlashcardBack } from "./FlashcardBack";

import { useUIStore } from "../store/uiStore";
import { useStudyStore, ANIMATION_DURATION } from "../store/studyStore";
import { DeckType } from "../types";
import { speakGerman } from "../utils/speech";
import { getTranslation, getLocalizedText } from "../utils/translations";

interface FlashcardProps {
  deckType: DeckType | undefined;
  status?: "unseen" | "learning" | "known";
  isStarred?: boolean;
  onToggleStar: () => void;
  onMarkStatus: (status: "learning" | "known") => void;
}

interface FlashcardFaceProps {
  card: any;
  mode: any;
  deckType: DeckType | undefined;
  isDarkMode: boolean;
  uiLanguage: any;
  isGermanUI: boolean;
  translation: string;
  exampleTranslation: string;
  notes: string;
  onPlayAudio: (e: React.MouseEvent) => void;
}

export const Flashcard: React.FC<FlashcardProps> = ({
  deckType,
  status = "unseen",
  isStarred = false,
  onToggleStar,
  onMarkStatus,
}) => {
  // 1. UI-стор
  const uiLanguage = useUIStore((state) => state.uiLanguage);
  const isDarkMode = useUIStore((state) => (state as any).isDarkMode ?? false);

  // 2. Стор навчання (studyStore)
  const cards = useStudyStore((state) => state.currentCards);
  const currentCardIndex = useStudyStore((state) => state.currentCardIndex);
  const studyMode = useStudyStore((state) => state.studyMode);
  const isFlipped = useStudyStore((state) => state.isFlipped);
  const toggleFlip = useStudyStore((state) => state.toggleFlip);
  const nextCardWithFlip = useStudyStore((state) => state.nextCardWithFlip);

  const card = cards[currentCardIndex];

  if (!card) return null;

  const isGermanUI = uiLanguage === "de";

  const translation = getLocalizedText(card.translation, uiLanguage);
  const exampleTranslation = getLocalizedText(
    card.exampleTranslation,
    uiLanguage,
  );
  const notes = getLocalizedText(card.notes, uiLanguage);

  const handlePlayAudio = (e: React.MouseEvent) => {
    e.stopPropagation();
    speakGerman(card.german);
  };

  const faceProps: FlashcardFaceProps = {
    card,
    mode: studyMode,
    deckType,
    isDarkMode,
    uiLanguage,
    isGermanUI,
    translation,
    exampleTranslation,
    notes,
    onPlayAudio: handlePlayAudio,
  };

  return (
    <div className="w-full max-w-[340px] sm:max-w-xl md:max-w-2xl mx-auto flex flex-col items-center gap-4 sm:gap-6 my-2 sm:my-4 px-2">
      {/* Interactive 3D Card Container */}
      <div className="relative w-full h-[420px] sm:h-auto sm:aspect-[16/9] sm:min-h-[300px]">
        {/* Shadow Layers */}
        <div className="absolute inset-0 translate-y-2 scale-[0.97] rounded-3xl bg-gray-200/60 dark:bg-gray-800/40 border border-gray-300/40 dark:border-gray-700/30 pointer-events-none" />
        <div className="absolute inset-0 translate-y-1 scale-[0.985] rounded-3xl bg-gray-100/80 dark:bg-gray-800/70 border border-gray-200/60 dark:border-gray-700/50 pointer-events-none" />

        <div
          id="flashcard-container"
          onClick={toggleFlip}
          className="relative w-full h-full cursor-pointer select-none"
          style={{ perspective: 1200 }}
        >
          <motion.div
            className={`relative w-full h-full rounded-3xl border ${
              isDarkMode ? "sleek-dark-shadow" : "sleek-card-shadow"
            }`}
            animate={{ rotateY: isFlipped ? 180 : 0 }}
            transition={{
              duration: ANIMATION_DURATION,
              ease: [0.4, 0, 0.2, 1],
            }}
            style={{
              transformStyle: "preserve-3d",
              willChange: "transform",
              borderColor: isDarkMode
                ? "rgba(255,255,255,0.1)"
                : "rgba(0,0,0,0.08)",
              backgroundColor: isDarkMode ? "#1e1f20" : "#ffffff",
            }}
          >
            <FlashcardFront
              {...faceProps}
              status={status}
              isStarred={isStarred}
              onToggleStar={onToggleStar}
            />
            <FlashcardBack {...faceProps} />
          </motion.div>
        </div>
      </div>

      {/* Control Action Pills */}
      <div className="flex items-stretch justify-between w-full max-w-md gap-2 sm:gap-3">
        <button
          id="mark-learning-btn"
          onClick={() => nextCardWithFlip(() => onMarkStatus("learning"))}
          className="flex-1 flex items-center justify-center gap-1.5 sm:gap-2 py-3 px-2 sm:px-4 rounded-2xl bg-rose-50 dark:bg-rose-950/40 hover:bg-rose-100 dark:hover:bg-rose-900/60 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800/80 font-medium text-xs sm:text-sm shadow-xs transition-transform active:scale-95"
        >
          <XCircle className="w-4 h-4 text-rose-500 shrink-0" />
          <span className="text-center">
            {getTranslation(uiLanguage, "stillLearning")}
          </span>
        </button>

        <button
          id="mark-known-btn"
          onClick={() => nextCardWithFlip(() => onMarkStatus("known"))}
          className="flex-1 flex items-center justify-center gap-1.5 sm:gap-2 py-3 px-2 sm:px-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/80 font-medium text-xs sm:text-sm shadow-xs transition-transform active:scale-95"
        >
          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
          <span className="text-center">
            {getTranslation(uiLanguage, "iKnowThis")}
          </span>
        </button>
      </div>
    </div>
  );
};
