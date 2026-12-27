import adminOverview from "@/assets/projects/blokpilot-admin-overview.webp";
import adminProjects from "@/assets/projects/blokpilot-admin-projects.webp";
import floorPlan from "@/assets/projects/blokpilot-floor-plan.webp";
import home from "@/assets/projects/blokpilot-home.webp";
import landing from "@/assets/projects/blokpilot-landing.webp";
import landingBrands from "@/assets/projects/blokpilot-landing-brands.webp";
import landingSteps from "@/assets/projects/blokpilot-landing-steps.webp";
import mobileApartments from "@/assets/projects/blokpilot-mobile-apartments.webp";
import mobileHome from "@/assets/projects/blokpilot-mobile-home.webp";
import mobileProgress from "@/assets/projects/blokpilot-mobile-progress.webp";
import mobileUnit from "@/assets/projects/blokpilot-mobile-unit.webp";
import project from "@/assets/projects/blokpilot-project.webp";
import projects from "@/assets/projects/blokpilot-projects.webp";
import tourOverview from "@/assets/projects/blokpilot-tour-overview.webp";
import tourWalk from "@/assets/projects/blokpilot-tour-walk.webp";
import type { CaseStudy } from "@/content/case-studies/types";

/*
 * The BlokPilot case study. Figures and claims come from the BlokPilot
 * repositories and their docs (27 Dec 2026): commits from git, tests from the
 * API's test files, models from the Prisma schema. The screenshots are of
 * blokpilot.com and demo.blokpilot.com, whose developer, Avlija, is made up.
 */
