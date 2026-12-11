/**
 * Where the visitor's theme choice is kept.
 *
 * It lives in this plain module rather than in `lib/theme-context.tsx`, which
 * is a `"use client"` file: importing a value from a client module into a
 * server component yields a client *reference*, not the value. The blocking
 * script in `app/layout.tsx` is built on the server, and interpolating the key
 * from there produced `localStorage.getItem(undefined)` - a script that could
 * never find a stored choice and so always fell back to the OS.
 */
export const THEME_STORAGE_KEY = "portfolio-theme";

/**
 * Reads a theme colour off the document root as a literal string.
 *
 * Almost everything takes its colour from a Tailwind class, but a few things
 * paint themselves - a Google Maps symbol is handed a colour, not a class -
 * and this keeps `globals.css` the single place any colour is written down.
 *
 * Returns an empty string on the server, and before the stylesheet has
 * applied; callers that run in either place should say what to do instead.
 */
export function themeColor(token: `--${string}`): string {
  if (typeof window === "undefined") return "";

  return getComputedStyle(document.documentElement)
    .getPropertyValue(token)
    .trim();
}
