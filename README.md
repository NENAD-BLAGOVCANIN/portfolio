# Portfolio

Personal portfolio site.

| | |
|---|---|
| Framework | Next.js (App Router) + TypeScript |
| Styling | Tailwind CSS v4 + shadcn/ui (new-york, Radix) |
| Icons | lucide-react |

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

## Structure

| Path | Purpose |
|---|---|
| `src/app/` | Routes, root layout, global CSS and tokens |
| `src/components/ui/` | Design system: `Typography`, `Button`, `Section`, `Container`, `FeatureCard`, `IconTile`, form fields, etc. |
| `src/components/layout/` | Header, footer, theme toggle, `SiteShell`, `PageLayout` |
| `src/components/sections/` | Home page sections |
| `src/components/icons/` | Brand icons Lucide doesn't ship |
| `src/config/site.ts` | Name, nav, social links |
| `src/lib/` | `cn()` helper, theme provider |
