import { CardProgress, Deck, DeckStats } from "../types";
import { INITIAL_DECKS } from "../data/initialDecks";
import { useDeckStore } from "../store/deckStore";

const DECKS_KEY = "deutschcards_user_decks_v1";
const PROGRESS_KEY = "deutschcards_progress_v1";
const PINNED_KEY = "deutschcards_pinned_v1";

// Load all decks (Public + User created)
export function getStoredDecks(): Deck[] {
  try {
    const rawUserDecks = localStorage.getItem(DECKS_KEY);
    const userDecks: Deck[] = rawUserDecks ? JSON.parse(rawUserDecks) : [];

    // Combine public initial decks and user custom decks
    // Ensure public decks stay up-to-date with initial decks
    const combined = [...INITIAL_DECKS];

    userDecks.forEach((userDeck) => {
      const existingIdx = combined.findIndex((d) => d.id === userDeck.id);
      if (existingIdx >= 0) {
        combined[existingIdx] = userDeck;
      } else {
        combined.push(userDeck);
      }
    });

    return combined;
  } catch (e) {
    console.error("Failed to parse decks from localStorage", e);
    return INITIAL_DECKS;
  }
}

// Save user created/updated decks
export function saveUserDecks(decks: Deck[]): void {
  try {
    // Only save custom non-public decks OR modified versions
    const customOrModified = decks.filter(
      (d) => !d.isPublic || d.updatedAt > d.createdAt,
    );
    localStorage.setItem(DECKS_KEY, JSON.stringify(customOrModified));
  } catch (e) {
    console.error("Failed to save decks to localStorage", e);
  }
}

// Get all progress maps { [cardKey]: CardProgress }
export function getStoredProgress(): Record<string, CardProgress> {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (e) {
    console.error("Failed to parse progress", e);
    return {};
  }
}

// Save card progress
export function saveCardProgress(
  progress: CardProgress,
): Record<string, CardProgress> {
  const state = useDeckStore.getState();
  const key = `${progress.deckId}_${progress.cardId}`;
  const updatedMap: Record<string, CardProgress> = {
    ...state.progressMap,
    [key]: {
      ...progress,
      lastReviewedAt: Date.now(),
    },
  };

  state.setProgressMap(updatedMap);
  return updatedMap;
}

// Get pinned deck IDs
export function getStoredPinned(): string[] {
  try {
    const raw = localStorage.getItem(PINNED_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    console.error("Failed to load pinned decks", e);
  }
  // Default pins from initial decks
  return INITIAL_DECKS.filter((d) => d.isPinned).map((d) => d.id);
}

// Save pinned deck IDs
export function savePinnedDecks(pinnedIds: string[]): void {
  try {
    localStorage.setItem(PINNED_KEY, JSON.stringify(pinnedIds));
  } catch (e) {
    console.error("Failed to save pinned decks", e);
  }
}

// Calculate deck statistics
export function calculateDeckStats(
  deck: Deck,
  progressMap: Record<string, CardProgress>,
): DeckStats {
  const total = deck.cards.length;
  if (total === 0) {
    return { total: 0, known: 0, learning: 0, unseen: 0, percentage: 0 };
  }

  let known = 0;
  let learning = 0;
  let unseen = 0;

  deck.cards.forEach((card) => {
    const key = `${deck.id}_${card.id}`;
    const p = progressMap[key];

    if (!p || p.status === "unseen") {
      unseen++;
    } else if (p.status === "known") {
      known++;
    } else if (p.status === "learning") {
      learning++;
    }
  });

  const percentage = Math.round((known / total) * 100);

  return { total, known, learning, unseen, percentage };
}

// Reset progress for a specific deck
export function resetDeckProgress(
  deckId: string,
  currentMap?: Record<string, CardProgress>,
): Record<string, CardProgress> {
  const state = useDeckStore.getState();
  const sourceMap = currentMap ?? state.progressMap;
  const updatedMap: Record<string, CardProgress> = {};

  Object.entries(sourceMap).forEach(([key, value]) => {
    if (!key.startsWith(`${deckId}_`)) {
      updatedMap[key] = value;
    }
  });

  state.setProgressMap(updatedMap);
  return updatedMap;
}

// Export backup data as JSON file download
export function exportDataAsJSON(): void {
  const { decks, progressMap, pinnedIds } = useDeckStore.getState();

  const data = {
    version: "1.0",
    exportedAt: new Date().toISOString(),
    decks: decks.filter((d) => !d.isPublic),
    progress: progressMap,
    pinned: pinnedIds,
  };

  const blob = new Blob([JSON.stringify(data, null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `deutschcards_backup_${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

// Import backup data from JSON text
export function importDataFromJSON(jsonString: string): {
  success: boolean;
  message: string;
  data?: {
    decks?: Deck[];
    progress?: Record<string, CardProgress>;
    pinned?: string[];
  };
} {
  try {
    const parsed = JSON.parse(jsonString);

    if (!parsed || typeof parsed !== "object") {
      return { success: false, message: "Некоректний формат файлу" };
    }

    const state = useDeckStore.getState();
    let nextDecks = [...state.decks];
    let nextProgress = { ...state.progressMap };
    let nextPinned = [...state.pinnedIds];

    if (Array.isArray(parsed.decks)) {
      parsed.decks.forEach((importedDeck: Deck) => {
        const idx = nextDecks.findIndex((d) => d.id === importedDeck.id);
        if (idx >= 0) {
          nextDecks[idx] = importedDeck;
        } else {
          nextDecks.push(importedDeck);
        }
      });
      state.setDecks(nextDecks);
    }

    if (parsed.progress && typeof parsed.progress === "object") {
      nextProgress = { ...nextProgress, ...parsed.progress };
      state.setProgressMap(nextProgress);
    }

    if (Array.isArray(parsed.pinned)) {
      nextPinned = Array.from(new Set([...nextPinned, ...parsed.pinned]));
      state.setPinnedIds(nextPinned);
    }

    return {
      success: true,
      message: "Дані успішно імпортовано!",
      data: {
        decks: nextDecks,
        progress: nextProgress,
        pinned: nextPinned,
      },
    };
  } catch (e) {
    return {
      success: false,
      message: `Помилка читання JSON: ${(e as Error).message}`,
    };
  }
}
