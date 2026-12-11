"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Check, Languages, Loader2 } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MenuRow } from "@/components/ui/menu-row";
import { LOCALE_COOKIE, localeNames, locales, type Locale } from "@/i18n/config";
import { cn } from "@/lib/utils";

const ONE_YEAR_IN_SECONDS = 60 * 60 * 24 * 365;

/**
 * Saves the choice where `i18n/request.ts` reads it, then re-renders the page
 * on the server in the new language. A refresh rather than a reload: the
 * page keeps its scroll position and anything typed into it.
 */
function useSetLocale() {
  const router = useRouter();
  const [isPending, startTransition] = React.useTransition();

  const setLocale = (locale: Locale) => {
    document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=${ONE_YEAR_IN_SECONDS}; samesite=lax`;
    startTransition(() => router.refresh());
  };

  return { setLocale, isPending };
}

/**
 * Switches the language the site is shown in.
 *
 * Each language is listed in its own words, so someone landed on a language
 * they can't read can still find theirs.
 */
export function LanguageSwitcher({ className }: { className?: string }) {
  const t = useTranslations("layout.language");
  const current = useLocale();
  const { setLocale, isPending } = useSetLocale();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className={className}
          aria-label={t("change")}
          disabled={isPending}
        >
          {isPending ? <Loader2 className="animate-spin" /> : <Languages />}
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-40">
        {locales.map((locale) => (
          <DropdownMenuItem key={locale} lang={locale} onSelect={() => setLocale(locale)}>
            {localeNames[locale]}
            {current === locale && <Check className="ml-auto size-4 text-foreground" />}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

/** The same choice laid out in the page, for the mobile menu. */
export function LanguageMenuRows({ className }: { className?: string }) {
  const current = useLocale();
  const { setLocale, isPending } = useSetLocale();

  return (
    <div className={cn("flex flex-col gap-0.5", className)}>
      {locales.map((locale) => (
        <MenuRow
          key={locale}
          icon={Languages}
          lang={locale}
          onClick={() => setLocale(locale)}
          aria-pressed={current === locale}
          disabled={isPending}
        >
          {localeNames[locale]}
          {current === locale && <Check className="ml-auto size-4 text-foreground" />}
        </MenuRow>
      ))}
    </div>
  );
}
