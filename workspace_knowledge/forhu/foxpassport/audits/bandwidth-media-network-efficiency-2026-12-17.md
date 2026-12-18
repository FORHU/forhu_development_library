---
title: FoxPassport bandwidth, media delivery and network efficiency audit
status: in progress
updated: 2026-12-17
created_by: rmValdez
updated_by: rmValdez
---

# Bandwidth, media delivery and network efficiency audit

## Decision summary

This is an evidence-limited, read-only audit. No bandwidth recommendation is treated as a confirmed defect, and no product, CDN, database, or infrastructure change was made. Existing optimizations are already present across the clients and API. The measurements below support a few follow-up baselines, but are not sufficient to justify implementation or claim an end-user performance gain.

## Scope and method

Reviewed current API, Web, and Mobile source snapshots on 2026-12-17, plus the documented API video ADR and existing Development Library architecture notes. Made individual read-only GET requests against public Dev endpoints and locally compressed one fetched JSON body for a size comparison. No load test, authenticated request, private object access, upload, infrastructure change, production request, or billing-console inspection was performed.

Snapshots reviewed: API `03e0a2b8` (`_wt-api-seed-rotate-clean`), Web `4dcd10e3` (`_wt-app-provider-specialty-suggestions`), Mobile `71daece` (`_wt-mob-deleted-author-links`). These are task snapshots, not all necessarily the deployed release commits.

## Existing controls and optimizations verified in source

- **API images:** static images are EXIF-rotated, not upscaled beyond 1600×1600, and encoded as WebP quality 80. The separate private-document flow can use a larger bound; it must remain separate from public caching. Source comments describing typical output sizes are not backed by a reproducible real-photo benchmark in the reviewed evidence.
- **API videos:** accepted videos are validated and transcoded server-side to vertical H.264/AAC, at most 30 seconds and 4 MB, with a JPEG poster. API tests exercise synthetic clips. ADR 0007 documents one synthetic 43 MB input to 3.2 MB output; this is not a representative user-media distribution.
- **Video cache metadata:** the video upload helper sets `public, max-age=31536000, immutable` for generated video/poster objects. This does not establish CloudFront cache-hit behavior or cover all media paths.
- **Voice:** API normalizes voice to mono AAC at 48 kbps, caps duration at 120 seconds and raw upload at 5 MB. Mobile voice players initialize on user tap. A 120-second stream at 48 kbps is nominally about 0.72 MB before container/protocol overhead; this is arithmetic, not an observed transfer.
- **Feed/API:** recent and saved feeds use cursor pagination (default 20, max 50). Redis caching is selective and fail-soft, rather than blanket-caching personalized responses.
- **Web:** Next Image is configured for S3/CloudFront images; public server fetches use revalidation, while authenticated/dynamic fetches use `no-store`. TanStack Query defaults to a 30-second stale time and does not refetch on window focus. Feed video elements request `preload="metadata"`; playback selection is visibility-aware.
- **Mobile:** `NetworkImageBox` uses disk caching and display-size-based memory dimensions; the Republic feed pages by 10; video playback is initialized for the focused visible item; voice playback starts on tap. Image selection requests max width 1600 and quality 85. Selected videos may be up to 100 MB and are sent to the API for server-side transcoding.
- **Maps:** Web Mapbox is dynamically imported. Mobile map tiles are requested only when the map UI is shown. Actual tile counts and Mapbox billing data were not available.

## Reproducible sample observations

These are one-off samples, not p50/p95 or population baselines. The capture used public Dev over the network with `Accept-Encoding: gzip`; response bodies were not retained in the audit record.

| Request | HTTP | Transferred body | Total time | Response observations |
|---|---:|---:|---:|---|
| `GET /api/v1/categories` | 200 | 6,538 bytes | 0.350 s | Weak ETag; `Server: Caddy`; no `Content-Encoding` or `Cache-Control` observed |
| `GET /api/v1/feed?limit=1&mode=recent` | 200 | 2,290 bytes | 0.217 s | No `Content-Encoding` or `Cache-Control` observed |
| `GET /api/v1/feed?limit=20&mode=recent` | 200 | 29,090 bytes | 0.263 s | `Content-Length: 29090`; no `Content-Encoding` or `Cache-Control` observed |
| Categories with `If-None-Match: *` | 304 | 0 response-body bytes | — | Conditional response works; this did not test revalidation with the exact returned ETag |

