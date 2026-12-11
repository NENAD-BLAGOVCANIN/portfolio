/** Every locale the site ships messages for, under `src/locales/<locale>/`. */
export const locales = ["en", "sr-Latn"] as const;

export type Locale = (typeof locales)[number];

/** The reference locale, and the fallback when nothing else matches. */
export const defaultLocale: Locale = "en";

/**
 * Each language in its own words, the way a language menu lists them - so
 * someone who can't read the current one can still find theirs.
 */
export const localeNames: Record<Locale, string> = {
  en: "English",
  "sr-Latn": "Srpski",
};

/** Holds the visitor's explicit choice; read on every request. */
export const LOCALE_COOKIE = "NEXT_LOCALE";

export function isLocale(value: string | null | undefined): value is Locale {
  return (locales as readonly string[]).includes(value ?? "");
}
