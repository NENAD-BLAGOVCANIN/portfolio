"use client";

import * as React from "react";

import { THEME_STORAGE_KEY } from "@/lib/theme";

/**
 * What the visitor chose. `system` is the default and is not a resolved
 * value - it defers to the OS, and follows it if it changes while the page is
 * open.
 */
export type ThemePreference = "light" | "dark" | "system";

/** What that choice actually renders as, once the OS has been consulted. */
export type ResolvedTheme = "light" | "dark";

const DARK_QUERY = "(prefers-color-scheme: dark)";

interface ThemeContextValue {
  /** The stored choice, including `system`. */
  theme: ThemePreference;
  /** What is actually on screen. Null until mounted - see `ThemeProvider`. */
  resolvedTheme: ResolvedTheme | null;
  setTheme: (theme: ThemePreference) => void;
}

const ThemeContext = React.createContext<ThemeContextValue>({
  theme: "system",
  resolvedTheme: null,
  setTheme: () => {},
});

function systemTheme(): ResolvedTheme {
  return window.matchMedia(DARK_QUERY).matches ? "dark" : "light";
}

function storedTheme(): ThemePreference {
  try {
    const value = localStorage.getItem(THEME_STORAGE_KEY);
    return value === "light" || value === "dark" ? value : "system";
  } catch {
    // Private browsing, or storage blocked entirely. Not a reason to fail.
    return "system";
  }
}

/**
 * Holds the theme choice and keeps the `dark` class on <html> in step with it.
 *
 * The class itself is first set by a blocking script in the document head, not
 * here - by the time React runs, the page has already painted, and a theme
 * applied in an effect is a white flash on every load for anyone in dark mode.
 * This provider's job is the choice and everything after it.
 *
 * `resolvedTheme` is deliberately null on the server and on the first client
 * render: the server cannot know what the OS prefers, so anything rendered
 * from it would not match what the browser has already put on screen.
 * Consumers render a placeholder of the same size until it arrives.
 */
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = React.useState<ThemePreference>("system");
  const [resolvedTheme, setResolvedTheme] =
    React.useState<ResolvedTheme | null>(null);

  // Adopt what the blocking script already decided, rather than re-deciding.
  React.useEffect(() => {
    const preference = storedTheme();
    // Deliberately after mount: storage and the OS preference are unknown on
    // the server, and reading them during render would break hydration.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setThemeState(preference);
    setResolvedTheme(preference === "system" ? systemTheme() : preference);
  }, []);

  // Follow the OS while the choice is `system` - someone switching their Mac
  // to dark at sunset should not have to reload the page.
  React.useEffect(() => {
    if (theme !== "system") return;

    const query = window.matchMedia(DARK_QUERY);
    const onChange = () => setResolvedTheme(systemTheme());

    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, [theme]);

  // The one place the class is written after first paint.
  React.useEffect(() => {
    if (resolvedTheme === null) return;
    document.documentElement.classList.toggle("dark", resolvedTheme === "dark");
  }, [resolvedTheme]);

  const setTheme = React.useCallback((next: ThemePreference) => {
    setThemeState(next);
    setResolvedTheme(next === "system" ? systemTheme() : next);

    try {
      if (next === "system") {
        localStorage.removeItem(THEME_STORAGE_KEY);
      } else {
        localStorage.setItem(THEME_STORAGE_KEY, next);
      }
    } catch {
      // The choice still applies for this page; it just won't be remembered.
    }
  }, []);

  const value = React.useMemo(
    () => ({ theme, resolvedTheme, setTheme }),
    [theme, resolvedTheme, setTheme],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  return React.useContext(ThemeContext);
}
