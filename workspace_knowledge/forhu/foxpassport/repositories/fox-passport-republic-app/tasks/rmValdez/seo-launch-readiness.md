---
title: SEO launch readiness (app#483)
status: archived
updated: 2026-12-10
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
---

# SEO launch readiness (app#483)

## Status and resume point

- **State:** done (rmValdez accepted the 2026-12-10 JSON-LD check in place of Google's Rich Results Test; the Facebook Sharing Debugger waits for the launch domain. Segment 5 checked on dev 2026-12-09; share image gap fixed in [app#509](https://github.com/FORHU/fox-passport-republic-app/pull/509), released to dev 2026-12-09 (app#516) and verified)
- **Done so far:**
  - Segments 1–4 implemented, tested, and opened in [PR app#489](https://github.com/FORHU/fox-passport-republic-app/pull/489) (`fix/483-seo-launch-readiness` → `staging`, CI `Lint, Build & Test` passed 2026-12-07). Full implementation history in [Luwijiiiiiiii/seo-launch-readiness.md](../Luwijiiiiiiii/seo-launch-readiness.md). (Luwijiiiiiiii, 2026-12-07)
  - Task taken over by `rmValdez` to complete review/merge and Segment 5 post-deploy verification. (rmValdez, 2026-12-08)
  - Segment 5 on dev (app#489 is on `main`): home, event (`/event/seed-template-bulk-birthday-cebu-4`), venue (`/venues/seed-venue-laguna-lakeside-resort`) and Foxer pages return 200 with valid JSON-LD (WebSite + Organization; Product + Offer; Place + GeoCoordinates + PostalAddress; Person), canonical and `og:url` on `https://foxpassport.com`; event and venue `/opengraph-image` return `image/png` (1.6 MB and 316 KB); sitemap 200 (50 events, 50 venues, 30 Foxers); `robots.txt` disallows all on dev. Gap: a Foxer without a photo has no `og:image`/`twitter:image`, although `src/app/foxer/[id]/page.tsx` says it falls back to `app/opengraph-image.tsx` (rmValdez, 2026-12-09).
  - Same gap on all 19 category pages and in `user/[id]` (sets `openGraph` without an image). Cause: Next.js merges metadata shallowly, so a page setting `openGraph`/`twitter` drops the layout's image. Issue app#508; branch `fix/default-share-image`, PR app#509: `DEFAULT_SHARE_IMAGE` listed on those pages, 4 new tests; type-check, validate, build passed; lint 0 errors (86 warnings, as staging); `pnpm test` 247 files / 1,826 tests passed (rmValdez, 2026-12-09).
- **Next steps:**
  1. Done 2026-12-09 after release app#516: `og:image` and `twitter:image` present on dev for `/categories/<id>`, `/foxer/<id>` (ef-01, no photo), `/user/regular` and `/` (all `foxpassport.com/opengraph-image` or `/twitter-image`) (rmValdez, 2026-12-09).
  2. Run Google Rich Results Test (code mode) on home, event, venue and Foxer pages: needs a browser. Checked without it 2026-12-10 (fetched the dev pages, parsed every JSON-LD block): all parse. Home: WebSite + Organization. Event `seed-template-bulk-birthday-cebu-4`: Product with name, image, description, brand, and an Offer (price `48600`, `PHP`, `InStock`, seller Person), which meets Google's Product snippet requirement (offers). Venue `seed-venue-laguna-lakeside-resort`: Place with PostalAddress and GeoCoordinates. Foxer `cda46ddd-…`: Person with jobTitle and address. Not errors, but Google may flag them: Organization appears twice with the same `@id` (logo as ImageObject in the layout, as a URL string on event/venue pages); the venue's `addressCountry` is `Philippines`, but the Foxer's is `PH`; Product has no `aggregateRating`/`review` (optional). An unknown Foxer id (`/foxer/ef-01`) answers 200 with "Foxer Not Found" and `noindex` (rmValdez, 2026-12-10).
  3. Mark task done once dev verification passes (Facebook Sharing Debugger waits for the launch domain).
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-app`: `fix/483-seo-launch-readiness` (merged via app#489); local clone on `fix/default-share-image` (pushed, clean).
- **PR mode:** `auto` (visibility: `ready`, from project README)
- **Issues:** `fox-passport-republic-app#483` (https://github.com/FORHU/fox-passport-republic-app/issues/483), closed (merged to staging).; `fox-passport-republic-app#508` (https://github.com/FORHU/fox-passport-republic-app/issues/508), closed (merged to staging), board `Dev - Done`.
- **Blockers and open questions:** none (the 2026-12-08 GitHub HTTPS error no longer occurs).
- **Last verified:** 2026-12-10

## Objective

Complete merge and post-deploy verification for the SEO launch readiness fixes in `fox-passport-republic-app` (`app#483`).

## Affected repositories

- `fox-passport-republic-app`: SEO metadata, JSON-LD, share images, on-page fixes.

## Deliverables & Architecture Reference

- **Prior Task Record:** [Luwijiiiiiiii/seo-launch-readiness.md](../Luwijiiiiiiii/seo-launch-readiness.md)

## Requirements

- **In scope:** Merge PR `app#489` and complete Segment 5 verification on `dev.foxpassport.com`.
- **Out of scope:** DevOps launch domain setup and Facebook Sharing Debugger before launch domain is live.

## Acceptance criteria

PR `app#489` merged to `staging`, deployed to `dev.foxpassport.com`, `/opengraph-image` verified on real event/venue pages, and Rich Results Test clean on home, event, venue, and Foxer pages.

## Testing requirements

CI `Lint, Build & Test` on `app#489` (already passing 2026-12-07) plus post-deploy browser/Rich Results checks on `dev.foxpassport.com`.