Compressing the fetched categories body locally produced 1,541 bytes from 6,538 bytes (76.4% smaller). This is only a local gzip size estimate for that response body; it does not measure actual server CPU, wire overhead, latency, or savings on other endpoints. A prior attempt to send the exact quoted ETag through PowerShell did not preserve the quotes and is excluded from evidence.

## Findings and smallest next steps

| Observation | Evidence and root-cause status | Implication / risk | Smallest next step; implementation gate |
|---|---|---|---|
| Sampled JSON responses were not compressed despite gzip being requested. | Confirmed for these three public Dev responses only. The application entrypoint has no Express compression middleware; the observed server is Caddy, but Caddy/edge configuration was unavailable. Root cause is not established: edge policy may vary by route or deployment. | Larger JSON transfer is plausible. Compression adds CPU and must preserve correct `Vary` behavior; authenticated/personalized output must not become shared-cacheable. | Ask the infrastructure owner to inspect the active Caddy/edge path and collect route-level encoded/decoded bytes and CPU/latency. Test a representative response before proposing a narrowly scoped change. No global cache rule. |
| For You ranking loads every older candidate row before slicing the candidate pool in service code. | Source-level behavior in `FeedRepo.findRankingCandidates`; each row is a light projection with latest resurfacing. No query row counts, DB time, or endpoint p95 are available. Ranking semantics may depend on this full set. | Possible query/database growth as post history grows; changing the bound could change rank and resurfacing behavior. | Instrument candidate count, query duration, and page latency on synthetic data at increasing history sizes. Only propose a bound/sampling/cache if a measured target is missed and product approves ranking effects. |
| Each mounted Web feed video requests metadata. | `FeedVideo.tsx` sets `preload="metadata"`; there is no browser network trace showing how many requests/bytes occur for offscreen videos. Visibility-aware playback exists. | Possible metadata requests for cards not watched; changing preload can delay first playback or poster selection. | Record a browser network trace for the same 20-item feed on representative desktop/mobile profiles, counting range requests and bytes before/after scroll. Consider `none` until near-viewport only if material transfer is demonstrated and playback UX remains acceptable. |
| Mobile uploads selected video originals (up to the configured 100 MB limit) for server transcoding. | Picker and API limits verified in source. No distribution of selected size, upload bytes/time, retry rate, or failure rate was available. Server transcoding already caps stored output. | Client compression could reduce uplink bytes but adds device CPU/battery, delay, quality changes, and cross-device variability. | Measure selected-source size and upload duration/failure on synthetic test files across representative devices/networks. Evaluate UX and quality before seeking implementation approval. |
| Ordinary media `PutObject` does not set `Cache-Control`; video storage does. | Helper source supports the gap for that path. CloudFront behavior, which can override object metadata, is unknown. Private documents and voice cannot safely inherit public immutable caching. | Could cause repeated revalidation or origin transfer for public images; broad caching could expose private content. No observed cache miss evidence. | Clyde to inspect active distribution behaviors and safe public object metadata separately from private prefixes. Validate authorization and signed-link expiry before any policy change. |
| Some Mobile posters use `Image.network` rather than the shared cached image wrapper. | Source observation only; cache hit/miss behavior and repeat navigation were not measured. | Potential repeated poster transfer, but OS/network caches may already avoid it. | Compare network bytes on a controlled repeated-feed navigation before considering a wrapper change. |
| Map initialization and tile use may be broader than visible user demand. | Dynamic Web import and UI-driven Mobile map surfaces exist; no viewport/network trace or Mapbox metrics were available. | Lazy mounting may save requests but delay map readiness; Mapbox attribution/licensing and user workflow must remain intact. | Browser/mobile trace map requests for a fixed route and viewport, with map opened and not opened; inspect Mapbox usage reports with owner access. |

No finding above is a confirmed user-facing performance defect or approved implementation. The API response samples are evidence of missing content encoding on those responses, not proof of the responsible layer or of a material user impact.

## Scaled transfer scenarios (not forecasts)

The API illustration assumes exactly one 20-item recent-feed response per daily active user per day, using the observed 29,090-byte Dev body. It excludes all other API calls, images, videos, protocol overhead, retries, and any compression. The video illustration assumes every daily active user downloads one full 3.2 MB synthetic 30-second clip per day; range requests and partial playback can lower transferred bytes. Both are arithmetic scenarios, not DAU predictions or billing estimates.

