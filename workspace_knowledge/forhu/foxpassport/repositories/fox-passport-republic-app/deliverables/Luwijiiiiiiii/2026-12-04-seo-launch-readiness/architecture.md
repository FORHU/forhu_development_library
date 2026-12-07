---
title: SEO launch readiness - domain-ready setup, safe JSON-LD, valid markup, share images (architecture)
status: active
updated: 2026-12-07
created_by: Luwijiiiiiiii
updated_by: [Luwijiiiiiiii]
---

# Architecture: SEO launch readiness (app#483)

Shared plan for the partner dev: [FoxPassport app: SEO hardening plan](https://claude.ai/artifact/TGej8R3FKBPwjNGmj2rgJ9) (Claude Docs, private until shared).

## Scope

The app's public, indexable pages: home, event, venue, category, Foxer profile and the legal pages. No API, database or mobile change. `dev.foxpassport.com` stays `noindex` by design (#231); the launch domain is not fixed yet, so nothing may depend on `foxpassport.com` being the final host.

## How it works

- **One site URL (item 10).** `src/shared/lib/seo.ts` exports `siteUrl` (from `NEXT_PUBLIC_APP_URL`, trailing slashes trimmed, current fallback `https://foxpassport.com`). `layout.tsx` (`metadataBase`), `robots.ts`, `sitemap.ts` and the JSON-LD components import it instead of rebuilding it. Page metadata uses relative paths resolved by `metadataBase`. A domain change is one build env var.
- **Safe JSON-LD (item 4).** `src/shared/components/seo/JsonLd.tsx` holds `serializeJsonLd()` (`JSON.stringify` + `<` escaped as `<`) and `<JsonLd data>`. The four components (`EventJsonLd`, `FoxerJsonLd`, `PlaceJsonLd`, `WebsiteJsonLd`) render through it.
- **Product, not Event (item 5).** An event template has no date of its own (API schema: only `publicOpenAt`, when booking opens; dates live on each booking's `Event`, which has no public page). `EventJsonLd` therefore always emits `Product` + `Offer` (price from `estimatedTotal`, PHP, `SoldOut` when full, organizer as `seller`) and emits nothing for an unpriced template. Decided 2026-12-07 (option A).
- **Share images (item 6).** File-based `opengraph-image.tsx` + `twitter-image.tsx` (root, event, venue), all drawn by `src/shared/lib/og/shareImage.tsx` with `ImageResponse` from `next/og`, 1200x630. Fonts are woff files in `public/fonts/og/` (Docker copies `public/`, so they resolve from `process.cwd()`). A creator photo is drawn only if PNG/JPEG, otherwise the branded card. Logo fallbacks are gone; pages inherit the root card, except static `openGraph` objects (legal pages), which list `DEFAULT_SHARE_IMAGE` from `seo.ts`. Prices read "PHP x" (no "₱" glyph in the brand fonts).
- **Alt text (7), one h1 (8), meta descriptions (9).** The landing feature tiles render the `alt` the data already had. The event page keeps its two `<h1>`s: CSS shows exactly one at any width, and demoting the mobile one would leave phones without a visible heading (decided 2026-12-07). `toMetaDescription()` in `seo.ts` replaces `slice(0, 160)`.
- **Verification (item 11).** Root `metadata.verification` from `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` / `NEXT_PUBLIC_BING_SITE_VERIFICATION`, only when set.

## How it collides with the project

- **#231 dev noindex** (`indexingDisabled`, `isNonProductionHost`, `src/__tests__/seo/indexing.test.ts`) stays as is. Its tests assert `https://foxpassport.com/sitemap.xml` from the default, which `siteUrl` keeps.
- **Landing redesign (app#461, merged)** owns `src/features/landing/journey/*`; item 7 only adds `alt` data there.
- **Open PRs on 2026-12-04:** 2, neither touches these files.
- **Caching:** `opengraph-image` routes read through the existing cached fetchers (`getPublicEventTemplateById`, `getVenueById`, revalidate 60, tags unchanged). No booking or auth path is touched.
- **Security:** item 4 closes stored XSS through creator-written names and descriptions in JSON-LD.

```mermaid
flowchart LR
  ENV[NEXT_PUBLIC_APP_URL] --> SEO[seo.ts siteUrl]
  SEO --> LAYOUT[layout metadataBase]
  SEO --> ROBOTS[robots.ts]
  SEO --> SITEMAP[sitemap.ts]
  SEO --> LD[JsonLd components]
  LAYOUT --> PAGES[page metadata: relative URLs]
  DATA[cached public fetchers] --> LD
  DATA --> OG[opengraph-image routes]
```
