import type { Locale } from "@/i18n/config";
import type messages from "@/locales/en";

/*
 * Types next-intl's `useTranslations` / `getTranslations` against the English
 * messages, so a mistyped key or namespace fails the build.
 */
declare module "next-intl" {
  interface AppConfig {
    Locale: Locale;
    Messages: typeof messages;
  }
}
