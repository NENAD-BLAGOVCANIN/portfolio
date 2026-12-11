import type * as React from "react";

import { GithubIcon } from "@/components/icons/github";

export const siteConfig = {
  name: "Nenad Blagovcanin",
  title: "Nenad Blagovcanin — Portfolio",
  description: "Software developer portfolio.",
  nav: [
    { label: "About", href: "/#about" },
    { label: "Projects", href: "/#projects" },
    { label: "Contact", href: "/#contact" },
  ],
  socials: [
    { label: "GitHub", href: "https://github.com/NENAD-BLAGOVCANIN", icon: GithubIcon },
  ] satisfies { label: string; href: string; icon: React.ComponentType<React.ComponentProps<"svg">> }[],
} as const;
