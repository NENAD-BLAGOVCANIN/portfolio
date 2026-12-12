import type { Localized } from "@/content/localized";

/*
 * MOCK CONTENT: placeholder copy for the About page, to be replaced with the
 * real details. The page reads everything from here, so filling this file in
 * is all it takes.
 */

/** The opening paragraphs, in order. */
export const story: Localized[] = [
  {
    en: "I'm a full-stack engineer who likes owning a product from the first schema to the last pixel. Most of my work sits where the backend meets the interface: APIs that are pleasant to build on, and screens that feel quick and obvious to use.",
    "sr-Latn": "Ja sam full-stack inženjer koji voli da vodi proizvod od prve šeme baze do poslednjeg piksela. Najveći deo mog rada je tamo gde se backend susreće sa interfejsom: API-ji na kojima je prijatno graditi i ekrani koji su brzi i jasni za korišćenje.",
  },
  {
    en: "I started out building websites for local businesses, moved on to product teams at software companies, and along the way built TaskCivic on my own, a platform that helps cities hear from their residents. Running my own product taught me to care about the whole picture: performance, accessibility, onboarding and the support inbox.",
    "sr-Latn": "Počeo sam praveći sajtove za lokalne firme, zatim prešao u produktne timove softverskih kompanija, a usput sam napravio TaskCivic, platformu koja pomaže gradovima da čuju svoje građane. Vođenje sopstvenog proizvoda naučilo me je da brinem o celoj slici: performansama, pristupačnosti, uvođenju korisnika i podršci.",
  },
  {
    en: "Right now I'm looking for a team building something people use every day, where I can take ownership of features end to end and keep raising the bar on quality.",
    "sr-Latn": "Trenutno tražim tim koji gradi nešto što ljudi koriste svaki dan, gde mogu da preuzmem funkcionalnosti od početka do kraja i da stalno podižem nivo kvaliteta.",
  },
];

export type FactKey = "location" | "experience" | "focus" | "workStyle" | "languages" | "availability";

/** "At a glance": one value per row. `experience` is filled in from the career start date. */
export const facts: { key: FactKey; value?: Localized }[] = [
  { key: "location", value: { en: "Sarajevo, BiH", "sr-Latn": "Sarajevo, BiH" } },
  { key: "experience" },
  { key: "focus", value: { en: "Full-stack web and mobile", "sr-Latn": "Full-stack web i mobilni razvoj" } },
  { key: "workStyle", value: { en: "Remote or hybrid, CET time zone", "sr-Latn": "Remote ili hibridno, CET vremenska zona" } },
  { key: "languages", value: { en: "Bosnian/Serbian (native), English (fluent)", "sr-Latn": "Bosanski/srpski (maternji), engleski (tečno)" } },
  { key: "availability", value: { en: "Open to full-time roles", "sr-Latn": "Otvoren za stalni posao" } },
];

export type PrincipleIcon = "ship" | "user" | "craft" | "team";

/** "How I work": short, each one a habit rather than an adjective. */
export const principles: { icon: PrincipleIcon; title: Localized; body: Localized }[] = [
  {
    icon: "ship",
    title: { en: "Ship small, ship often", "sr-Latn": "Male i česte isporuke" },
    body: {
      en: "I break work into pieces that can reach users in days, not months, and learn from each one.",
      "sr-Latn": "Posao delim na delove koji do korisnika stižu za nekoliko dana, a ne meseci, i učim iz svakog.",
    },
  },
  {
    icon: "user",
    title: { en: "Start from the user", "sr-Latn": "Polazim od korisnika" },
    body: {
      en: "Before writing code I want to know who it's for and what they're trying to get done.",
      "sr-Latn": "Pre nego što napišem kod, želim da znam za koga je i šta ta osoba pokušava da uradi.",
    },
  },
  {
    icon: "craft",
    title: { en: "Sweat the details", "sr-Latn": "Pažnja prema detaljima" },
    body: {
      en: "Loading states, empty states, keyboard support, dark mode: the small things are most of the experience.",
      "sr-Latn": "Stanja učitavanja, prazna stanja, tastatura, tamna tema: sitnice čine najveći deo iskustva.",
    },
  },
  {
    icon: "team",
    title: { en: "Write things down", "sr-Latn": "Zapisujem stvari" },
    body: {
      en: "Clear PRs, short design notes and honest status updates keep a team moving without meetings.",
      "sr-Latn": "Jasni PR-ovi, kratke beleške o dizajnu i iskreni izveštaji drže tim u pokretu bez sastanaka.",
    },
  },
];

/**
 * "Toolbox": what I reach for, grouped. Names are not translated. Real: taken
 * from what TaskCivic and Livesuit are built with.
 */
export const skillGroups: { label: Localized; items: string[] }[] = [
  {
    label: { en: "Frontend", "sr-Latn": "Frontend" },
    items: ["TypeScript", "React", "Next.js", "Vite", "Tailwind CSS", "shadcn/ui", "React Query", "next-intl"],
  },
  {
    label: { en: "Mobile", "sr-Latn": "Mobilno" },
    items: ["React Native", "Expo", "Expo Router", "EAS"],
  },
  {
    label: { en: "Backend", "sr-Latn": "Backend" },
    items: ["Node.js", "Express", "PostgreSQL", "Prisma", "Zod", "OpenAPI", "Python"],
  },
  {
    label: { en: "AI", "sr-Latn": "AI" },
    items: ["Claude API", "Tool use"],
  },
  {
    label: { en: "Infrastructure", "sr-Latn": "Infrastruktura" },
    items: ["Docker", "nginx", "Zitadel", "MinIO (S3)", "restic", "GitHub Actions"],
  },
  {
    label: { en: "Testing", "sr-Latn": "Testiranje" },
    items: ["Vitest", "Supertest"],
  },
];

/** "Education": newest first. */
export const education: { title: Localized; school: Localized; period: string }[] = [
  {
    title: { en: "BSc, Computer Science", "sr-Latn": "Bachelor, računarske nauke" },
    school: { en: "University of Sarajevo", "sr-Latn": "Univerzitet u Sarajevu" },
    period: "2018 – 2022",
  },
];

/** "Outside of work": a few short phrases. */
export const interests: Localized[] = [
  { en: "Hiking the mountains around Sarajevo", "sr-Latn": "Planinarenje po planinama oko Sarajeva" },
  { en: "Photography", "sr-Latn": "Fotografija" },
  { en: "Reading about product design", "sr-Latn": "Čitanje o dizajnu proizvoda" },
  { en: "Football on weekends", "sr-Latn": "Fudbal vikendom" },
];
