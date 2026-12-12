import * as icons from "simple-icons";

import { cn } from "@/lib/utils";

type SimpleIcon = { title: string; slug: string; path: string; hex: string };

/** Every Simple Icons logo by slug. Server-only, so none of it ships to the browser. */
const bySlug = new Map<string, SimpleIcon>(
  Object.values(icons as Record<string, unknown>)
    .filter((icon): icon is SimpleIcon => typeof icon === "object" && icon !== null && "slug" in icon)
    .map((icon) => [icon.slug, icon]),
);

/**
 * The brand colour, unless it is so dark or so light that it would vanish on
 * one of the themes (Next.js and Express are pure black): those keep the
 * text colour.
 */
export function brandColor(slug: string): string | undefined {
  const hex = bySlug.get(slug)?.hex;
  if (!hex) return undefined;
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return luminance < 0.12 || luminance > 0.9 ? undefined : `#${hex}`;
}

/** A tool's logo, monochrome in the current text colour. */
export function TechIcon({ slug, className }: { slug: string; className?: string }) {
  const icon = bySlug.get(slug);
  if (!icon) return null;
  return (
    <svg role="img" viewBox="0 0 24 24" aria-hidden className={cn("size-6 fill-current", className)}>
      <path d={icon.path} />
    </svg>
  );
}
