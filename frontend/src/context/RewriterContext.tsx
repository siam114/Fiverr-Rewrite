"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { INITIAL_HISTORY, INITIAL_NOTIFICATIONS } from "@/data/rewriter-data";
import { buildCustomRule } from "@/lib/restricted-words";
import type {
  HistoryItem,
  NotificationItem,
  RestrictedWordRule,
  ToastMessage,
  ToastVariant,
  UserPreferences,
} from "@/types/rewriter";

const STORAGE_KEYS = {
  history: "fiverr_rewriter_history_v1",
  preferences: "fiverr_rewriter_prefs_v1",
  customWords: "fiverr_rewriter_custom_words_v1",
  theme: "fiverr_rewriter_theme_v1",
};

export type ThemeMode = "dark" | "light";

const DEFAULT_PREFERENCES: UserPreferences = {
  defaultTone: "Professional",
  defaultStyle: "Natural Human English",
  defaultMaskStyle: "apostrophe",
  autoCopy: false,
  showWordCount: true,
};

interface RewriterContextValue {
  history: HistoryItem[];
  addHistoryItem: (item: Omit<HistoryItem, "id" | "createdAt">) => void;
  deleteHistoryItem: (id: string) => void;
  clearHistory: () => void;
  customWords: RestrictedWordRule[];
  addCustomWord: (rawWord: string) => boolean;
  removeCustomWord: (word: string) => void;
  notifications: NotificationItem[];
  unreadCount: number;
  markAllNotificationsRead: () => void;
  preferences: UserPreferences;
  updatePreferences: (patch: Partial<UserPreferences>) => void;
  toasts: ToastMessage[];
  pushToast: (title: string, description?: string, variant?: ToastVariant) => void;
  dismissToast: (id: string) => void;
  isSettingsOpen: boolean;
  setSettingsOpen: (open: boolean) => void;
  isBulkModalOpen: boolean;
  setBulkModalOpen: (open: boolean) => void;
  isCustomWordsOpen: boolean;
  setCustomWordsOpen: (open: boolean) => void;
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
}

const RewriterContext = createContext<RewriterContextValue | null>(null);

