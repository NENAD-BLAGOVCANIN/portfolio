import type { Localized } from "@/content/localized";

/*
 * MOCK CONTENT: the services, prices and process are placeholders until the
 * real offer is decided. Prices are "from" figures in euros. The contact form
 * lists the same services, so adding or removing one here changes both.
 */

export type ServiceId = "website" | "webApp" | "mobileApp" | "care";

export interface Service {
  id: ServiceId;
  icon: "globe" | "layout" | "smartphone" | "wrench";
  title: Localized;
  /** What the client gets, in their words rather than in technologies. */
  outcome: Localized;
  includes: Localized[];
  /** Euros. With `perMonth`, a monthly figure. */
  fromPrice: number;
  perMonth?: boolean;
  timeline: Localized;
}

export const services: Service[] = [
  {
    id: "website",
    icon: "globe",
    title: { en: "Business website", "sr-Latn": "Sajt za firmu" },
    outcome: {
      en: "A fast, modern website that explains what you do and turns visitors into enquiries.",
      "sr-Latn": "Brz, moderan sajt koji objašnjava čime se bavite i posetioce pretvara u upite.",
    },
    includes: [
      { en: "Design tailored to your brand", "sr-Latn": "Dizajn prilagođen vašem brendu" },
      { en: "Contact or booking form", "sr-Latn": "Kontakt forma ili forma za rezervaciju" },
      { en: "Works on every phone and screen", "sr-Latn": "Radi na svakom telefonu i ekranu" },
      { en: "Set up for Google search", "sr-Latn": "Podešen za Google pretragu" },
      { en: "Content you can edit yourself", "sr-Latn": "Sadržaj koji možete sami da menjate" },
    ],
    fromPrice: 1500,
    timeline: { en: "2–4 weeks", "sr-Latn": "2–4 nedelje" },
  },
  {
    id: "webApp",
    icon: "layout",
    title: { en: "Web app or system", "sr-Latn": "Web aplikacija ili sistem" },
    outcome: {
      en: "A custom tool for how your business works: bookings, orders, a client portal or an internal dashboard.",
      "sr-Latn": "Alat po meri vašeg poslovanja: rezervacije, porudžbine, portal za klijente ili interni dashboard.",
    },
    includes: [
      { en: "Accounts and permissions for your team", "sr-Latn": "Nalozi i dozvole za vaš tim" },
      { en: "Your data in a secure database", "sr-Latn": "Vaši podaci u sigurnoj bazi" },
      { en: "Email notifications", "sr-Latn": "Obaveštenja putem mejla" },
      { en: "Payments or integrations if needed", "sr-Latn": "Plaćanja ili integracije po potrebi" },
      { en: "Hosting and backups set up", "sr-Latn": "Podešen hosting i rezervne kopije" },
    ],
    fromPrice: 5000,
    timeline: { en: "6–12 weeks", "sr-Latn": "6–12 nedelja" },
  },
  {
    id: "mobileApp",
    icon: "smartphone",
    title: { en: "Mobile app", "sr-Latn": "Mobilna aplikacija" },
    outcome: {
      en: "An app for iPhone and Android, for your customers or your staff in the field, from one codebase.",
      "sr-Latn": "Aplikacija za iPhone i Android, za vaše klijente ili zaposlene na terenu, iz jednog koda.",
    },
    includes: [
      { en: "iOS and Android from one build", "sr-Latn": "iOS i Android iz jednog builda" },
      { en: "Push notifications", "sr-Latn": "Push obaveštenja" },
      { en: "Maps, camera and photos", "sr-Latn": "Mape, kamera i fotografije" },
      { en: "App Store and Google Play publishing", "sr-Latn": "Objavljivanje na App Store i Google Play" },
      { en: "Connected to your website or system", "sr-Latn": "Povezana sa vašim sajtom ili sistemom" },
    ],
    fromPrice: 8000,
    timeline: { en: "8–14 weeks", "sr-Latn": "8–14 nedelja" },
  },
  {
    id: "care",
    icon: "wrench",
    title: { en: "Ongoing care", "sr-Latn": "Održavanje" },
    outcome: {
      en: "Someone to keep an existing site or app running, secure and improving, without hiring full-time.",
      "sr-Latn": "Neko ko održava postojeći sajt ili aplikaciju ispravnom, sigurnom i boljom, bez zapošljavanja na puno radno vreme.",
    },
    includes: [
      { en: "Updates and security fixes", "sr-Latn": "Ažuriranja i bezbednosne ispravke" },
      { en: "Monitoring and backups", "sr-Latn": "Nadzor i rezervne kopije" },
      { en: "Small changes every month", "sr-Latn": "Manje izmene svakog meseca" },
      { en: "Taking over code someone else wrote", "sr-Latn": "Preuzimanje koda koji je neko drugi pisao" },
      { en: "Reply within one business day", "sr-Latn": "Odgovor u roku od jednog radnog dana" },
    ],
    fromPrice: 300,
    perMonth: true,
    timeline: { en: "Monthly, cancel anytime", "sr-Latn": "Mesečno, otkaz u bilo kom trenutku" },
  },
];

