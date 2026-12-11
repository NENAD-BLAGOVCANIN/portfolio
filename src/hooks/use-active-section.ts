"use client";

import * as React from "react";

/**
 * Which of the given section ids is currently in the reading zone - a band
 * just below the sticky header. Returns null when none is, e.g. at the very
 * top of the page or on a page that doesn't have those sections.
 */
export function useActiveSection(ids: string[]): string | null {
  const [active, setActive] = React.useState<string | null>(null);
  const key = ids.join(",");

  React.useEffect(() => {
    const elements = key
      .split(",")
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      // A thin band 30-40% down the viewport: the section crossing it wins.
      { rootMargin: "-30% 0px -60% 0px" },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [key]);

  return active;
}
