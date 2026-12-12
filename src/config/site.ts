import type * as React from "react";

import { Mail } from "lucide-react";

import { GithubIcon } from "@/components/icons/github";
import { LinkedinIcon } from "@/components/icons/linkedin";

export const siteConfig = {
  name: "Nenad Blagov",
  email: "nenadblagovcanin2@gmail.com",
  /** The full profile URL, for the About page's LinkedIn button; null hides it. */
  linkedinUrl: "https://www.linkedin.com/in/nenad-blagovcanin/" as string | null,
  /**
   * When the career started (Singularity, Aug 2022), as YYYY-MM. The hero's
   * "N+ years of experience" counts whole years from here, so it ticks over on
   * its own.
   */
  careerStart: "2022-08",
  /** The hero's "Core stack" row, from what recent projects are built with. */
  stack: ["TypeScript", "React", "Next.js", "React Native", "Node.js", "Python", "PostgreSQL", "Docker"],
  initials: "NB",
  /**
   * Shown as the pill in the header. Set `available: false` to hide it. Its
   * text, the role and the nav labels are under `layout` in `src/locales/`.
   */
  availability: { available: true },
  /** This site's own repository, linked from the colophon. */
  sourceUrl: "https://github.com/NENAD-BLAGOVCANIN/portfolio",
  /** Mock: drop a real file at public/resume.pdf. */
  resumeUrl: "/resume.pdf",
  /** Every link is a page; labels are under `layout.nav.<key>`. */
  nav: [
    { key: "home", href: "/" },
    { key: "about", href: "/about" },
    { key: "experience", href: "/experience" },
    { key: "projects", href: "/projects" },
    { key: "services", href: "/services" },
  ],
  /** Where "Contact Me" goes: the contact form. */
  contactHref: "/contact",
  socials: [
    { label: "GitHub", href: "https://github.com/NENAD-BLAGOVCANIN", icon: GithubIcon },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/nenad-blagovcanin/", icon: LinkedinIcon },
    { label: "Email", href: "mailto:nenadblagovcanin2@gmail.com", icon: Mail },
  ] satisfies { label: string; href: string; icon: React.ComponentType<React.ComponentProps<"svg">> }[],
} as const;