/** "How a project works", in order. */
export const process: { title: Localized; body: Localized }[] = [
  {
    title: { en: "Free call", "sr-Latn": "Besplatan razgovor" },
    body: {
      en: "We talk for 30 minutes about what you need, who it's for and what success looks like. No obligation.",
      "sr-Latn": "Razgovaramo 30 minuta o tome šta vam treba, za koga je i kako izgleda uspeh. Bez obaveza.",
    },
  },
  {
    title: { en: "Proposal and fixed price", "sr-Latn": "Ponuda i fiksna cena" },
    body: {
      en: "Within a few days you get a written plan: what's included, a timeline, and one fixed price. No surprises later.",
      "sr-Latn": "Za nekoliko dana dobijate pisani plan: šta je uključeno, rokove i jednu fiksnu cenu. Bez iznenađenja kasnije.",
    },
  },
  {
    title: { en: "Design", "sr-Latn": "Dizajn" },
    body: {
      en: "You see how it will look and work before anything is built, and we adjust it until it's right.",
      "sr-Latn": "Vidite kako će izgledati i raditi pre nego što se bilo šta napravi, i doterujemo dok ne bude kako treba.",
    },
  },
  {
    title: { en: "Build, with weekly updates", "sr-Latn": "Izrada, uz nedeljne izveštaje" },
    body: {
      en: "I build it in small steps and send you a working preview every week, so you always know where things stand.",
      "sr-Latn": "Pravim ga u malim koracima i svake nedelje vam šaljem funkcionalni pregled, pa uvek znate dokle se stiglo.",
    },
  },
  {
    title: { en: "Launch and support", "sr-Latn": "Pokretanje i podrška" },
    body: {
      en: "I put it live, show you how to use it, and fix anything that comes up in the first 30 days at no cost.",
      "sr-Latn": "Puštam ga u rad, pokazujem vam kako se koristi i besplatno ispravljam sve što se pojavi u prvih 30 dana.",
    },
  },
];

/** "With every project": short promises shown under the packages. */
export const guarantees: Localized[] = [
  { en: "One fixed price, agreed up front", "sr-Latn": "Jedna fiksna cena, dogovorena unapred" },
  { en: "You own the code and the accounts", "sr-Latn": "Kod i nalozi su vaši" },
  { en: "A working preview every week", "sr-Latn": "Funkcionalni pregled svake nedelje" },
  { en: "30 days of free fixes after launch", "sr-Latn": "30 dana besplatnih ispravki posle pokretanja" },
  { en: "Contracts and EUR invoices from OpenMind, my registered business", "sr-Latn": "Ugovori i fakture u EUR od moje registrovane firme OpenMind" },
];
