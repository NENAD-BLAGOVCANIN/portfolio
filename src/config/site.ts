import type * as React from "react";

import { GithubIcon } from "@/components/icons/github";

export const siteConfig = {
  name: "Nenad Blagovcanin",
  initials: "NB",
  /**
   * Shown as the pill in the header. Set `available: false` to hide it. Its
   * text, the role and the nav labels are under `layout` in `src/locales/`.
   */
  availability: { available: true },
  /** Mock: drop a real file at public/resume.pdf. */
  resumeUrl: "/resume.pdf",
  /**
   * `section` is the id the link scrolls to on the home page, which is how the
   * header knows which link to highlight. Writing is its own page (mock).
   */
  nav: [
    { key: "work", href: "/#work", section: "work" },
    { key: "about", href: "/#about", section: "about" },
    { key: "experience", href: "/#experience", section: "experience" },
    { key: "writing", href: "/writing", section: null },
  ],
  contactHref: "/#contact",
  socials: [
    { label: "GitHub", href: "https://github.com/NENAD-BLAGOVCANIN", icon: GithubIcon },
  ] satisfies { label: string; href: string; icon: React.ComponentType<React.ComponentProps<"svg">> }[],
} as const;
