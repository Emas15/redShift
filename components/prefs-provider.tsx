"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import type { Dialect, Language, ServiceId } from "@/content/types";
import {
  defaultPrefs,
  parsePrefs,
  PREFS_COOKIE,
  writePrefsCookie,
  type Prefs,
  type Theme,
} from "@/lib/prefs";

type PrefsContextValue = {
  prefs: Prefs;
  setDialect: (dialect: Dialect) => void;
  setLanguage: (language: Language) => void;
  setService: (service: ServiceId) => void;
  setTheme: (theme: Theme) => void;
};

const PrefsContext = createContext<PrefsContextValue | null>(null);
const PREFS_EVENT = "redshift-prefs";

let cachedRaw = "";
let cachedPrefs: Prefs = defaultPrefs;

function readRawCookie() {
  const match = document.cookie
    .split("; ")
    .find((row) => row.startsWith(`${PREFS_COOKIE}=`));
  return match ? match.slice(PREFS_COOKIE.length + 1) : "";
}

function shownPrefs(prefs: Prefs): Prefs {
  // Banglish is paused. Stored choice stays, the screen stays English.
  return prefs.language === "en" ? prefs : { ...prefs, language: "en" };
}

function getSnapshot() {
  const raw = readRawCookie();
  if (raw === cachedRaw) return cachedPrefs;
  cachedRaw = raw;
  cachedPrefs = shownPrefs(raw ? parsePrefs(decodeURIComponent(raw)) : defaultPrefs);
  return cachedPrefs;
}

function getServerSnapshot() {
  return defaultPrefs;
}

function subscribe(onStoreChange: () => void) {
  window.addEventListener(PREFS_EVENT, onStoreChange);
  return () => window.removeEventListener(PREFS_EVENT, onStoreChange);
}

function updatePrefs(patch: Partial<Prefs>) {
  const current = getSnapshot();
  const next = { ...current, ...patch };
  if (
    next.dialect === current.dialect &&
    next.language === current.language &&
    next.service === current.service &&
    next.theme === current.theme
  ) {
    return;
  }
  writePrefsCookie(next);
  cachedRaw = readRawCookie();
  cachedPrefs = shownPrefs(next);
  window.dispatchEvent(new Event(PREFS_EVENT));
}

export function PrefsProvider({ children }: { children: ReactNode }) {
  const prefs = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    document.documentElement.dataset.theme = prefs.theme;
  }, [prefs.theme]);

  const value = useMemo<PrefsContextValue>(
    () => ({
      prefs,
      setDialect: (dialect) => updatePrefs({ dialect }),
      setLanguage: (language) => updatePrefs({ language }),
      setService: (service) => updatePrefs({ service }),
      setTheme: (theme) => updatePrefs({ theme }),
    }),
    [prefs],
  );

  return <PrefsContext.Provider value={value}>{children}</PrefsContext.Provider>;
}

export function usePrefs() {
  const value = useContext(PrefsContext);
  if (!value) {
    throw new Error("usePrefs must be used inside PrefsProvider");
  }
  return value;
}
