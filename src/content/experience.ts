import type { StaticImageData } from "next/image";

import beebucketLogo from "@/assets/logos/beebucket.jpeg";
import beyondSecurityLogo from "@/assets/logos/beyond-security.png";
import empriumLogo from "@/assets/logos/emprium.jpeg";
import nexyoLogo from "@/assets/logos/nexyo.jpeg";
import singularityLogo from "@/assets/logos/singularity.jpeg";
import type { Localized } from "@/content/localized";

export type EmploymentType = "fullTime" | "partTime" | "freelance" | "contract" | "contractFullTime";
export type WorkMode = "onSite" | "hybrid" | "remote";

export interface ExperienceEntry {
  company: string;
  companyUrl?: string;
  /** The company's own logo, square and unaltered. Without one, an initial tile shows. */
  logo?: StaticImageData;
  /** The logo is its own coloured tile, so it skips the white tile and border. */
  logoIsTile?: boolean;
  role: Localized;
  type: EmploymentType;
  workMode: WorkMode;
  location: Localized;
  /** Where the company itself is based, short form; counted on the home page. */
  companyCountry: Localized;
  /** "YYYY-MM". */
  start: string;
  /** Same format; null while it's a current role. */
  end: string | null;
  /** One sentence for the home page. */
  summary: Localized;
  /** The full write-up for /experience, one string per paragraph. */
  description: { en: string[]; "sr-Latn": string[] };
  stack: string[];
}

