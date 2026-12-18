import type { Dialect, Language, ServiceId } from "@/content/types";

export const PREFS_COOKIE = "redshift_prefs";

export type Theme = "light" | "dark";

export type Prefs = {
  dialect: Dialect;
  language: Language;
  service: ServiceId;
  theme: Theme;
};

export const defaultPrefs: Prefs = {
  dialect: "general",
  language: "en",
  service: "glue",
  theme: "light",
};

export function parsePrefs(raw: string | undefined): Prefs {
  if (!raw) return defaultPrefs;
  try {
    const value = JSON.parse(raw) as Partial<Prefs>;
    const dialect =
      value.dialect === "data-engineer" || value.dialect === "general"
        ? value.dialect
        : defaultPrefs.dialect;
    const language =
      value.language === "en" || value.language === "banglish"
        ? value.language
        : defaultPrefs.language;
    const service =
      value.service === "iam" || value.service === "s3" || value.service === "glue"
        ? value.service
        : defaultPrefs.service;
    const theme = value.theme === "dark" ? "dark" : "light";
    return { dialect, language, service, theme };
  } catch {
    return defaultPrefs;
  }
}

export function writePrefsCookie(prefs: Prefs) {
  const payload = encodeURIComponent(JSON.stringify(prefs));
  document.cookie = `${PREFS_COOKIE}=${payload}; Path=/; Max-Age=2592000; SameSite=Lax`;
}
