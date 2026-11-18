// src/store/uiStore.ts
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Language } from "../utils/translations";
import { Deck } from "../types";

// 1. Описуємо типи нашого стану та функцій-екшенів
interface UIState {
  uiLanguage: Language;
  toastMessage: string | null;
  isSidebarOpen: boolean;

  isEditorOpen: boolean;
  deckToEdit: Deck | null;
  isStatsOpen: boolean;

  // Екшени (функції для зміни стану)
  setUiLanguage: (lang: Language) => void;
  toggleSidebar: () => void;
  showToast: (msg: string) => void;

  openEditor: (deck?: Deck | null) => void;
  closeEditor: () => void;
  toggleStats: () => void;
}

// 2. Створюємо сам стор
export const useUIStore = create<UIState>()(
  persist(
    (set) => ({
      uiLanguage: "en",
      toastMessage: null,
      isSidebarOpen: true,
      isEditorOpen: false,
      deckToEdit: null,
      isStatsOpen: false,

      setUiLanguage: (lang) => set({ uiLanguage: lang }),
      toggleSidebar: () =>
        set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),
      showToast: (msg) => {
        set({ toastMessage: msg });
        setTimeout(() => set({ toastMessage: null }), 3000);
      },
      openEditor: (deck = null) =>
        set({ isEditorOpen: true, deckToEdit: deck }),
      closeEditor: () => set({ isEditorOpen: false, deckToEdit: null }),
      toggleStats: () => set((state) => ({ isStatsOpen: !state.isStatsOpen })),
    }),
    {
      name: "deutschcards-ui", // Ключ у localStorage
      // 👈 МАГІЯ ТУТ: вказуємо, що саме зберігати
      partialize: (state) => ({
        uiLanguage: state.uiLanguage,
        isSidebarOpen: state.isSidebarOpen, // Можемо запам'ятати, чи закрив юзер сайдбар
      }),
    },
  ),
);
