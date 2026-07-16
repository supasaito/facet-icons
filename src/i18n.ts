/**
 * i18n loader. The active language follows Obsidian's UI language
 * (localStorage "language"), then the browser/OS locale, then English.
 * Any string missing from a locale falls back to English.
 *
 * Dictionaries live in `./locales/<code>.ts` and are registered in
 * `./locales/index.ts`.
 */
import { Translations } from './locales/types';
import { LOCALES, en } from './locales';

export type { Translations } from './locales/types';

/** Raw value Obsidian stores for its UI language (null means English default). */
export const rawLanguage: string | null =
  typeof window !== 'undefined'
    ? window.localStorage.getItem('language')
    : null;

/** Browser/OS locale (follows the system language in Electron), e.g. "ru-RU". */
export const browserLanguage: string | null =
  typeof navigator !== 'undefined' ? navigator.language : null;

/** Returns the matching dictionary code for a raw code, or null. */
function matchLocale(code: string | null | undefined): string | null {
  if (!code) return null;
  const raw = code.toLowerCase();
  if (LOCALES[raw]) return raw;
  const base = raw.split('-')[0] ?? raw;
  if (LOCALES[base]) return base;
  return null;
}

/**
 * Resolves the best available dictionary. Priority:
 *   1. Obsidian's UI language (if the user chose one)
 *   2. The browser/OS locale (used when Obsidian is on its English default)
 *   3. English
 */
export function detectLocale(): string {
  return matchLocale(rawLanguage) ?? matchLocale(browserLanguage) ?? 'en';
}

/** The dictionary code actually in use (after fallback). */
export const currentLocale: string = detectLocale();

function buildTranslations(): Translations {
  const locale = LOCALES[currentLocale];
  // Shallow-merge over English so any missing key falls back to English.
  // `categories` is merged one level deeper for the same reason.
  return {
    ...en,
    ...locale,
    categories: { ...en.categories, ...(locale?.categories ?? {}) },
  };
}

/** Resolved strings for the current Obsidian language. */
export const t: Translations = buildTranslations();
