---
name: Pulling upstream changes from the source repo
description: How to port changes from the standalone source repo into this monorepo web artifact
---

This web artifact is a port of the standalone repo `github.com/acg-data/outsearched2`.

**How to pull upstream changes (e.g. "pull the changes from the github link"):**
1. Shallow-clone it: `git clone --depth 1 https://github.com/acg-data/outsearched2.git /tmp/outsearched2` (public, no auth).
2. The standalone and our artifact share the same `@/` import alias, the same component/util names (`@/components/Button`, `@/lib/utils` `cn`, `@/lib/constants` `BOOKING_HASH`, `@/hooks/usePageMeta`), and `react-router` (v7). So source `src/` files can usually be copied **wholesale** with no import rewrites.
3. `src/data/site.ts` content (buyerPages, faqSections, stats, logos, etc.) tracks upstream 1:1 — only the type defs and the section being edited differ. Diff before/after the edited section to confirm the rest is identical, then copy the whole file.
4. Service pages are **data-driven**: a single generic `src/templates/ServicePage.tsx` renders all services from the `servicePages` array + `ServicePageContent`/`ServiceFeatureCard`/`ServiceComparison` types in `site.ts`. Do NOT build per-service bespoke page components — upstream drives every service through the generic template. Service hero/proof/CTA images are external Unsplash URLs, not local assets.

**Why:** keeps us aligned with upstream and avoids divergence. A one-off bespoke page (e.g. a custom Internal Business Development page with a static route before `/services/:slug`) gets superseded the moment upstream generalizes that design to all services — remove the override + its assets when porting.
