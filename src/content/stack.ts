import type { Localized } from "@/content/localized";

/*
 * The full tech stack: the one list the About page shows in full and the home
 * page shows the `core` part of. Built from the dependencies, Docker images
 * and CI of every project on record (Dec 2026) plus the stacks of past roles.
 *
 *   daily    in the recent projects with most of the commits
 *   shipped  used for real in at least one project or role, but not every day
 *
 * Names are not translated.
 */

export type StackLevel = "daily" | "shipped";

export interface StackItem {
  name: string;
  level: StackLevel;
  /** A Simple Icons slug, for the logo. Tools without one show their name only. */
  icon?: string;
  /** Shown in the home page's core row, in this order. */
  core?: boolean;
}

export interface StackGroup {
  id: string;
  label: Localized;
  items: StackItem[];
}

/** Simple Icons slugs by tool name; see https://simpleicons.org. */
const ICONS: Record<string, string> = {
  "TypeScript": "typescript",
  "JavaScript": "javascript",
  "Python": "python",
  "HTML & CSS": "html5",
  "Bash": "gnubash",
  "PHP": "php",
  "React": "react",
  "Next.js": "nextdotjs",
  "Vite": "vite",
  "Tailwind CSS": "tailwindcss",
  "shadcn/ui": "shadcnui",
  "TanStack Query": "reactquery",
  "React Hook Form": "reacthookform",
  "Zod": "zod",
  "React Router": "reactrouter",
  "i18next": "i18next",
  "Radix UI": "radixui",
  "Material UI": "mui",
  "Google Maps": "googlemaps",
  "Angular": "angular",
  "React Native": "react",
  "Expo": "expo",
  "Expo Router": "expo",
  "EAS Build": "expo",
  "Electron": "electron",
  "Node.js": "nodedotjs",
  "Express": "express",
  "FastAPI": "fastapi",
  "Pydantic": "pydantic",
  "SQLAlchemy": "sqlalchemy",
  "Prisma": "prisma",
  "OpenAPI": "openapiinitiative",
  "Django": "django",
  "Django REST Framework": "django",
  "Celery": "celery",
  "Socket.io": "socketdotio",
  "Laravel": "laravel",
  "PostgreSQL": "postgresql",
  "S3 / MinIO": "minio",
  "Redis": "redis",
  "Claude API": "claude",
  "JWT": "jsonwebtokens",
  "Docker": "docker",
  "Docker Compose": "docker",
  "nginx": "nginx",
  "GitHub Actions": "githubactions",
  "Linux servers": "linux",
  "Let's Encrypt": "letsencrypt",
  "Netlify": "netlify",
  "Resend": "resend",
  "Sentry": "sentry",
  "Vitest": "vitest",
  "pytest": "pytest",
  "ESLint": "eslint",
  "Prettier": "prettier",
  "Ruff": "ruff",
  "Jest": "jest",
  "Figma": "figma",
};

const daily = (name: string, core = false): StackItem => ({ name, level: "daily", core, icon: ICONS[name] });
const shipped = (name: string): StackItem => ({ name, level: "shipped", icon: ICONS[name] });

export const stack: StackGroup[] = [
  {
    id: "languages",
    label: { en: "Languages", "sr-Latn": "Jezici" },
    items: [daily("TypeScript", true), daily("JavaScript"), daily("Python", true), daily("SQL"), daily("HTML & CSS"), shipped("Bash"), shipped("PHP")],
  },
  {
    id: "frontend",
    label: { en: "Frontend", "sr-Latn": "Frontend" },
    items: [
      daily("React", true),
      daily("Next.js", true),
      daily("Vite"),
      daily("Tailwind CSS"),
      daily("shadcn/ui"),
      daily("TanStack Query"),
      daily("React Hook Form"),
      daily("Zod"),
      daily("React Router"),
      daily("i18next"),
      shipped("next-intl"),
      shipped("Radix UI"),
      shipped("Material UI"),
      shipped("Recharts"),
      shipped("Google Maps"),
      shipped("Angular"),
    ],
  },
  {
    id: "mobile",
    label: { en: "Mobile", "sr-Latn": "Mobilno" },
    items: [
      daily("React Native", true),
      daily("Expo", true),
      daily("Expo Router"),
      daily("EAS Build"),
      daily("Push notifications"),
      shipped("React Native Paper"),
      shipped("Reanimated"),
      shipped("React Native Maps"),
      shipped("Background location"),
    ],
  },
  {
    id: "desktop",
    label: { en: "Desktop", "sr-Latn": "Desktop" },
    items: [shipped("Electron"), shipped("electron-vite"), shipped("electron-builder")],
  },
  {
    id: "backend",
    label: { en: "Backend", "sr-Latn": "Backend" },
    items: [
      daily("Node.js", true),
      daily("Express"),
      daily("FastAPI", true),
      daily("Pydantic"),
      daily("SQLAlchemy"),
      daily("Alembic"),
      daily("Prisma"),
      daily("REST"),
      daily("OpenAPI"),
      shipped("Django"),
      shipped("Django REST Framework"),
      shipped("Celery"),
      shipped("pg-boss"),
      shipped("Server-sent events"),
      shipped("Socket.io"),
      shipped("Laravel"),
      shipped("Yii2"),
    ],
  },
  {
    id: "data",
    label: { en: "Data and storage", "sr-Latn": "Podaci i skladištenje" },
    items: [daily("PostgreSQL", true), daily("S3 / MinIO"), shipped("Redis")],
  },
  {
    id: "ai",
    label: { en: "AI", "sr-Latn": "AI" },
    items: [shipped("Claude API"), shipped("OpenAI API"), shipped("Tool use")],
  },
  {
    id: "auth",
    label: { en: "Auth", "sr-Latn": "Autentifikacija" },
    items: [daily("OIDC / OAuth 2"), daily("JWT"), daily("Zitadel")],
  },
  {
    id: "infrastructure",
    label: { en: "Infrastructure", "sr-Latn": "Infrastruktura" },
    items: [
      daily("Docker", true),
      daily("Docker Compose"),
      daily("nginx"),
      daily("GitHub Actions"),
      daily("Linux servers"),
      shipped("Let's Encrypt"),
      shipped("restic backups"),
      shipped("AWS"),
      shipped("Netlify"),
      shipped("Resend"),
      shipped("Sentry"),
    ],
  },
  {
    id: "testing",
    label: { en: "Testing and quality", "sr-Latn": "Testiranje i kvalitet" },
    items: [
      daily("Vitest"),
      daily("Supertest"),
      daily("pytest"),
      daily("ESLint"),
      daily("Prettier"),
      daily("Ruff"),
      shipped("Playwright"),
      shipped("Jest"),
      shipped("Detox"),
      shipped("Maestro"),
      shipped("mypy"),
    ],
  },
  {
    id: "design",
    label: { en: "Design", "sr-Latn": "Dizajn" },
    items: [shipped("Figma")],
  },
];

/** The home page's tiles: every `core` item, in list order, with its group. */
export const coreStack: (StackItem & { group: Localized })[] = stack.flatMap((group) =>
  group.items.filter((item) => item.core).map((item) => ({ ...item, group: group.label })),
);

/** Everything else that has a logo, once per logo, for the home page's moving rows. */
export const logoStack: StackItem[] = (() => {
  const seen = new Set(coreStack.map((item) => item.icon));
  return stack
    .flatMap((group) => group.items)
    .filter((item) => item.icon && !seen.has(item.icon) && seen.add(item.icon));
})();

export const stackCount = {
  tools: stack.reduce((sum, group) => sum + group.items.length, 0),
  areas: stack.length,
};
