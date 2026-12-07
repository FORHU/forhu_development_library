---
title: SEO launch readiness (deliverables)
status: active
updated: 2026-12-07
created_by: Luwijiiiiiiii
updated_by: [Luwijiiiiiiii]
---

# Deliverables: SEO launch readiness (app#483)

Worked in small segments, one or two items per sitting, each ending with its checks.

## Segments

1. **Segment 1: one site URL + safe JSON-LD (items 10, 4).** `siteUrl` in `seo.ts`; `JsonLd.tsx` with `serializeJsonLd`; the four JSON-LD components, `layout.tsx`, `robots.ts`, `sitemap.ts` and the four legal pages use them. Tests for escaping and a custom `NEXT_PUBLIC_APP_URL`.
2. **Segment 2: Event vs Product + meta descriptions (items 5, 9).** `EventJsonLd` branching; `toMetaDescription()` used by event and venue `generateMetadata`. Tests.
3. **Segment 3: share images (item 6).** Root, event and venue `opengraph-image.tsx` (+ `twitter-image`), brand font from `public/`, remove the logo fallbacks.
4. **Segment 4: alt text, one h1, verification (items 7, 8, 11).**
5. **Segment 5: verification and PR.** CI mirror (`pnpm validate`, `lint`, `type-check`, `test`, `build`), dev checks (Rich Results Test in code mode, `/opengraph-image` on dev), PR to `staging` with `Closes #483`, board Dev - Done when CI is green. Never merged by us.

## Acceptance checklist

- [ ] `</script><script>alert(1)</script>` in a description renders harmlessly; JSON-LD holds no raw `<`.
- [ ] Rich Results Test (code mode): no errors on home, event, venue, Foxer.
- [x] A template -> `Product` + `Offer` priced from `estimatedTotal`; unpriced -> no JSON-LD; `publicOpenAt` never used as a date. (Templates have no date of their own; changed from "dated -> Event" on 2026-12-07.)
- [x] `/opengraph-image` is a 1200x630 PNG; event and venue have their own. (Real event/venue photos still to check on dev.)
- [x] Landing feature photos have alt text; event page shows one `<h1>` at any width (two in the HTML, one always `display: none`; kept by decision 2026-12-07).
- [x] Event and venue descriptions end on a whole word, no markdown, <=156 chars.
- [ ] `NEXT_PUBLIC_APP_URL=https://example.test` changes every absolute URL (canonical, og, JSON-LD, robots, sitemap).
- [x] Verification meta only when its env var is set.
- [ ] Lint, type-check, test, build pass.
