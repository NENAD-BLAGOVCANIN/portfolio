import type { StaticImageData } from "next/image";

import taskcivicCitizen from "@/assets/projects/taskcivic-citizen.webp";
import taskcivicLanding from "@/assets/projects/taskcivic-landing.webp";
import livesuitSite from "@/assets/projects/livesuit-site.webp";
import type { Localized } from "@/content/localized";

export interface Project {
  slug: string;
  title: string;
  summary: Localized;
  /** A screenshot, 1200 x 710 (about 16:10). */
  image: StaticImageData;
  stack: string[];
  liveUrl?: string;
  codeUrl?: string;
  /** Slug of the case study under `src/content/case-studies/`, if it has one. */
  caseStudy?: string;
  /** Shown on the home page; keep it to three. */
  featured?: boolean;
}

export const projects: Project[] = [
  {
    slug: "taskcivic-citizen",
    title: "TaskCivic · City app",
    summary: {
      en: "The app residents use to report what they notice in their city, follow each report through to the fix, and see everything on a live map. Runs per city, in the city's own name and colours.",
      "sr-Latn": "Aplikacija u kojoj građani prijavljuju ono što primete u svom gradu, prate svaku prijavu do rešenja i vide sve na mapi uživo. Radi za svaki grad posebno, pod imenom i u bojama grada.",
    },
    image: taskcivicCitizen,
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://sarajevo.taskcivic.com",
    caseStudy: "taskcivic",
    featured: true,
  },
  {
    slug: "taskcivic-landing",
    title: "TaskCivic · Product site",
    summary: {
      en: "The marketing site for TaskCivic, a smart-city platform: live demos, pricing and onboarding, in six languages with light and dark themes.",
      "sr-Latn": "Prezentacioni sajt za TaskCivic, platformu za pametne gradove: demo verzije uživo, cene i uvođenje, na šest jezika, sa svetlom i tamnom temom.",
    },
    image: taskcivicLanding,
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui"],
    liveUrl: "https://taskcivic.com",
    caseStudy: "taskcivic",
    featured: true,
  },
  {
    slug: "livesuit",
    title: "Livesuit",
    summary: {
      en: "A personal operating system for goals, tasks, routines and challenges, with an AI assistant that turns a sentence into entries and writes each day's briefing. Mobile, web and desktop on one API. In private development.",
      "sr-Latn": "Lični operativni sistem za ciljeve, zadatke, rutine i izazove, sa AI asistentom koji rečenicu pretvara u unose i piše dnevni pregled. Mobilna, web i desktop aplikacija na jednom API-ju. U privatnom razvoju.",
    },
    image: livesuitSite,
    stack: ["React Native", "Express", "PostgreSQL", "Claude API"],
    liveUrl: "https://livesuit.app",
    caseStudy: "livesuit",
    featured: true,
  },
];
