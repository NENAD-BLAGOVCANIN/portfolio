"use client";

import * as React from "react";
import { Check, Monitor, Moon, Sun, type LucideIcon } from "lucide-react";
import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MenuRow } from "@/components/ui/menu-row";
import { useTheme, type ThemePreference } from "@/lib/theme-context";
import { cn } from "@/lib/utils";

/** Each option is labelled under `layout.theme.<value>`. */
const OPTIONS: { value: ThemePreference; icon: LucideIcon }[] = [
  { value: "light", icon: Sun },
  { value: "dark", icon: Moon },
  { value: "system", icon: Monitor },
];

/**
 * Switches the site between light and dark, or hands the choice back to the OS.
 *
 * Three options rather than a two-way flip: `system` is the default, and a
 * plain toggle has nowhere to put it - once you have flipped the switch once
 * you can never get back to following the OS. It is a dropdown rather than a
 * segmented control so it fits the header as a single 36px icon button.
 */
export function ThemeToggle({ className }: { className?: string }) {
  const t = useTranslations("layout.theme");
  const { theme, resolvedTheme, setTheme } = useTheme();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className={className}
          aria-label={t("change")}
        >
          {/*
           * `resolvedTheme` is null until mounted, because the server cannot
           * know what the OS prefers. The button keeps its size and renders
           * nothing inside rather than guessing and swapping the icon out from
           * under the visitor on hydration.
           */}
          {resolvedTheme === null ? (
            <span className="size-4" />
          ) : resolvedTheme === "dark" ? (
            <Moon />
          ) : (
            <Sun />
          )}
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-40">
        {OPTIONS.map((option) => (
          <DropdownMenuItem
            key={option.value}
            onSelect={() => setTheme(option.value)}
          >
            <option.icon />
            {t(option.value)}
            {theme === option.value && (
              <Check className="ml-auto size-4 text-foreground" />
            )}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

/**
 * The same choice laid out in the page, for the mobile menu - which is already
 * a list of rows, and has the width a dropdown was saving.
 */
export function ThemeMenuRows({ className }: { className?: string }) {
  const t = useTranslations("layout.theme");
  const { theme, setTheme } = useTheme();

  return (
    <div className={cn("flex flex-col gap-0.5", className)}>
      {OPTIONS.map((option) => (
        <MenuRow
          key={option.value}
          icon={option.icon}
          onClick={() => setTheme(option.value)}
          aria-pressed={theme === option.value}
        >
          {t(option.value)}
          {theme === option.value && (
            <Check className="ml-auto size-4 text-foreground" />
          )}
        </MenuRow>
      ))}
    </div>
  );
}
