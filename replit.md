# OutSearched

A marketing site for OutSearched — proprietary deal sourcing and buy-side advisory for lower middle market (LMM) private equity firms, family offices, independent sponsors, and corporate development teams.

## Run & Operate

- Web app runs via the `artifacts/web: web` workflow (`pnpm --filter @workspace/web run dev`)
- `pnpm --filter @workspace/web run typecheck` — typecheck the web app
- `pnpm --filter @workspace/web run build` — production build (static, output in `dist/public`)

## Stack

- pnpm workspaces, Node.js, TypeScript 5.9
- Web: React 19 + Vite (static site, served at `/`)
- Routing: react-router v7 (`BrowserRouter`, SPA fallback configured for production)
- Styling: Tailwind CSS v3 + PostCSS, shadcn theme tokens, lucide-react icons

## Where things live

- `artifacts/web/` — the OutSearched marketing site (ported from github.com/acg-data/outsearched2)
  - `src/pages/` — page components (Home, About, WhoWeServe, Services, FAQ, Contact, NotFound)
  - `src/templates/` — dynamic detail pages (BuyerPage, ServicePage)
  - `src/components/` — Layout, Blocks, Button
  - `src/data/site.ts` — site content (copy, services, buyer segments, FAQs)
  - `src/lib/constants.ts` — site constants (booking URL, contact email, Vimeo URL)
  - `public/assets/` — images and static assets
- `artifacts/api-server/`, `lib/*` — unused scaffold packages from the monorepo template

## Architecture decisions

- The site is fully static/frontend-only; no backend or database is used.
- Tailwind v3 (not the monorepo scaffold's v4) is used because the source project ships a v3 + shadcn config.
- Routing base path is derived from `import.meta.env.BASE_URL` so the app works under any preview prefix.

## Product

A multi-page marketing site with a hero video, service offerings, buyer segments, FAQs, and a Calendly-based "Book a strategy call" CTA.

## User preferences

- No em dashes (—) anywhere in site copy; they read "AI-y". When pulling/porting content that contains them, rewrite contextually (comma, colon, period, or restructure), never a blanket character swap. Verify with `rg -c "—" artifacts/web/src`.

## Gotchas

- The hero Vimeo embed may not render inside the screenshot/preview sandbox (shows a connection-security message); it works for real visitors.

## Pointers

- See the `pnpm-workspace` skill for workspace structure and package details
