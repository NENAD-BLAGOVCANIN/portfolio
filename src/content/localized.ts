import type { Locale } from "@/i18n/config";

/**
 * Text written once per language. Content lives in `src/content/` rather than
 * in the message files because it is data - entries get added and reordered -
 * and each entry's languages are easier to keep in step side by side.
 */
export type Localized = Record<Locale, string>;

export function localize(text: Localized, locale: string): string {
  return text[locale as Locale] ?? text.en;
}