export const blokpilot: CaseStudy = {
  slug: "blokpilot",
  title: "BlokPilot",
  status: { en: "Live demo", "sr-Latn": "Demo uživo" },
  summary: {
    en: "A sales platform for real estate developers: a public site where buyers browse homes with prices, availability and 3D tours, and an admin panel where the sales team runs it all. It can turn a floor plan drawing into an apartment buyers walk through in the browser. Designed, built and run on my own.",
    "sr-Latn": "Prodajna platforma za investitore u stanogradnji: javni sajt na kom kupci pregledaju stanove sa cenama, dostupnošću i 3D obilascima, i admin panel iz kog prodajni tim vodi sve. Crtež tlocrta može da pretvori u stan kroz koji kupac prošeta u pregledaču. Sve sam sam dizajnirao, napravio i održavam.",
  },
  hero: home,
  links: [
    { label: { en: "Live demo", "sr-Latn": "Demo uživo" }, href: "https://demo.blokpilot.com" },
    { label: { en: "Product site", "sr-Latn": "Sajt proizvoda" }, href: "https://blokpilot.com" },
  ],
  diagram: "blokpilot",

  meta: [
    {
      label: { en: "Role", "sr-Latn": "Uloga" },
      value: { en: "Sole engineer: product, design, code, operations", "sr-Latn": "Jedini inženjer: proizvod, dizajn, kod, operacije" },
    },
    { label: { en: "Timeline", "sr-Latn": "Period" }, value: { en: "Dec 2026 – present", "sr-Latn": "dec 2026 – danas" } },
    { label: { en: "Platforms", "sr-Latn": "Platforme" }, value: { en: "Web", "sr-Latn": "Web" } },
  ],

  stats: [
    { value: "4", label: { en: "repositories", "sr-Latn": "repozitorijuma" } },
    { value: "230", label: { en: "commits since 16 December", "sr-Latn": "komitova od 16. decembra" } },
    { value: "63", label: { en: "API test files", "sr-Latn": "fajlova sa API testovima" } },
    { value: "11", label: { en: "data models", "sr-Latn": "modela podataka" } },
    { value: "11", label: { en: "API modules", "sr-Latn": "API modula" } },
    { value: "6", label: { en: "languages", "sr-Latn": "jezika" } },
  ],

  intro: {
    title: { en: "The problem", "sr-Latn": "Problem" },
    paragraphs: [
      {
        en: "Someone buying a new apartment usually buys it before it exists. What they get is a floor plan in a PDF, a price they have to phone for, and no easy way to know which units are already gone. The developer, meanwhile, keeps the real state of sales in a spreadsheet the website knows nothing about.",
        "sr-Latn": "Ko kupuje stan u novogradnji, obično ga kupuje pre nego što postoji. Dobije tlocrt u PDF-u, cenu za koju mora da zove i nikakav lak način da sazna šta je već prodato. Investitor za to vreme pravo stanje prodaje drži u tabeli za koju sajt ne zna.",
      },
      {
        en: "BlokPilot puts both on one system. Staff mark a unit reserved or sold, and the public site shows it within seconds. Each developer gets it under their own name, logo, colours and domain. Its deployment tooling started from what I had already built for TaskCivic, which left the time for the hard part: the 3D tours.",
        "sr-Latn": "BlokPilot spaja oboje u jedan sistem. Prodaja označi stan kao rezervisan ili prodat, a javni sajt to pokaže za nekoliko sekundi. Svaki investitor ga dobija pod svojim imenom, logom, bojama i domenom. Alat za objavljivanje je krenuo od onoga što sam već napravio za TaskCivic, pa je ostalo vremena za teži deo: 3D obilaske.",
      },
    ],
  },

  surfaces: [
    {
      name: "Public site",
      who: { en: "Home buyers", "sr-Latn": "Kupci" },
      body: {
        en: "Projects, homes, prices, floor plans, 3D tours and construction progress, with an inquiry form and no account needed.",
        "sr-Latn": "Projekti, stanovi, cene, tlocrti, 3D obilasci i napredak gradnje, uz formu za upit i bez naloga.",
      },
      stack: "Next.js · next-intl · three.js",
    },
    {
      name: "Admin panel",
      who: { en: "The developer's team", "sr-Latn": "Tim investitora" },
      body: {
        en: "Sales overview, units and their status, spreadsheet import, buyers' inquiries, site branding, staff roles and an activity log.",
        "sr-Latn": "Pregled prodaje, stanovi i njihov status, uvoz iz tabele, upiti kupaca, izgled sajta, uloge zaposlenih i dnevnik aktivnosti.",
      },
      stack: "React · TanStack Query · Recharts",
    },
    {
      name: "Tour builder",
      who: { en: "Editors, in the admin panel", "sr-Latn": "Urednici, u admin panelu" },
      body: {
        en: "Reads a floor plan into walls, rooms and doors, lets staff check it and pick materials, and builds the 3D model.",
        "sr-Latn": "Iz tlocrta čita zidove, prostorije i vrata, daje timu da ih proveri i izabere materijale, pa gradi 3D model.",
      },
      stack: "Claude API · Zod · glTF",
    },
    {
      name: "API",
      who: { en: "The site and the panel", "sr-Latn": "Sajt i panel" },
      body: {
        en: "Projects, units, layouts, images, inquiries, invites and the audit log, with OpenAPI docs the web app's client is generated from.",
        "sr-Latn": "Projekti, stanovi, tipovi stanova, slike, upiti, pozivnice i revizioni log, sa OpenAPI dokumentacijom iz koje se generiše klijent web aplikacije.",
      },
      stack: "Express 5 · Prisma · PostgreSQL",
    },
  ],

  galleries: [
    {
      title: { en: "From a floor plan to a walk through it", "sr-Latn": "Od tlocrta do šetnje kroz stan" },
      intro: {
        en: "The same apartment three times: the drawing as uploaded, the model built from it, and the view from inside.",
        "sr-Latn": "Isti stan tri puta: crtež kako je otpremljen, model napravljen iz njega i pogled iznutra.",
      },
      images: [
        {
          image: floorPlan,
          alt: { en: "Architect's floor plan of a two-bedroom apartment, with room areas and dimensions", "sr-Latn": "Tlocrt stana sa dve spavaće sobe, sa površinama i merama" },
          caption: { en: "1. The drawing, uploaded as a PDF or an image.", "sr-Latn": "1. Crtež, otpremljen kao PDF ili slika." },
        },
        {
          image: tourOverview,
          alt: { en: "3D model of the same apartment seen from above", "sr-Latn": "3D model istog stana viđen odozgo" },
          caption: { en: "2. The model, to turn around and zoom.", "sr-Latn": "2. Model koji se okreće i uvećava." },
        },
        {
          image: tourWalk,
          alt: { en: "Standing in the apartment's living room, looking at a green kitchen with a marble worktop", "sr-Latn": "Pogled iz dnevnog boravka na zelenu kuhinju sa mermernom radnom pločom" },
          caption: { en: "3. Walking through it at eye level, with the daylight worked out in advance.", "sr-Latn": "3. Šetnja u visini očiju, sa unapred izračunatim dnevnim svetlom." },
          wide: true,
        },
      ],
    },
    {
      title: { en: "The site and the panel behind it", "sr-Latn": "Sajt i panel iza njega" },
      intro: {
        en: "Screens from the live demo, run for a made-up developer called Avlija.",
        "sr-Latn": "Ekrani iz demo verzije uživo, za izmišljenog investitora po imenu Avlija.",
      },
      images: [
        {
          image: projects,
          alt: { en: "Public list of projects with their construction status", "sr-Latn": "Javna lista projekata sa statusom gradnje" },
          caption: { en: "Buyers see every project and how far along it is.", "sr-Latn": "Kupci vide svaki projekat i dokle je stigla gradnja." },
        },
        {
          image: project,
          alt: { en: "Public page of one project, with photos", "sr-Latn": "Javna stranica jednog projekta, sa fotografijama" },
          caption: { en: "A project's own page, down to each home.", "sr-Latn": "Stranica projekta, sve do pojedinačnog stana." },
        },
        {
          image: adminOverview,
          alt: { en: "Admin overview with sold, reserved and available counts and a monthly sales chart", "sr-Latn": "Pregled u admin panelu sa brojem prodatih, rezervisanih i slobodnih stanova i grafikonom prodaje" },
          caption: { en: "Staff open the panel to where sales stand.", "sr-Latn": "Tim u panelu odmah vidi kako stoji prodaja." },
        },
        {
          image: adminProjects,
          alt: { en: "Admin table of projects with units left to sell", "sr-Latn": "Tabela projekata u admin panelu sa preostalim stanovima" },
          caption: { en: "What's live, and what's left to sell in each project.", "sr-Latn": "Šta je objavljeno i šta je ostalo za prodaju u svakom projektu." },
        },
      ],
    },
    {
      title: { en: "The product site", "sr-Latn": "Sajt proizvoda" },
      intro: {
        en: "blokpilot.com sells the platform to people who build homes, not software. I designed, wrote and built it in plain language, in six languages, with the live demo one click away.",
        "sr-Latn": "blokpilot.com predstavlja platformu ljudima koji grade stanove, a ne softver. Dizajnirao sam ga, napisao i napravio jednostavnim jezikom, na šest jezika, sa demo verzijom na jedan klik.",
      },
      images: [
        {
          image: landing,
          alt: { en: "BlokPilot's home page: a ready-made website for your real estate projects", "sr-Latn": "Početna strana BlokPilot-a: gotov sajt za projekte u stanogradnji" },
          caption: { en: "The offer in one sentence, beside the product itself.", "sr-Latn": "Ponuda u jednoj rečenici, uz sam proizvod." },
          wide: true,
        },
        {
          image: landingSteps,
          alt: { en: "Three illustrated steps: add a photo, see it on the website, receive inquiries", "sr-Latn": "Tri ilustrovana koraka: dodavanje fotografije, prikaz na sajtu, prijem upita" },
          caption: { en: "Everyday tasks shown as small scenes from the interface.", "sr-Latn": "Svakodnevni poslovi prikazani kao mali prizori iz interfejsa." },
        },
        {
          image: landingBrands,
          alt: { en: "The same website in the colours of three example companies", "sr-Latn": "Isti sajt u bojama tri primera kompanija" },
          caption: { en: "One product in three made-up companies' colours.", "sr-Latn": "Jedan proizvod u bojama tri izmišljene kompanije." },
        },
      ],
    },
  ],

  screens: [
    { image: mobileHome, alt: { en: "The site's home page on a phone", "sr-Latn": "Početna strana sajta na telefonu" } },
    { image: mobileApartments, alt: { en: "Apartments for sale on a phone", "sr-Latn": "Stanovi u prodaji na telefonu" } },
    { image: mobileUnit, alt: { en: "One apartment with its price and availability", "sr-Latn": "Jedan stan sa cenom i dostupnošću" } },
    { image: mobileProgress, alt: { en: "A project's construction and sales progress", "sr-Latn": "Napredak gradnje i prodaje projekta" } },
  ],

  decisions: [
    {
      title: { en: "AI reads the drawing, code checks it, a person approves it", "sr-Latn": "AI čita crtež, kod ga proverava, čovek odobrava" },
      body: {
        en: "Claude turns the drawing into structured data: walls, openings, rooms and their printed areas. Code then measures that plan, and catches a door that is off its wall or a room that does not come to the area printed in it. Those errors go back to the model to correct, up to three times, and the best plan goes to staff to review. Nothing is built without their say.",
        "sr-Latn": "Claude crtež pretvara u strukturirane podatke: zidove, otvore, prostorije i njihove upisane površine. Kod zatim izmeri taj plan i uhvati vrata koja nisu na svom zidu ili sobu koja se ne slaže sa upisanom površinom. Greške se vraćaju modelu na ispravku, najviše tri puta, a najbolji plan ide timu na pregled. Ništa se ne gradi bez njihove potvrde.",
      },
      tradeoff: {
        en: "A review step instead of one click, because a buyer decides on the strength of what the model shows.",
        "sr-Latn": "Korak pregleda umesto jednog klika, jer kupac odlučuje na osnovu onoga što model pokazuje.",
      },
    },
    {
      title: { en: "The 3D model comes from code, not from AI", "sr-Latn": "3D model pravi kod, a ne AI" },
      body: {
        en: "Once a plan is approved, plain code builds the geometry, the kitchen, the materials and the light, and writes a standard GLB file. The same plan always gives the same model, it takes seconds, and it can be tested like any other function. The light is calculated during the build and stored in the file, so the viewer does not have to work it out on the buyer's device.",
        "sr-Latn": "Kad je plan odobren, običan kod gradi geometriju, kuhinju, materijale i svetlo i upisuje standardni GLB fajl. Isti plan uvek daje isti model, traje nekoliko sekundi i testira se kao svaka druga funkcija. Svetlo se računa pri izgradnji i čuva u fajlu, pa prikaz ne mora da ga računa na uređaju kupca.",
      },
      tradeoff: {
        en: "Rooms are unfurnished and finishes come from a fixed gallery, so it shows the space truthfully rather than like a render.",
        "sr-Latn": "Prostorije su bez nameštaja, a materijali iz fiksne galerije, pa prikazuje prostor verno, a ne kao render.",
      },
    },
    {
      title: { en: "One layout, many apartments", "sr-Latn": "Jedan tip stana, mnogo stanova" },
      body: {
        en: "A building repeats a handful of layouts across its floors. The floor plan and the tour belong to the layout, while the floor, price and status belong to the unit. One tour therefore covers every apartment built to it, and a unit marked as mirrored shows the same model flipped, the way neighbours across a stairwell are built.",
        "sr-Latn": "Zgrada ponavlja nekoliko tipova stanova po spratovima. Tlocrt i obilazak pripadaju tipu, a sprat, cena i status stanu. Zato jedan obilazak pokriva sve stanove tog tipa, a stan označen kao ogledalski prikazuje isti model okrenut, baš kako se grade susedni stanovi preko stepeništa.",
      },
    },
    {
      title: { en: "Cached pages that are never out of date for long", "sr-Latn": "Keširane stranice koje ne zastarevaju" },
      body: {
        en: "Public pages are cached so they load fast, but a sold apartment must not look available. When staff change something buyers see, the API tells the web app exactly which project changed, and only the pages that show it are refreshed, within seconds. Everything else stays cached.",
        "sr-Latn": "Javne stranice su keširane da bi se brzo učitavale, ali prodat stan ne sme da izgleda slobodno. Kad tim promeni nešto što kupci vide, API javi web aplikaciji tačno koji projekat se promenio, i za nekoliko sekundi se osveže samo stranice koje ga prikazuju. Sve ostalo ostaje u kešu.",
      },
    },
    {
      title: { en: "One isolated instance per developer", "sr-Latn": "Jedna izolovana instanca po investitoru" },
      body: {
        en: "Each developer gets a separate stack with its own database, sign-in and storage, so competitors' sales data never sits in the same tables. All of them run the same Docker images: the name, logo, colours and languages are settings the developer changes in the admin panel, not a separate build.",
        "sr-Latn": "Svaki investitor dobija zaseban stek sa svojom bazom, prijavom i skladištem, pa podaci o prodaji konkurenata nikad nisu u istim tabelama. Svi koriste iste Docker slike: ime, logo, boje i jezici su podešavanja koja investitor menja u admin panelu, a ne poseban build.",
      },
      tradeoff: {
        en: "More containers to run, paid back by scripts that create, deploy, back up and restore an instance.",
        "sr-Latn": "Više kontejnera za održavanje, što nadoknađuju skripte koje kreiraju, objavljuju, čuvaju i vraćaju instancu.",
      },
    },
    {
      title: { en: "Tests that race each other", "sr-Latn": "Testovi koji se utrkuju" },
      body: {
        en: "Every endpoint has its own test file that calls the real API against a real Postgres: who may call it, every rule it enforces, and what happens when a service it depends on is down. That includes requests that clash, such as deleting a project while someone publishes it, where exactly one must win and nothing may be left half done.",
        "sr-Latn": "Svaki endpoint ima svoj fajl sa testovima koji pozivaju pravi API nad pravim Postgres-om: ko sme da ga pozove, svako pravilo koje sprovodi i šta se dešava kad servis od kog zavisi ne radi. Tu su i zahtevi koji se sudaraju, na primer brisanje projekta dok ga neko objavljuje, gde tačno jedan mora da prođe i ništa ne sme da ostane napola.",
      },
    },
  ],

  stack: [
    { label: { en: "Web", "sr-Latn": "Web" }, items: ["Next.js 16", "React", "Tailwind CSS", "shadcn/ui", "TanStack Query", "React Hook Form", "next-intl"] },
    { label: { en: "3D", "sr-Latn": "3D" }, items: ["three.js", "React Three Fiber", "glTF"] },
    { label: { en: "Backend", "sr-Latn": "Backend" }, items: ["Node.js", "Express 5", "TypeScript", "Prisma", "PostgreSQL", "Zod", "OpenAPI", "Vitest"] },
    { label: { en: "AI", "sr-Latn": "AI" }, items: ["Claude API", "Structured outputs"] },
    { label: { en: "Services", "sr-Latn": "Servisi" }, items: ["Zitadel", "MinIO (S3)", "Google Maps"] },
    { label: { en: "Operations", "sr-Latn": "Operacije" }, items: ["Docker", "nginx", "Let's Encrypt", "restic", "GitHub Actions"] },
  ],
};