/** Newest first, as on LinkedIn. The home page shows the first three. */
export const experience: ExperienceEntry[] = [
  {
    company: "beyond security Italy S.r.L.",
    logo: beyondSecurityLogo,
    logoIsTile: true,
    role: { en: "Full Stack Software Developer", "sr-Latn": "Full-stack softverski programer" },
    type: "contractFullTime",
    workMode: "hybrid",
    location: {
      en: "Bolzano, Trentino-Alto Adige, Italy",
      "sr-Latn": "Bolcano, Trentino-Južni Tirol, Italija",
    },
    companyCountry: { en: "Italy", "sr-Latn": "Italija" },
    start: "2025-02",
    end: null,
    summary: {
      en: "End-to-end development of personal safety products: React Native mobile apps, FastAPI services and React web platforms.",
      "sr-Latn": "Razvoj proizvoda za ličnu bezbednost od početka do kraja: React Native mobilne aplikacije, FastAPI servisi i React veb platforme.",
    },
    description: {
      en: [
        "Building full-stack solutions with primary focus on personal safety technology. Working on end-to-end development of cross-platform mobile applications (iOS/Android using React Native and Expo), RESTful APIs (FastAPI/Python), and responsive web platforms (React/TypeScript).",
        "Responsibilities span the entire development lifecycle, from architecting backend services with PostgreSQL databases and JWT authentication, to implementing complex mobile features like real-time location tracking, push notifications, and geofencing. Managing deployment pipelines, writing E2E tests, and maintaining infrastructure across development and production environments.",
        "Contributing to multiple concurrent projects including internal AI development tools, requiring rapid context-switching and strong problem-solving across different technical stacks. Daily work involves React Native mobile development, Python backend frameworks, modern web applications with React and Material-UI, and Docker-based infrastructure management.",
      ],
      "sr-Latn": [
        "Razvijam full-stack rešenja sa fokusom na tehnologiju za ličnu bezbednost. Radim na razvoju od početka do kraja: mobilne aplikacije za iOS i Android (React Native i Expo), RESTful API-ji (FastAPI/Python) i responzivne veb platforme (React/TypeScript).",
        "Odgovornosti obuhvataju ceo razvojni ciklus, od arhitekture backend servisa sa PostgreSQL bazama i JWT autentifikacijom, do složenih mobilnih funkcija kao što su praćenje lokacije u realnom vremenu, push notifikacije i geofencing. Upravljam procesima isporuke, pišem E2E testove i održavam infrastrukturu u razvojnom i produkcionom okruženju.",
        "Učestvujem u više projekata istovremeno, uključujući interne AI alate za razvoj, što traži brzo prebacivanje konteksta i rešavanje problema u različitim tehnologijama. Svakodnevno radim na React Native mobilnom razvoju, Python backend frameworkovima, modernim veb aplikacijama u React-u i Material-UI-ju i infrastrukturi zasnovanoj na Dockeru.",
      ],
    },
    stack: ["React Native", "Expo", "React", "TypeScript", "Python", "FastAPI", "PostgreSQL", "Docker", "AWS", "Maestro", "Playwright"],
  },
  {
    company: "beebucket",
    logo: beebucketLogo,
    role: { en: "Senior Frontend Developer", "sr-Latn": "Senior frontend programer" },
    type: "contractFullTime",
    workMode: "remote",
    location: {
      en: "Sarajevo, Federation of Bosnia and Herzegovina, Bosnia and Herzegovina",
      "sr-Latn": "Sarajevo, Federacija Bosne i Hercegovine, Bosna i Hercegovina",
    },
    companyCountry: { en: "Germany", "sr-Latn": "Nemačka" },
    start: "2024-10",
    end: "2025-02",
    summary: {
      en: "Led the frontend of AI Hub, an enterprise data sovereignty platform, architected from scratch in React 19 and TypeScript.",
      "sr-Latn": "Vodio frontend za AI Hub, enterprise platformu za suverenitet podataka, koji sam arhitektonski postavio od nule u React-u 19 i TypeScript-u.",
    },
    description: {
      en: [
        "Led the complete frontend development of AI Hub, an enterprise data sovereignty and management platform that enables secure data asset management, acquisition, and sharing across data ecosystems while maintaining legal and compliance standards.",
        "Architected and developed the entire frontend application from scratch using React 19, TypeScript, and Material-UI, with a modern, scalable codebase and comprehensive module architecture. Implemented complex features including data catalog browsing, data card management, workflow orchestration, AI chatbot integration, and real-time data visualization dashboards.",
        "Implemented a robust authentication system using OIDC/OAuth, internationalization (i18n) for multi-language support, and responsive UI components. Established testing infrastructure with Playwright E2E tests and CI/CD integration for automated quality assurance, and worked closely with the backend team to design and integrate RESTful APIs.",
      ],
      "sr-Latn": [
        "Vodio kompletan frontend razvoj AI Hub-a, enterprise platforme za suverenitet i upravljanje podacima koja omogućava bezbedno upravljanje, pribavljanje i deljenje podataka unutar ekosistema podataka, uz poštovanje pravnih i regulatornih standarda.",
        "Arhitektonski postavio i razvio celu frontend aplikaciju od nule u React-u 19, TypeScript-u i Material-UI-ju, sa modernom, skalabilnom bazom koda i modularnom arhitekturom. Implementirao složene funkcije: pregled kataloga podataka, upravljanje karticama podataka, orkestraciju radnih tokova, integraciju AI chatbota i kontrolne table sa vizualizacijom podataka u realnom vremenu.",
        "Implementirao autentifikaciju preko OIDC/OAuth-a, podršku za više jezika (i18n) i responzivne UI komponente. Postavio testnu infrastrukturu sa Playwright E2E testovima i CI/CD integracijom za automatsku kontrolu kvaliteta, i blisko sarađivao sa backend timom na dizajnu i integraciji RESTful API-ja.",
      ],
    },
    stack: ["React", "TypeScript", "Material-UI", "OIDC / OAuth", "i18n", "Playwright"],
  },
  {
    company: "nexyo",
    logo: nexyoLogo,
    role: { en: "Frontend Developer", "sr-Latn": "Frontend programer" },
    type: "freelance",
    workMode: "remote",
    location: {
      en: "Sarajevo, Federation of Bosnia and Herzegovina, Bosnia and Herzegovina",
      "sr-Latn": "Sarajevo, Federacija Bosne i Hercegovine, Bosna i Hercegovina",
    },
    companyCountry: { en: "Austria", "sr-Latn": "Austrija" },
    start: "2024-10",
    end: "2025-02",
    summary: {
      en: "Built the whole web interface of Daseen, a search engine for dataset profiles across distributed dataspace networks.",
      "sr-Latn": "Samostalno razvio ceo veb interfejs Daseen-a, pretraživača profila skupova podataka u distribuiranim mrežama prostora podataka.",
    },
    description: {
      en: [
        "Led frontend development for Daseen (Dataspace Search Engine), a specialized platform for discovering Extended Dataset Profiles across distributed dataspace networks. Built the entire JavaScript-based web interface independently, including search with advanced filtering, detailed profile views, and a landing page for dataspace ecosystems.",
        "Integrated with Django Rest Framework backend APIs and managed a Docker-based development environment. Delivered a fully functional search interface that made complex dataspace metadata accessible and navigable.",
      ],
      "sr-Latn": [
        "Vodio frontend razvoj za Daseen (Dataspace Search Engine), specijalizovanu platformu za pronalaženje proširenih profila skupova podataka u distribuiranim mrežama prostora podataka. Samostalno razvio ceo veb interfejs u JavaScript-u, uključujući pretragu sa naprednim filterima, detaljne prikaze profila i početnu stranu za ekosisteme prostora podataka.",
        "Integrisao interfejs sa backend API-jima u Django Rest Framework-u i održavao razvojno okruženje zasnovano na Dockeru. Isporučio potpuno funkcionalan interfejs za pretragu koji je složene metapodatke učinio pristupačnim i preglednim.",
      ],
    },
    stack: ["JavaScript", "React", "Django REST Framework", "Docker"],
  },
  {
    company: "emprium",
    logo: empriumLogo,
    role: { en: "Frontend Developer", "sr-Latn": "Frontend programer" },
    type: "freelance",
    workMode: "remote",
    location: {
      en: "Sarajevo, Federation of Bosnia and Herzegovina, Bosnia and Herzegovina",
      "sr-Latn": "Sarajevo, Federacija Bosne i Hercegovine, Bosna i Hercegovina",
    },
    companyCountry: { en: "Austria", "sr-Latn": "Austrija" },
    start: "2024-04",
    end: "2024-05",
    summary: {
      en: "Turned Figma designs into working, responsive UI for a Django-based data industry platform.",
      "sr-Latn": "Pretvarao Figma dizajne u funkcionalan, responzivan interfejs za platformu iz industrije podataka zasnovanu na Django-u.",
    },
    description: {
      en: [
        "Worked on a data industry platform built with Django. Focused primarily on frontend development, turning Figma designs into working UI components and features. Built responsive interfaces and worked with the backend team to integrate functionality.",
      ],
      "sr-Latn": [
        "Radio na platformi iz industrije podataka razvijenoj u Django-u. Fokusirao se na frontend: pretvarao Figma dizajne u funkcionalne UI komponente i funkcije, gradio responzivne interfejse i sa backend timom integrisao funkcionalnosti.",
      ],
    },
    stack: ["Django", "HTML5", "Figma"],
  },
  {
    company: "Singularity.IS",
    logo: singularityLogo,
    role: { en: "Full Stack Software Developer", "sr-Latn": "Full-stack softverski programer" },
    type: "fullTime",
    workMode: "onSite",
    location: {
      en: "East Sarajevo, Republika Srpska, Bosnia and Herzegovina",
      "sr-Latn": "Istočno Sarajevo, Republika Srpska, Bosna i Hercegovina",
    },
    companyCountry: { en: "BiH", "sr-Latn": "BiH" },
    start: "2022-08",
    end: "2023-12",
    summary: {
      en: "Full-stack work across client projects, including a real-time chat application in React, Node.js and Socket.io.",
      "sr-Latn": "Full-stack rad na projektima za klijente, uključujući aplikaciju za razgovor u realnom vremenu u React-u, Node.js-u i Socket.io-u.",
    },
    description: {
      en: [
        "Contributed to several projects that required strong problem-solving skills, attention to detail, and the ability to work collaboratively with cross-functional teams. For example, I was instrumental in developing a real-time chat application using React, Node.js, and Socket.io that allowed users to communicate with each other seamlessly.",
        "Used a wide range of technologies, including PHP with Laravel and Yii2, Python with FastAPI, JavaScript and TypeScript with React and Angular, HTML5, CSS, jQuery and more.",
      ],
      "sr-Latn": [
        "Radio na nekoliko projekata koji su zahtevali dobro rešavanje problema, pažnju na detalje i saradnju sa multidisciplinarnim timovima. Na primer, imao sam ključnu ulogu u razvoju aplikacije za razgovor u realnom vremenu u React-u, Node.js-u i Socket.io-u, preko koje korisnici nesmetano komuniciraju.",
        "Koristio širok spektar tehnologija: PHP sa Laravel-om i Yii2, Python sa FastAPI-jem, JavaScript i TypeScript sa React-om i Angular-om, HTML5, CSS, jQuery i druge.",
      ],
    },
    stack: ["React", "Node.js", "Socket.io", "Laravel", "Yii2", "PHP", "FastAPI", "Angular", "TypeScript"],
  },
];
