import { cookies, headers } from "next/headers";
import { getRequestConfig } from "next-intl/server";

import type { Messages } from "@/locales/en";

import { LOCALE_COOKIE, defaultLocale, isLocale, type Locale } from "./config";
import { negotiate } from "./negotiate";

/** The visitor's own pick from a language menu, if it is one we ship. */
async function chosenLocale(): Promise<Locale | null> {
  const chosen = (await cookies()).get(LOCALE_COOKIE)?.value;
  return isLocale(chosen) ? chosen : null;
}

/** One locale's messages, as shipped. */
async function loadMessages(locale: Locale): Promise<Messages> {
  return (await import(`../locales/${locale}/index.ts`)).default;
}

/**
 * The locale and messages for one request, read by next-intl wherever a
 * server component or `generateMetadata` asks for translations.
 *
 * URLs carry no locale, so the same address serves every language. An
 * explicit choice from the language menu wins; otherwise the browser's own
 * language, if we ship it; otherwise English.
 */
export default getRequestConfig(async () => {
  const locale =
    (await chosenLocale()) ??
    negotiate((await headers()).get("accept-language")) ??
    defaultLocale;

  return {
    locale,
    messages: await loadMessages(locale),
  };
});
