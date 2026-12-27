import type { CaseStudy } from "@/content/case-studies/types";
import { screenshots } from "@/content/screenshots";

/*
 * The Livesuit case study. Figures and claims come from the Livesuit
 * repositories (Dec 2026): commits from git, tests from the API's test
 * folders, models from the Prisma schema. It is young and moving fast, so
 * these numbers go stale quickly.
 */
export const livesuit: CaseStudy = {
  slug: "livesuit",
  title: "Livesuit",
  status: { en: "In private development", "sr-Latn": "U privatnom razvoju" },
  summary: {
    en: "A personal operating system for ambitious people: goals, tasks, routines and challenges in one place, with an AI assistant that turns a sentence into entries and writes a short briefing for each day. Mobile, web and desktop on one API, built on my own.",
    "sr-Latn": "Lični operativni sistem za ambiciozne ljude: ciljevi, zadaci, rutine i izazovi na jednom mestu, uz AI asistenta koji rečenicu pretvara u unose i za svaki dan piše kratak pregled. Mobilna, web i desktop aplikacija na jednom API-ju, sve sam napravio sam.",
  },
  hero: screenshots.livesuitSite,
  links: [{ label: { en: "livesuit.app", "sr-Latn": "livesuit.app" }, href: "https://livesuit.app" }],

  meta: [
    {
      label: { en: "Role", "sr-Latn": "Uloga" },
      value: { en: "Sole engineer: product, design, code, operations", "sr-Latn": "Jedini inženjer: proizvod, dizajn, kod, operacije" },
    },
    { label: { en: "Timeline", "sr-Latn": "Period" }, value: { en: "Dec 2026 – present", "sr-Latn": "dec 2026 – danas" } },
    { label: { en: "Platforms", "sr-Latn": "Platforme" }, value: { en: "Web, macOS, Windows, Linux, iOS, Android", "sr-Latn": "Web, macOS, Windows, Linux, iOS, Android" } },
  ],

  stats: [
    { value: "5", label: { en: "repositories", "sr-Latn": "repozitorijuma" } },
    { value: "150+", label: { en: "commits since 2 December", "sr-Latn": "komitova od 2. decembra" } },
    { value: "62", label: { en: "API test files", "sr-Latn": "fajlova sa API testovima" } },
    { value: "22", label: { en: "data models", "sr-Latn": "modela podataka" } },
    { value: "18", label: { en: "API modules", "sr-Latn": "API modula" } },
    { value: "6", label: { en: "languages", "sr-Latn": "jezika" } },
  ],

  intro: {
    title: { en: "The idea", "sr-Latn": "Ideja" },
    paragraphs: [
      {
        en: "Most productivity apps hand you an empty list and wait. Livesuit starts from what you care about: your values and the areas of your life, the goals in each, and the routines and tasks that move them. Each day it tells you what matters now, and each week it walks you through what moved and what is stuck.",
        "sr-Latn": "Većina aplikacija za produktivnost da vam praznu listu i čeka. Livesuit polazi od onoga do čega vam je stalo: vrednosti i oblasti života, ciljeva u svakoj od njih, i rutina i zadataka koji ih pokreću. Svaki dan vam kaže šta je sada važno, a svake nedelje prođe sa vama kroz ono što se pomerilo i ono što je zapelo.",
      },
      {
        en: "It reuses what TaskCivic proved out: the mobile app started as a copy of TaskCivic's, with its design system and sign-in flow, and the infrastructure follows the same deploy, certificate and backup tooling. That reuse is what took it from first commit to a tested API, a background worker and a working mobile app within days.",
        "sr-Latn": "Koristi ono što se pokazalo na TaskCivic-u: mobilna aplikacija je nastala kao kopija TaskCivic aplikacije, sa njenim dizajn sistemom i prijavom, a infrastruktura prati isti alat za objavljivanje, sertifikate i rezervne kopije. Zahvaljujući tome je za nekoliko dana od prvog komita stigao do testiranog API-ja, pozadinskog workera i funkcionalne mobilne aplikacije.",
      },
    ],
  },

  surfaces: [
    {
      name: "Mobile app",
      who: { en: "iOS and Android", "sr-Latn": "iOS i Android" },
      body: {
        en: "Home with today's briefing, routines and tasks, streaks, goals and the week ahead. Capture sits in the middle of the tab bar.",
        "sr-Latn": "Početna sa dnevnim pregledom, rutinama i zadacima, nizovima, ciljevima i narednom nedeljom. Unos je u sredini trake sa karticama.",
      },
      stack: "Expo · React Native · React Query",
    },
    {
      name: "Web and desktop",
      who: { en: "Browser, macOS, Windows, Linux", "sr-Latn": "Pregledač, macOS, Windows, Linux" },
      body: {
        en: "The web app, still early, and an Electron shell that loads it, so the desktop app will sign in and update exactly like the website.",
        "sr-Latn": "Web aplikacija, još u ranoj fazi, i Electron omotač koji je učitava, pa će se desktop aplikacija prijavljivati i ažurirati isto kao sajt.",
      },
      stack: "React · Vite · Electron",
    },
    {
      name: "API and worker",
      who: { en: "Every client", "sr-Latn": "Svi klijenti" },
      body: {
        en: "Goals, tasks, routines, challenges, reviews and more, with OpenAPI docs generated from the validators, and a worker for reminders and briefings.",
        "sr-Latn": "Ciljevi, zadaci, rutine, izazovi, pregledi i još toga, sa OpenAPI dokumentacijom iz validatora i workerom za podsetnike i preglede.",
      },
      stack: "Express 5 · Prisma 7 · Zod · pg-boss",
    },
    {
      name: "AI assistant",
      who: { en: "Capture and briefings", "sr-Latn": "Unos i pregledi" },
      body: {
        en: "Turns free text into proposed entries, and writes each day's briefing in the user's own language.",
        "sr-Latn": "Slobodan tekst pretvara u predložene unose i piše dnevni pregled na jeziku korisnika.",
      },
      stack: "Claude API · tool use",
    },
  ],

  decisions: [
    {
      title: { en: "The AI proposes, the user decides", "sr-Latn": "AI predlaže, korisnik odlučuje" },
      body: {
        en: "Capture sends what you wrote to Claude with one tool per kind of entry, plus one for anything it cannot do. Nothing is saved from the model's reply: every tool call is checked against that action's schema, shown as a proposal, and the ones you confirm go through the normal endpoints with every usual rule. The model can never write to the database on its own.",
        "sr-Latn": "Unos šalje ono što ste napisali Claude-u, sa po jednim alatom za svaku vrstu unosa i jednim za ono što ne može da uradi. Ništa iz odgovora modela se ne čuva: svaki poziv alata se proverava prema šemi te akcije, prikazuje kao predlog, a oni koje potvrdite prolaze kroz uobičajene endpointe sa svim pravilima. Model nikad sam ne piše u bazu.",
      },
      tradeoff: {
        en: "One tap more than saving straight away, in exchange for an assistant that cannot quietly get things wrong.",
        "sr-Latn": "Jedan dodir više nego direktno čuvanje, u zamenu za asistenta koji ne može tiho da pogreši.",
      },
    },
    {
      title: { en: "AI that degrades instead of failing", "sr-Latn": "AI koji slabi umesto da otkaže" },
      body: {
        en: "Without an API key the AI features report themselves unavailable and the rest of the API runs normally. Calls have a short timeout and a single retry, because a person is waiting, and a declined request falls back to another model in the same call instead of failing the user.",
        "sr-Latn": "Bez API ključa AI funkcije javljaju da nisu dostupne, a ostatak API-ja radi normalno. Pozivi imaju kratak timeout i samo jedan ponovni pokušaj, jer neko čeka, a odbijen zahtev u istom pozivu prelazi na drugi model umesto da korisnik dobije grešku.",
      },
    },
    {
      title: { en: "Background jobs without new infrastructure", "sr-Latn": "Pozadinski poslovi bez nove infrastrukture" },
      body: {
        en: "Reminders, weekly reviews and daily briefings run in a worker that queues jobs in the existing Postgres with pg-boss, so there is no Redis to run or back up. Briefings go out in each user's own time zone, a late run after a deploy is skipped rather than sent hours late, and the worker's health check fails if no job has finished in three minutes.",
        "sr-Latn": "Podsetnici, nedeljni pregledi i dnevni pregledi rade u workeru koji poslove drži u postojećem Postgres-u preko pg-boss-a, pa nema Redis-a koji treba održavati ili čuvati. Pregledi stižu u vremenskoj zoni svakog korisnika, zakasnelo pokretanje posle objavljivanja se preskače umesto da stigne satima kasnije, a health check workera pada ako nijedan posao nije završen za tri minuta.",
      },
    },
    {
      title: { en: "One schema for validation, types and docs", "sr-Latn": "Jedna šema za validaciju, tipove i dokumentaciju" },
      body: {
        en: "Each module's Zod schemas validate requests, shape responses, give the TypeScript types and generate the OpenAPI docs, so the documentation cannot drift from what the API actually accepts.",
        "sr-Latn": "Zod šeme svakog modula validiraju zahteve, oblikuju odgovore, daju TypeScript tipove i generišu OpenAPI dokumentaciju, pa dokumentacija ne može da se razlikuje od onoga što API zaista prima.",
      },
    },
    {
      title: { en: "Private files behind signed URLs", "sr-Latn": "Privatni fajlovi iza potpisanih URL-ova" },
      body: {
        en: "Uploaded images live in a private bucket. The API hands the browser short-lived pre-signed URLs, and nginx passes them to storage with the host header intact so the signature still holds. Only nginx is reachable from outside; everything else sits on a private network.",
        "sr-Latn": "Otpremljene slike su u privatnom bucketu. API pregledaču daje kratkotrajne potpisane URL-ove, a nginx ih prosleđuje skladištu sa netaknutim host zaglavljem, pa potpis i dalje važi. Spolja je dostupan samo nginx; sve ostalo je na privatnoj mreži.",
      },
    },
  ],

  stack: [
    { label: { en: "Clients", "sr-Latn": "Klijenti" }, items: ["React", "Vite", "Tailwind CSS", "Electron", "Expo", "React Native", "Expo Router", "React Query", "i18next"] },
    { label: { en: "Backend", "sr-Latn": "Backend" }, items: ["Node.js", "Express 5", "TypeScript", "Prisma 7", "PostgreSQL", "Zod", "OpenAPI", "pg-boss"] },
    { label: { en: "AI", "sr-Latn": "AI" }, items: ["Claude API", "Tool use"] },
    { label: { en: "Services", "sr-Latn": "Servisi" }, items: ["Zitadel", "MinIO (S3)", "Expo Push"] },
    { label: { en: "Operations", "sr-Latn": "Operacije" }, items: ["Docker", "nginx", "Let's Encrypt", "GitHub Actions"] },
  ],
};
