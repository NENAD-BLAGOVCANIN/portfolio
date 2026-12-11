# Portfolio

Personal portfolio site.

| | |
|---|---|
| Framework | Next.js (App Router) + TypeScript |
| Styling | Tailwind CSS v4 + shadcn/ui |
| Icons | lucide-react |

## Develop

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
npm run lint
```

Add shadcn components: `npx shadcn@latest add <component>`

## Structure

| Path | Purpose |
|---|---|
| `src/app/` | Routes, root layout, global CSS |
| `src/components/ui/` | shadcn components (generated) |
| `src/components/layout/` | Header, footer |
| `src/components/sections/` | Home page sections |
| `src/config/site.ts` | Name, links, nav |
| `src/lib/utils.ts` | `cn()` helper |
