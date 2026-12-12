
import citizen from "@/assets/projects/taskcivic-citizen.webp";
import mobileHome from "@/assets/projects/taskcivic-mobile-home.webp";
import mobileMap from "@/assets/projects/taskcivic-mobile-map.webp";
import mobileReport from "@/assets/projects/taskcivic-mobile-report.webp";
import mobileTask from "@/assets/projects/taskcivic-mobile-task.webp";
import type { CaseStudy } from "@/content/case-studies/types";

/*
 * The TaskCivic case study. Every figure and claim here comes from the
 * TaskCivic repositories and their docs (Dec 2026): commit counts from git,
 * tests from the API's test folder, models from the Prisma schema. Update the
 * numbers when they move.
 */

export const taskcivic: CaseStudy = {
  slug: "taskcivic",
  title: "TaskCivic",
  summary: {
    en: "A platform cities use to take in residents' reports, turn them into work for their staff, and close the loop. I designed, built and run all of it on my own: three apps, an API, and the infrastructure that gives every city its own isolated install.",
    "sr-Latn": "Platforma preko koje gradovi primaju prijave građana, pretvaraju ih u zadatke za svoje službe i zatvaraju krug. Sve sam sam dizajnirao, napravio i održavam: tri aplikacije, API i infrastrukturu koja svakom gradu daje sopstvenu, izolovanu instalaciju.",
  },
  hero: citizen,
  links: [
    { label: { en: "Sarajevo demo", "sr-Latn": "Demo za Sarajevo" }, href: "https://sarajevo.taskcivic.com" },
    { label: { en: "Product site", "sr-Latn": "Sajt proizvoda" }, href: "https://taskcivic.com" },
  ],
  diagram: "taskcivic",

  meta: [
    {
      label: { en: "Role", "sr-Latn": "Uloga" },
      value: { en: "Sole engineer: product, design, code, operations", "sr-Latn": "Jedini inženjer: proizvod, dizajn, kod, operacije" },
    },
    { label: { en: "Timeline", "sr-Latn": "Period" }, value: { en: "Feb 2026 – present", "sr-Latn": "feb 2026 – danas" } },
    { label: { en: "Platforms", "sr-Latn": "Platforme" }, value: { en: "Web, iOS, Android", "sr-Latn": "Web, iOS, Android" } },
  ],

  stats: [
    { value: "6", label: { en: "repositories", "sr-Latn": "repozitorijuma" } },
    { value: "940+", label: { en: "commits", "sr-Latn": "komitova" } },
    { value: "74", label: { en: "API test files", "sr-Latn": "fajlova sa API testovima" } },
    { value: "14", label: { en: "data models", "sr-Latn": "modela podataka" } },
    { value: "6", label: { en: "languages", "sr-Latn": "jezika" } },
    { value: "5", label: { en: "live demo cities", "sr-Latn": "demo gradova uživo" } },
  ],

  intro: {
    title: { en: "The problem", "sr-Latn": "Problem" },
    paragraphs: [
    {
      en: "Residents notice broken street lights, potholes and overflowing bins every day, but reporting them usually means a phone call or an email into an inbox nobody tracks. The resident never hears back, and the city has no picture of what is open, who owns it or how long it takes.",
      "sr-Latn": "Građani svaki dan primećuju pokvarenu rasvetu, rupe na putu i pune kontejnere, ali prijava obično znači poziv ili mejl u sanduče koje niko ne prati. Građanin nikad ne dobije odgovor, a grad nema sliku o tome šta je otvoreno, ko je zadužen i koliko traje.",
    },
    {
      en: "TaskCivic connects the three people involved: the resident who reports, the manager who decides what happens, and the field worker who fixes it, with each one seeing the same report move from new to done.",
      "sr-Latn": "TaskCivic povezuje tri strane: građanina koji prijavljuje, menadžera koji odlučuje šta dalje i radnika na terenu koji rešava problem, pri čemu svi vide istu prijavu kako ide od nove do završene.",
    },
    ],
  },

  surfaces: [
    {
      name: "Citizen site",
      who: { en: "Residents", "sr-Latn": "Građani" },
      body: {
        en: "Report a problem on a map with photos, no account needed, then follow it to the fix.",
        "sr-Latn": "Prijava problema na mapi sa fotografijama, bez naloga, i praćenje do rešenja.",
      },
      stack: "Next.js · next-intl",
    },
    {
      name: "Office app",
      who: { en: "City managers", "sr-Latn": "Gradski menadžeri" },
      body: {
        en: "Review reports, turn them into tasks, assign departments and people, follow progress on a dashboard and a map.",
        "sr-Latn": "Pregled prijava, pretvaranje u zadatke, dodela odeljenjima i ljudima, praćenje na kontrolnoj tabli i mapi.",
      },
      stack: "React · Vite · React Query",
    },
    {
      name: "Mobile app",
      who: { en: "Field staff", "sr-Latn": "Radnici na terenu" },
      body: {
        en: "See assigned tasks on a map, navigate there, and complete them with photos. Push notifications on new work.",
        "sr-Latn": "Dodeljeni zadaci na mapi, navigacija do lokacije i završetak sa fotografijama. Push obaveštenja za novi posao.",
      },
      stack: "Expo · React Native",
    },
    {
      name: "API",
      who: { en: "Every app", "sr-Latn": "Sve aplikacije" },
      body: {
        en: "Requests, tasks, departments, roles, notifications, audit log, analytics and plan limits.",
        "sr-Latn": "Prijave, zadaci, odeljenja, uloge, obaveštenja, revizioni log, analitika i ograničenja paketa.",
      },
      stack: "Express · Prisma · PostgreSQL",
    },
  ],

  screens: [
    { image: mobileHome, alt: { en: "Mobile app home: today's tasks and progress", "sr-Latn": "Početni ekran mobilne aplikacije: današnji zadaci i napredak" } },
    { image: mobileMap, alt: { en: "A task on the map", "sr-Latn": "Zadatak na mapi" } },
    { image: mobileTask, alt: { en: "Task detail with location and assignee", "sr-Latn": "Detalji zadatka sa lokacijom i zaduženom osobom" } },
    { image: mobileReport, alt: { en: "Reporting a problem from the field", "sr-Latn": "Prijava problema sa terena" } },
  ],

  decisions: [
    {
      title: { en: "One isolated instance per city", "sr-Latn": "Jedna izolovana instanca po gradu" },
      body: {
        en: "Instead of one shared multi-tenant database, every city runs its own stack: Postgres, sign-in, photo storage, API and both web apps. Docker Compose prefixes every container, volume and network with the city's name, so two cities can never share data, and a city that wants to host TaskCivic itself gets exactly the same files as the demo server.",
        "sr-Latn": "Umesto jedne zajedničke multi-tenant baze, svaki grad ima sopstveni stek: Postgres, prijavu, skladište fotografija, API i obe web aplikacije. Docker Compose svakom kontejneru, volumenu i mreži dodaje ime grada, pa dva grada nikad ne dele podatke, a grad koji želi da sam hostuje TaskCivic dobija potpuno iste fajlove kao demo server.",
      },
      tradeoff: {
        en: "More containers per city. I paid that back with scripts that create, deploy, back up and restore an instance in one command each.",
        "sr-Latn": "Više kontejnera po gradu. To sam nadoknadio skriptama koje jednom komandom kreiraju, objavljuju, prave rezervnu kopiju i vraćaju instancu.",
      },
    },
    {
      title: { en: "One build, configured at runtime", "sr-Latn": "Jedan build, konfiguracija pri pokretanju" },
      body: {
        en: "The citizen site and office app ship as one Docker image each for every city. A city's name, colours, map and sign-in settings come from a config file mounted when the container starts, so onboarding a city is configuration, not a release. The mobile app is the exception: app stores need a name and icon per listing, so each city gets its own build from a tenant definition.",
        "sr-Latn": "Građanski sajt i kancelarijska aplikacija isporučuju se kao po jedna Docker slika za sve gradove. Ime grada, boje, mapa i podešavanja prijave dolaze iz konfiguracionog fajla koji se montira pri pokretanju, pa je uvođenje novog grada konfiguracija, a ne nova verzija. Izuzetak je mobilna aplikacija: prodavnice traže ime i ikonu po aplikaciji, pa svaki grad dobija svoj build iz definicije zakupca.",
      },
    },
    {
      title: { en: "Rate limiting at the edge, not in the API", "sr-Latn": "Ograničavanje zahteva na ivici, ne u API-ju" },
      body: {
        en: "Limits live in the shared nginx in front of every city. Behind the proxy, Express sees one IP for everyone, so an in-process limiter would lock out the whole city at the first flood. Upload middleware also buffers images in memory before any route runs, the sign-in and storage hosts never pass through Express, and a second API replica would double every allowance. nginx keys on the real socket address and refuses before Node pays for the request.",
        "sr-Latn": "Ograničenja su u zajedničkom nginx-u ispred svih gradova. Iza proksija Express vidi jednu IP adresu za sve, pa bi limiter u procesu pri prvom napadu zaključao ceo grad. Middleware za otpremanje uz to drži slike u memoriji pre bilo koje rute, hostovi za prijavu i skladište uopšte ne prolaze kroz Express, a druga replika API-ja bi udvostručila svaku kvotu. nginx koristi stvarnu adresu konekcije i odbija zahtev pre nego što ga Node plati.",
      },
    },
    {
      title: { en: "Sign-in delegated to an identity provider", "sr-Latn": "Prijava prepuštena provajderu identiteta" },
      body: {
        en: "The API never sees a password or issues a token. It verifies Zitadel's RS256 tokens against cached public keys, refetching once on a failed signature so key rotation just works. Four roles gate every endpoint, and reporting stays open to anonymous residents so the lowest-friction path is the default.",
        "sr-Latn": "API nikad ne vidi lozinku niti izdaje token. Proverava Zitadel RS256 tokene preko keširanih javnih ključeva i jednom ih ponovo preuzima kad potpis ne prođe, pa rotacija ključeva radi sama od sebe. Četiri uloge štite svaki endpoint, a prijava problema ostaje otvorena i anonimnim građanima, tako da je najlakši put ujedno i podrazumevani.",
      },
    },
    {
      title: { en: "Tests against a real database", "sr-Latn": "Testovi nad pravom bazom" },
      body: {
        en: "API tests call the real Express app against a real Postgres, with identity, storage, email and push faked and every other network call failing the test. Each endpoint is tested for every caller: anonymous, each role and invalid tokens, and the database is checked afterwards, not only the response. CI runs the tests, linting, formatting and type checks on every pull request.",
        "sr-Latn": "API testovi pozivaju pravu Express aplikaciju nad pravim Postgres-om, dok su identitet, skladište, mejl i push lažirani, a svaki drugi mrežni poziv obara test. Svaki endpoint se testira za svakog pozivaoca: anonimnog, svaku ulogu i neispravne tokene, i nakon toga se proverava baza, ne samo odgovor. CI na svakom pull requestu pokreće testove, linting, formatiranje i proveru tipova.",
      },
    },
    {
      title: { en: "Backups that are actually restorable", "sr-Latn": "Rezervne kopije koje se zaista mogu vratiti" },
      body: {
        en: "Every night each city gets an encrypted, deduplicated restic snapshot of both databases, its photos and its configuration, kept for 30 days and verified after each run. Backups and deploys share a lock, so one never runs halfway through the other, and restoring is a single script.",
        "sr-Latn": "Svake noći svaki grad dobija šifrovan, deduplikovan restic snimak obe baze, fotografija i konfiguracije, koji se čuva 30 dana i proverava posle svakog pokretanja. Rezervne kopije i objavljivanja dele zaključavanje, pa jedno nikad ne krene usred drugog, a vraćanje je jedna skripta.",
      },
    },
  ],

  stack: [
    { label: { en: "Web", "sr-Latn": "Web" }, items: ["Next.js", "React", "Vite", "Tailwind CSS", "shadcn/ui", "React Query", "next-intl"] },
    { label: { en: "Mobile", "sr-Latn": "Mobilno" }, items: ["Expo", "React Native", "Expo Router", "i18next", "EAS"] },
    { label: { en: "Backend", "sr-Latn": "Backend" }, items: ["Node.js", "Express", "TypeScript", "Prisma", "PostgreSQL", "Vitest", "Supertest"] },
    { label: { en: "Services", "sr-Latn": "Servisi" }, items: ["Zitadel", "MinIO (S3)", "Resend", "Expo Push"] },
    { label: { en: "Operations", "sr-Latn": "Operacije" }, items: ["Docker", "nginx", "Let's Encrypt", "restic", "GitHub Actions"] },
  ],
};
