import React, { useState } from "react";
import {
  Sparkles,
  Plus,
  Pin,
  Globe,
  FolderPlus,
  Search,
  BarChart2,
  Download,
  Upload,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { motion, AnimatePresence, Transition } from "motion/react";
import { useUIStore } from "../store/uiStore";
import { useDeckStore } from "../store/deckStore";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { DeckNavItem } from "./DeckNavItem";
import { calculateDeckStats } from "../utils/storage";
import { getTranslation } from "../utils/translations";

interface SidebarProps {
  isDarkMode: boolean;
  onTogglePin: (deckId: string) => void;
  onExportData: () => void;
  onImportData: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  isDarkMode,
  onTogglePin,
  onExportData,
  onImportData,
}) => {
  // 1. Дістаємо UI-стейт та екшени
  const isSidebarOpen = useUIStore((state) => state.isSidebarOpen);
  const uiLanguage = useUIStore((state) => state.uiLanguage);
  const setUiLanguage = useUIStore((state) => state.setUiLanguage);
  const toggleSidebar = useUIStore((state) => state.toggleSidebar);
  const toggleStats = useUIStore((state) => state.toggleStats);
  const openEditor = useUIStore((state) => state.openEditor);

  // 2. Дістаємо стейт колод та прогресу
  const decks = useDeckStore((state) => state.decks);
  const activeDeckId = useDeckStore((state) => state.activeDeckId);
  const pinnedIds = useDeckStore((state) => state.pinnedIds);
  const progressMap = useDeckStore((state) => state.progressMap);
  const setActiveDeckId = useDeckStore((state) => state.setActiveDeckId);

  const [searchTerm, setSearchTerm] = useState("");

  const filteredDecks = decks.filter(
    (d) =>
      d.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      d.description.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const pinnedDecks = filteredDecks.filter((d) => pinnedIds.includes(d.id));
  const publicDecks = filteredDecks.filter(
    (d) => d.isPublic && !pinnedIds.includes(d.id),
  );

  const userDecks = filteredDecks.filter(
    (d) => !d.isPublic && !pinnedIds.includes(d.id),
  );

  const totalCards = decks.reduce((acc, d) => acc + d.cards.length, 0);
  let totalKnown = 0;
  decks.forEach((deck) => {
    const stats = calculateDeckStats(deck, progressMap);
    totalKnown += stats.known;
  });
  const totalPercentage =
    totalCards > 0 ? Math.round((totalKnown / totalCards) * 100) : 0;

  const Divider = () => (
    <div className="h-px bg-gray-200/70 dark:bg-gray-800/70 mx-3 my-3" />
  );

  const animConfig: Transition = { duration: 0.3, ease: [0.25, 1, 0.5, 1] };
  const smoothCss =
    "transition-all duration-300 ease-[cubic-bezier(0.25,1,0.5,1)]";

  const handleDeckSelect = (deckId: string) => {
    setActiveDeckId(deckId);
    if (
      typeof window !== "undefined" &&
      window.innerWidth < 1024 &&
      isSidebarOpen
    ) {
      toggleSidebar();
    }
  };

  return (
    <>
      {/* Mobile & Tablet Backdrop */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={animConfig}
            className="lg:hidden fixed inset-0 bg-black/50 z-40 backdrop-blur-xs"
            onClick={toggleSidebar}
          />
        )}
      </AnimatePresence>

      <aside
        id="sidebar-container"
        className={`fixed lg:static top-0 left-0 bottom-0 z-50 flex flex-col border-r ${smoothCss} ${
          isDarkMode
            ? "bg-[#131314] text-gray-200 border-gray-800"
            : "bg-[#f8f9fa] text-gray-800 border-gray-200"
        } ${
          isSidebarOpen
            ? "w-72 translate-x-0"
            : "w-72 -translate-x-full md:translate-x-0 md:w-16"
        }`}
      >
        {/* Header / Logo & Toggle */}
        <div
          className={`flex items-center ${
            isSidebarOpen ? "justify-between px-4" : "justify-center"
          } py-4 border-b border-gray-200/50 dark:border-gray-800/80 min-h-[72px] ${smoothCss}`}
        >
          {isSidebarOpen ? (
            <>
              <div className="flex items-center gap-3 overflow-hidden">
                <div className="flex items-center justify-center w-10 h-10 rounded-2xl bg-gradient-to-tr from-blue-600 via-indigo-500 to-amber-400 text-white shadow-md shrink-0">
                  <Sparkles className="w-5 h-5 animate-pulse" />
                </div>
                <div className="flex flex-col truncate">
                  <span className="font-bold text-lg tracking-tight bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent">
                    DeutschCards
                  </span>
                  <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">
                    {getTranslation(uiLanguage, "appSubtitle")}
                  </span>
                </div>
              </div>

              <button
                onClick={toggleSidebar}
                className="p-1.5 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-800 text-gray-500 hover:text-gray-900 dark:hover:text-gray-100 transition-colors hidden md:flex"
                title="Згорнути панель"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            </>
          ) : (
            <button
              onClick={toggleSidebar}
              className="p-2 rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-500 hover:text-gray-900 dark:hover:text-gray-100 transition-all hidden md:flex"
              title="Розгорнути панель"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Create Deck Action Button & Search */}
        {isSidebarOpen && (
          <div className="p-3 space-y-3">
            <button
              onClick={() => openEditor()}
              className="w-full flex items-center justify-center gap-2.5 px-4 py-3 rounded-full bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-medium text-sm shadow-md hover:shadow-lg transition-all transform active:scale-95"
            >
              <Plus className="w-4 h-4" />
              <span className="truncate">
                {getTranslation(uiLanguage, "newDeck")}
              </span>
            </button>

            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder={getTranslation(
                  uiLanguage,
                  "searchDecksPlaceholder",
                )}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className={`w-full pl-9 pr-3 py-1.5 text-xs rounded-xl border outline-none transition-all ${
                  isDarkMode
                    ? "bg-[#1e1f20] border-gray-800 text-gray-200 focus:border-blue-500"
                    : "bg-white border-gray-200 text-gray-800 focus:border-blue-500"
                }`}
              />
            </div>
          </div>
        )}

        {/* Navigation list */}
        <div className="flex-1 overflow-y-auto px-2 pb-4 custom-scrollbar mt-2">
          {pinnedDecks.length > 0 && (
            <div>
              {isSidebarOpen && (
                <div className="py-1 px-3 flex items-center gap-1.5 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                  <Pin className="w-3 h-3 text-amber-500" />
                  <span>{getTranslation(uiLanguage, "pinnedDecks")}</span>
                </div>
              )}
              <div className="space-y-1 mt-1">
                {pinnedDecks.map((deck) => (
                  <DeckNavItem
                    key={deck.id}
                    deck={deck}
                    isActive={deck.id === activeDeckId}
                    isPinned={true}
                    isCollapsed={!isSidebarOpen}
                    uiLanguage={uiLanguage}
                    isDarkMode={isDarkMode}
                    onSelect={() => handleDeckSelect(deck.id)}
                    onTogglePin={() => onTogglePin(deck.id)}
                  />
                ))}
              </div>
              <Divider />
            </div>
          )}

          {/* Public Decks */}
          <div>
            {isSidebarOpen && (
              <div className="py-1 px-3 flex items-center gap-1.5 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                <Globe className="w-3 h-3 text-blue-500" />
                <span>{getTranslation(uiLanguage, "publicDecks")}</span>
              </div>
            )}
            <div className="space-y-1 mt-1">
              {publicDecks.map((deck) => (
                <DeckNavItem
                  key={deck.id}
                  deck={deck}
                  isActive={deck.id === activeDeckId}
                  isPinned={false}
                  isCollapsed={!isSidebarOpen}
                  uiLanguage={uiLanguage}
                  isDarkMode={isDarkMode}
                  onSelect={() => handleDeckSelect(deck.id)}
                  onTogglePin={() => onTogglePin(deck.id)}
                />
              ))}
            </div>
          </div>

          {/* User Decks */}
          {isSidebarOpen && (
            <>
              <Divider />
              <div>
                <div className="py-1 px-3 flex items-center justify-between text-xs font-semibold text-gray-400 uppercase tracking-wider">
                  <div className="flex items-center gap-1.5">
                    <FolderPlus className="w-3 h-3 text-purple-500" />
                    <span>{getTranslation(uiLanguage, "myDecks")}</span>
                  </div>
                  <span className="text-xs text-gray-400 font-normal">
                    ({userDecks.length})
                  </span>
                </div>

                <div className="space-y-1 mt-1">
                  {userDecks.length === 0 ? (
                    <div className="px-3 py-3 text-center text-xs text-gray-400 rounded-xl border border-dashed border-gray-300 dark:border-gray-800 my-1">
                      {getTranslation(uiLanguage, "noDecksFound")}
                    </div>
                  ) : (
                    userDecks.map((deck) => (
                      <DeckNavItem
                        key={deck.id}
                        deck={deck}
                        isActive={deck.id === activeDeckId}
                        isPinned={false}
                        isCollapsed={!isSidebarOpen}
                        uiLanguage={uiLanguage}
                        isDarkMode={isDarkMode}
                        onSelect={() => handleDeckSelect(deck.id)}
                        onTogglePin={() => onTogglePin(deck.id)}
                      />
                    ))
                  )}
                </div>
              </div>
            </>
          )}
        </div>

        {/* Footer Quick Stats & Controls */}
        <div
          className={`p-3 border-t border-gray-200/50 dark:border-gray-800/80 flex flex-col gap-2 ${smoothCss}`}
        >
          {isSidebarOpen && (
            <div
              onClick={toggleStats}
              className={`p-2.5 rounded-2xl cursor-pointer transition-all border ${
                isDarkMode
                  ? "bg-[#1e1f20] hover:bg-[#282a2c] border-gray-800"
                  : "bg-white hover:bg-gray-100 border-gray-200"
              }`}
            >
              <div className="flex items-center justify-between mb-1 text-xs">
                <span className="flex items-center gap-1.5 font-medium text-gray-700 dark:text-gray-300">
                  <BarChart2 className="w-3.5 h-3.5 text-blue-500" />
                  {getTranslation(uiLanguage, "overallProgress")}
                </span>
                <span className="font-semibold text-blue-600 dark:text-blue-400">
                  {totalPercentage}%
                </span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-800 rounded-full h-1.5 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-blue-500 to-indigo-500 h-full rounded-full transition-all duration-500"
                  style={{ width: `${totalPercentage}%` }}
                />
              </div>
            </div>
          )}

          <div
            className={`flex items-center ${
              isSidebarOpen
                ? "justify-between px-2.5 py-1.5 rounded-2xl bg-gray-100/80 dark:bg-gray-800/60 border border-gray-200/50 dark:border-gray-700/50 text-xs"
                : "justify-center"
            } ${smoothCss}`}
          >
            {isSidebarOpen && (
              <div className="flex items-center gap-1.5 text-gray-600 dark:text-gray-300 font-medium">
                <Globe className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                <span className="text-xs truncate">
                  {getTranslation(uiLanguage, "uiLanguage")}
                </span>
              </div>
            )}
            <LanguageSwitcher
              currentLanguage={uiLanguage}
              onLanguageChange={setUiLanguage}
              isCollapsed={!isSidebarOpen}
            />
          </div>

          <div
            className={`flex items-center ${
              isSidebarOpen ? "justify-end gap-1 pt-1" : "flex-col gap-2"
            } ${smoothCss}`}
          >
            <button
              onClick={onExportData}
              className="p-2 rounded-xl hover:bg-gray-200 dark:hover:bg-gray-800 text-gray-500 hover:text-gray-800 dark:hover:text-gray-200 transition-colors"
              title={getTranslation(uiLanguage, "exportData")}
            >
              <Download className="w-4 h-4" />
            </button>
            <button
              onClick={onImportData}
              className="p-2 rounded-xl hover:bg-gray-200 dark:hover:bg-gray-800 text-gray-500 hover:text-gray-800 dark:hover:text-gray-200 transition-colors"
              title={getTranslation(uiLanguage, "importData")}
            >
              <Upload className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};
