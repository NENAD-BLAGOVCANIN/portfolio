import type * as React from "react";

import { GithubIcon } from "@/components/icons/github";

export const siteConfig = {
  name: "Nenad Blagovcanin",
  title: "Nenad Blagovcanin — Portfolio",
  initials: "NB",
  role: "Software Developer",
  description: "Software developer portfolio.",
  /** Shown as the pill in the header. Set `available: false` to hide it. */
  availability: { available: true, label: "Available for work" },
  /** Mock: drop a real file at public/resume.pdf. */
  resumeUrl: "/resume.pdf",
  /**
   * `section` is the id the link scrolls to on the home page, which is how the
   * header knows which link to highlight. Writing is its own page (mock).
   */
  nav: [
    { label: "Work", href: "/#work", section: "work" },
    { label: "About", href: "/#about", section: "about" },
    { label: "Experience", href: "/#experience", section: "experience" },
    { label: "Writing", href: "/writing", section: null },
  ],
  socials: [
    { label: "GitHub", href: "https://github.com/NENAD-BLAGOVCANIN", icon: GithubIcon },
  ] satisfies { label: string; href: string; icon: React.ComponentType<React.ComponentProps<"svg">> }[],
} as const;
