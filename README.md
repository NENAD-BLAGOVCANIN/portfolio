# Portfolio

Personal portfolio site.

| | |
|---|---|
| Framework | Next.js (App Router) + TypeScript |
| Styling | Tailwind CSS v4 + shadcn/ui (new-york, Radix) |
| Icons | lucide-react |
| i18n | next-intl: English, Serbian (Latin) |

## Develop

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
npm run lint
```

Add shadcn components: `npx shadcn@latest add <component>`

## Look and feel

Ported from `taskcivic-landing`. Tokens live in `src/app/globals.css`.

| Token | Value |
|---|---|
| Brand | Green, `oklch(0.55 0.15 152)` light / `oklch(0.72 0.17 152)` dark. Change the hue to re-colour |
| Neutrals | Zinc |
| Fonts | Geist Sans, Geist Mono |
| Radius | `0.625rem` |
| Theme | Light / dark / system, set before first paint |

## Languages

No locale in the URL. The language menu sets a `NEXT_LOCALE` cookie; without one, the browser's `Accept-Language` picks (sr, bs, hr, cnr → Serbian), else English. Pages therefore render per request (`instant = false` in the root layout).

To add a language: add it to `src/i18n/config.ts` and copy `src/locales/en/` to `src/locales/<locale>/`.

## Structure

| Path | Purpose |
|---|---|
| `src/app/` | Routes, root layout, global CSS and tokens |
| `src/components/ui/` | Design system: `Typography`, `Button`, `Section`, `Container`, `FeatureCard`, `IconTile`, form fields, etc. |
| `src/components/layout/` | Header, footer, theme toggle, `SiteShell`, `PageLayout` |
| `src/app/experience/`, `src/app/projects/` | Full Experience and Projects pages |
| `src/content/` | Experience entries and projects (data, both languages side by side) |
| `src/assets/projects/` | Project screenshots, 1200 x 710 |
| `src/components/sections/` | Home page sections |
| `src/components/icons/` | Brand icons Lucide doesn't ship |
| `src/i18n/` | Locales, cookie / Accept-Language negotiation |
| `src/locales/<locale>/` | Translated strings, one JSON file per namespace. English is the reference type |
| `src/config/site.ts` | Name, nav, social links |
| `src/lib/` | `cn()` helper, theme provider |
