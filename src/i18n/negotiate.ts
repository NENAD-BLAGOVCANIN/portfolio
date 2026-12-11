import { locales, type Locale } from "./config";

/**
 * Primary language subtags served in Serbian Latin. Montenegrin, Bosnian,
 * Croatian and Serbo-Croatian readers read it without effort, and are better
 * served by it than by English. Any script of Serbian lands here too: Latin is
 * the only one shipped.
 */
const SERBIAN_LATIN_LANGUAGES = ["sr", "sh", "cnr", "bs", "hr"];

/** The shipped locale a primary language subtag is read in, if any. */
function localeFor(language: string): Locale | null {
  if (SERBIAN_LATIN_LANGUAGES.includes(language)) return "sr-Latn";
  return (locales as readonly string[]).includes(language) ? (language as Locale) : null;
}

/**
 * The browser's most preferred language among the shipped ones, from its
 * `Accept-Language` header, if it prefers any of them at all.
 */
export function negotiate(acceptLanguage: string | null): Locale | null {
  if (!acceptLanguage) return null;

  const ranked = acceptLanguage
    .split(",")
    .map((part) => {
      const [tag, ...params] = part.trim().split(";");
      const q = params.find((param) => param.trim().startsWith("q="));
      return { tag: tag.toLowerCase(), q: q ? Number(q.trim().slice(2)) : 1 };
    })
    .filter(({ tag, q }) => tag && q > 0)
    .sort((a, b) => b.q - a.q);

  for (const { tag } of ranked) {
    const locale = localeFor(tag.split("-")[0]);
    if (locale) return locale;
  }

  return null;
}
