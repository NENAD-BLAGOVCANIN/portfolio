import type { StaticImageData } from "next/image";

import blokpilotHome from "@/assets/projects/blokpilot-home.webp";
import blokpilotLanding from "@/assets/projects/blokpilot-landing.webp";
import taskcivicLanding from "@/assets/projects/taskcivic-landing.webp";
import livesuitSite from "@/assets/projects/livesuit-site.webp";
import type { Localized } from "@/content/localized";

export interface Project {
  slug: string;
  title: string;
  summary: Localized;
  /** A screenshot in the shape of 1200 x 710, at that size or twice it. */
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
    slug: "blokpilot",
    title: "BlokPilot",
    summary: {
      en: "A sales platform for real estate developers. Buyers browse homes with live prices and availability, and walk through apartments in 3D tours built from floor plans. The sales team runs it all from an admin panel.",
      "sr-Latn": "Prodajna platforma za investitore u stanogradnji. Kupci pregledaju stanove sa aktuelnim cenama i dostupnošću i šetaju kroz 3D obilaske napravljene iz tlocrta. Prodajni tim sve vodi iz admin panela.",
    },
    image: blokpilotHome,
    stack: ["Next.js", "Three.js", "Express", "PostgreSQL", "Claude API"],
    liveUrl: "https://demo.blokpilot.com",
    caseStudy: "blokpilot",
    featured: true,
  },
  {
    slug: "blokpilot-landing",
    title: "BlokPilot · Product site",
    summary: {
      en: "The marketing site for BlokPilot. It explains the product to developers with no technical background, lets them try a live demo, and covers pricing and onboarding, in six languages with light and dark themes.",
      "sr-Latn": "Prezentacioni sajt za BlokPilot. Objašnjava proizvod investitorima bez tehničkog znanja, daje im demo verziju uživo i pokriva cene i uvođenje, na šest jezika, sa svetlom i tamnom temom.",
    },
    image: blokpilotLanding,
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui"],
    liveUrl: "https://blokpilot.com",
    caseStudy: "blokpilot",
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