| DAU | One 20-item feed page each | One full synthetic 3.2 MB video each |
|---:|---:|---:|
| 100 | 2.91 MB/day | 320 MB/day |
| 1,000 | 29.09 MB/day | 3.2 GB/day |
| 10,000 | 290.9 MB/day | 32 GB/day |
| 100,000 | 2.909 GB/day | 320 GB/day |

No image-size projection is included because representative output sizes and viewing frequency were not measured. AWS cost, CloudFront hit ratio/origin transfer, database load, and Mapbox spend cannot be inferred without owner-accessible telemetry and billing data.

## Security, compatibility, and UX constraints

- Preserve private-document storage, authorization, audited signed URLs, and existing legacy-document remediation. Never apply public CDN cache behavior to private documents or assume voice is public.
- Personalized feeds and authenticated API responses must retain viewer-specific authorization and must not be placed in a shared cache without an explicit security design.
- Preserve cursor ordering, pinned/re surfaced ranking behavior, media validation, video quality/duration limits, and upload error handling.
- Compression must be negotiated correctly (`Accept-Encoding`/`Vary`) and tested through the actual edge path. Preserve ETags and conditional responses.
- Client-side media changes require representative device/network measurements plus upload quality, battery, accessibility, and failure/retry checks.
- Map optimization must preserve map attribution/licensing and user-visible readiness.

## Proposed validation protocol (before any implementation)

1. Obtain owner-approved access to non-sensitive Dev/production telemetry and the active CDN/Caddy configuration; do not inspect private object contents.
2. Capture a stable baseline over at least 30 equivalent requests per route/profile: status, decoded and transferred bytes, content encoding, cache status, p50/p95 latency, CPU where available, and error rate. Separate authenticated from public traffic.
3. For media, record synthetic and consented representative file sizes, upload/download bytes, range behavior, cache hit/miss, duration, and device/network profile. Exclude personal content.
4. Reproduce any candidate cause locally or in isolated Dev with a control and changed variant; do not use shared Dev writes without authorization.
5. Review authorization, business behavior, compatibility, UX, and rollback before requesting implementation approval.
6. If approved, run equivalent before/after measurements and regression checks on API, Web, and Mobile surfaces affected. Report confidence, sample size, and limitations; passing unit tests alone is not performance evidence.

## Reusable standard proposal (not adopted globally)

For future performance proposals, require: existing-control check; reproducible baseline and target; verified cause; architecture fit; privacy/security/business/UX impact; smallest change; named approval; equivalent before/after measurements; affected-platform regressions; rollback; and a Development Library record with raw metric definitions, sample size, environment, and limitations. Shared guideline changes must be authored in the maintainer's `development_library` and reviewed through its normal process. This audit does not modify global guidelines.

## Proposed follow-up issues (not created)

1. **Measure Dev API response compression and edge behavior** — owner: Clyde/infrastructure plus API; acceptance: repeated route-level encoded/decoded bytes, `Vary`/ETag/304 checks, CPU and p50/p95; any implementation separately approved.
2. **Baseline For You ranking candidate query scaling** — owner: API; acceptance: candidate rows/query time/page p95 at controlled synthetic history sizes, plus product review of ordering semantics.
3. **Measure feed video metadata requests** — owner: Web; acceptance: browser traces for fixed 20-item feed, bytes/range requests and first-play readiness across desktop/mobile profiles.
4. **Measure mobile video upload burden before client compression proposal** — owner: Mobile/API; acceptance: source size, upload duration/failure, output quality and device resource measurements on fixed synthetic clips.
5. **Verify public/private S3 and CloudFront cache behavior** — owner: Clyde; acceptance: distribution behavior and cache metadata by object class, private-prefix deny and signed-link expiry checks, no private object disclosure.
6. **Measure repeated Mobile poster transfer and Mapbox request volume** — owner: Mobile/Web and Mapbox account owner; acceptance: before/after navigation and viewport traces plus usage report evidence.

## Limitations and remaining owners

No access was available to Caddy/CloudFront configuration, AWS transfer/cache metrics, Mapbox reports, representative browser traces, or authorized device telemetry. Clyde owns infrastructure and private-object checks. API/Web/Mobile maintainers own any implementation proposals in their repositories. The owner must approve changes after baseline review. This audit remains `in progress` until candidate questions are either measured and rejected/accepted, or explicitly deferred with owners.