export function RewriterProvider({ children }: { children: ReactNode }) {
  const [history, setHistory] = useState<HistoryItem[]>(INITIAL_HISTORY);
  const [customWords, setCustomWords] = useState<RestrictedWordRule[]>([]);
  const [notifications, setNotifications] = useState<NotificationItem[]>(
    INITIAL_NOTIFICATIONS,
  );
  const [preferences, setPreferences] = useState<UserPreferences>(DEFAULT_PREFERENCES);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [isSettingsOpen, setSettingsOpen] = useState(false);
  const [isBulkModalOpen, setBulkModalOpen] = useState(false);
  const [isCustomWordsOpen, setCustomWordsOpen] = useState(false);
  const [theme, setThemeState] = useState<ThemeMode>("dark");
  const hydratedRef = useRef(false);

  const applyThemeClass = useCallback((nextTheme: ThemeMode) => {
    const root = document.documentElement;
    root.dataset.theme = nextTheme;
    root.classList.toggle("dark", nextTheme === "dark");
    root.classList.toggle("light", nextTheme === "light");
    root.style.colorScheme = nextTheme;
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const savedHistory = localStorage.getItem(STORAGE_KEYS.history);
        if (savedHistory) {
          const parsed = JSON.parse(savedHistory) as HistoryItem[];
          if (Array.isArray(parsed)) setHistory(parsed);
        }
        const savedPrefs = localStorage.getItem(STORAGE_KEYS.preferences);
        if (savedPrefs) {
          setPreferences((prev) => ({ ...prev, ...JSON.parse(savedPrefs) }));
        }
        const savedWords = localStorage.getItem(STORAGE_KEYS.customWords);
        if (savedWords) {
          const parsedWords = JSON.parse(savedWords) as RestrictedWordRule[];
          if (Array.isArray(parsedWords)) setCustomWords(parsedWords);
        }
        const savedTheme = localStorage.getItem(STORAGE_KEYS.theme);
        if (savedTheme === "light" || savedTheme === "dark") {
          setThemeState(savedTheme);
          applyThemeClass(savedTheme);
        } else {
          applyThemeClass("dark");
        }
      } catch {
        // Ignore storage read errors in restricted environments.
      } finally {
        hydratedRef.current = true;
      }
    }, 0);

    return () => window.clearTimeout(timer);
  }, [applyThemeClass]);

  useEffect(() => {
    if (!hydratedRef.current) return;
    try {
      localStorage.setItem(STORAGE_KEYS.history, JSON.stringify(history));
      localStorage.setItem(STORAGE_KEYS.preferences, JSON.stringify(preferences));
      localStorage.setItem(STORAGE_KEYS.customWords, JSON.stringify(customWords));
      localStorage.setItem(STORAGE_KEYS.theme, theme);
    } catch {
      // Ignore storage write errors.
    }
  }, [history, preferences, customWords, theme]);

  const setTheme = useCallback(
    (nextTheme: ThemeMode) => {
      setThemeState(nextTheme);
      applyThemeClass(nextTheme);
      try {
        localStorage.setItem(STORAGE_KEYS.theme, nextTheme);
      } catch {
        // Ignore storage write errors.
      }
    },
    [applyThemeClass],
  );

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => {
      const next: ThemeMode = prev === "dark" ? "light" : "dark";
      applyThemeClass(next);
      try {
        localStorage.setItem(STORAGE_KEYS.theme, next);
      } catch {
        // Ignore storage write errors.
      }
      return next;
    });
  }, [applyThemeClass]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const pushToast = useCallback(
    (title: string, description?: string, variant: ToastVariant = "success") => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-3), { id, title, description, variant }]);
      window.setTimeout(() => {
        dismissToast(id);
      }, 3400);
    },
    [dismissToast],
  );

  const addHistoryItem = useCallback(
    (item: Omit<HistoryItem, "id" | "createdAt">) => {
      const entry: HistoryItem = {
        ...item,
        id: `hist-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        createdAt: new Date().toISOString(),
      };
      setHistory((prev) => [entry, ...prev]);
    },
    [],
  );

  const deleteHistoryItem = useCallback(
    (id: string) => {
      setHistory((prev) => prev.filter((item) => item.id !== id));
      pushToast("History item removed", undefined, "info");
    },
    [pushToast],
  );

  const clearHistory = useCallback(() => {
    setHistory([]);
    pushToast("History cleared", undefined, "info");
  }, [pushToast]);

  const addCustomWord = useCallback(
    (rawWord: string) => {
      const rule = buildCustomRule(rawWord);
      if (!rule) {
        pushToast("Enter at least 2 letters", undefined, "error");
        return false;
      }
      setCustomWords((prev) => {
        if (prev.some((w) => w.word === rule.word)) return prev;
        return [rule, ...prev];
      });
      pushToast("Custom restricted word added", `${rule.word} will be converted automatically.`);
      return true;
    },
    [pushToast],
  );

  const removeCustomWord = useCallback(
    (word: string) => {
      setCustomWords((prev) => prev.filter((w) => w.word !== word));
      pushToast("Custom word removed", undefined, "info");
    },
    [pushToast],
  );

  const markAllNotificationsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }, []);

  const updatePreferences = useCallback((patch: Partial<UserPreferences>) => {
    setPreferences((prev) => ({ ...prev, ...patch }));
  }, []);

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <RewriterContext.Provider
      value={{
        history,
        addHistoryItem,
        deleteHistoryItem,
        clearHistory,
        customWords,
        addCustomWord,
        removeCustomWord,
        notifications,
        unreadCount,
        markAllNotificationsRead,
        preferences,
        updatePreferences,
        toasts,
        pushToast,
        dismissToast,
        isSettingsOpen,
        setSettingsOpen,
        isBulkModalOpen,
        setBulkModalOpen,
        isCustomWordsOpen,
        setCustomWordsOpen,
        theme,
        setTheme,
        toggleTheme,
      }}
    >
      {children}
    </RewriterContext.Provider>
  );
}

export function useRewriter() {
  const ctx = useContext(RewriterContext);
  if (!ctx) {
    throw new Error("useRewriter must be used inside RewriterProvider");
  }
  return ctx;
}
