---
title: FoxPassport Architecture & Stack
status: active
updated: 2026-11-25
updated_by: [rmValdez, eyyannnn, Luwijiiiiiiii, As3l]
---

# FoxPassport Architecture & Technical Specifications

Detailed architecture, technology stack, and cross-repository documentation matrix for FoxPassport.

## Technology stack

Implemented technologies are taken from each repository's dependencies.

| Layer | Implemented | Planned or evaluated |
|---|---|---|
| Frontend (web) | Next.js 16, React 19, Tailwind CSS 4, TypeScript; TanStack Query, Zustand; Mapbox and Cesium maps | |
| Frontend (mobile) | Flutter, Riverpod, go_router, fpdart, Dio | |
| Backend | Node.js, Express 4, TypeScript; Socket.io (realtime) | |
| Database | PostgreSQL via Prisma 7 (schema split by domain in `prisma/schema/`) | |
| Cache and queues | Redis; AWS SQS (`src/infrastructure/queue/`) | |
| Storage and mail | AWS S3 presigned uploads, optionally behind CloudFront; Resend and Nodemailer | Static images to S3/CloudFront (open item) |
| Infrastructure | Docker images in Amazon ECR, deployed through AWS SSM to one shared dev EC2 instance (ap-southeast-1), on pushes to `main` (API and web `deploy-dev.yml`). CI on every repository; an API health-check workflow | Production deployment: Pending |
| Authentication | Better Auth (API, web, mobile); the custom JWT system was removed on 21 Oct 2026 | Native Google/Facebook sign-in on a device |
| Payments | Stripe, with Stripe Connect payouts (API, web; `flutter_stripe` on mobile) | |
| AI services | None in use. The API configures the OpenAI SDK (`src/config/openai.config.ts`), but nothing calls it as of 28 Oct 2026 | |

The dead Supabase client helpers and `@supabase/*` dependencies were removed from the web app in [app#319](https://github.com/FORHU/fox-passport-republic-app/pull/319) (see [2026-11-16-remove-dead-supabase](repositories/fox-passport-republic-app/deliverables/rmValdez/2026-11-16-remove-dead-supabase/deliverables.md)).

## Architecture details

- **The API is the only authority.** It owns the data, sign-in sessions, permissions, money (Stripe and Connect payouts), mail, and file uploads, all under `/api/v1` (port 6002). Inside it, requests go routes → controller → service → repository → Prisma, with one folder per domain in `src/modules/` (ADR 0004).
- **Web (port 6001):** Server components call the API directly; the browser calls the web app's own `/api/proxy/*` route, which forwards the Better Auth session cookie to the API, so the browser never talks to the API directly for authenticated work.
- **Mobile:** Calls the API directly (`BASE_URL`, `/api/v1`) with the Better Auth session token as a bearer token; it does not use the web proxy.
- **Realtime:** Socket.io pushes events (one private room per user); clients refetch through their normal API path, so the socket carries no data of its own. Without Redis no socket ticket can be issued and the web app falls back to polling.
- **Background work:** Scheduled jobs (for example the daily 01:00 unattended-event check, ADR 0006) and an SQS queue.

**Outdated sources in code repos:** Web app's `docs/ARCHITECTURE.md` (auth section) and the API's `README.md` (Auth model, `ACCESS_TOKEN_SECRET` / `REFRESH_TOKEN_SECRET`) still describe the JWT cookies (`fox_token`) removed on 21 Oct 2026. The API's `docs/BETTER-AUTH-CONSOLIDATION.md` is current: phases 1, 2, and 4 are done.

## Where the docs live

The team's documentation stays in the code repositories, where every developer maintains it; this library links to it and never copies it. Paths are relative to each repository's root in `active_workspace/`. Each repository's `AGENTS.md` (and `CLAUDE.md`) holds its coding, testing, and branch rules.

| Topic | API (`fox-passport-republic-api`) | Web (`fox-passport-republic-app`) | Mobile (`fox-passport-republic-mobile`) |
|---|---|---|---|
| Open work | `docs/NEXT.md` | `docs/NEXT.md` (the main list: §2 verification, §3 decisions) | |
| Domain language | `CONTEXT.md` (source of truth) | `CONTEXT.md` (copy) | |
| Architecture | `docs/adr/0003`–`0004` (schema and source tree by domain) | `docs/ARCHITECTURE.md`, `docs/app-architecture.md` | `SYSTEM_ARCHITECTURE.md` |
| Decisions (ADRs) | `docs/adr/` (0001–0006; two files are numbered 0003) | `docs/adr/0001-dynamic-events-architecture.md` | |
| Roles and permissions | ADR 0005 (organizer role) | `docs/RBAC.md`, `docs/RBAC-PLAN.md`, `docs/ROLE_FLOWS.md`, `docs/roles-and-spaces.md` | |
| Auth | `docs/BETTER-AUTH-CONSOLIDATION.md`, `docs/IDENTITY-MODULAR-REFACTOR-PLAN.md` | `docs/AUTH_HARDENING.md` | |
| Payments and pricing | `docs/PAYMENTS.md`, `docs/PRICING-ADMINISTRATION-PRODUCT.md`, ADR 0002 (Stripe Connect) | | |
| Dynamic Events | ADR 0001 (markup and event total) | `docs/DYNAMIC-EVENTS-PLAN.md`, `-PRODUCT-MASTER.md`, `-PROJECT-MASTER.md` | |
| Product and strategy | | `PRODUCT.md`, `docs/findings/` (business strategy, feature audit, UX reviews) | `docs/findings/` (some of the same files) |
| Design and UX | | `DESIGN.md`, `docs/responsive-plan.md`, `docs/SPATIAL-PLAN.md` | `docs/mobile-design.md`, `THEMING.md`, `DESIGN_SYSTEM_AND_INTEGRATION.md`, `docs/mockups/` |
| Integration with the API | | `docs/api-audit.md` | `docs/BACKEND_INTEGRATION.md`, `docs/CITIZEN_CORE_PORT_PLAN.md` |
| Setup and verification | `README.md`, `DOCKER_SETUP.md`, `docs/GOTCHAS.md`, `docs/REDIS-PLAN.md` | `README.md`, `docs/VERIFY.md` (browser runbook) | `README.md`, `docs/Framework-Guide/` |

## Deliverables & Feature Architecture

Feature-specific designs and plans live in their own `deliverables/<github-username>/YYYY-MM-DD-<name>/` folder (before 2026-11-12: `deliverables/YYYY-MM-DD-<name>/`), not in this file.

| Deliverable | Date | Developer | Scope | Architecture & Roadmap |
| :--- | :--- | :--- | :--- | :--- |
| Password show/hide on Google account setup (app#419) | 2026-11-25 | As3l | app | [architecture.md](deliverables/As3l/2026-11-25-account-setup-password-toggle/architecture.md), [deliverables.md](deliverables/As3l/2026-11-25-account-setup-password-toggle/deliverables.md), [diagrams.md](deliverables/As3l/2026-11-25-account-setup-password-toggle/diagrams.md) |
| Preview during service creation (app#405) | 2026-11-25 | As3l | app | [architecture.md](deliverables/As3l/2026-11-25-service-create-preview/architecture.md), [deliverables.md](deliverables/As3l/2026-11-25-service-create-preview/deliverables.md), [diagrams.md](deliverables/As3l/2026-11-25-service-create-preview/diagrams.md) |
| Verified tag only for approved IDs (app#382) | 2026-11-25 | As3l | api, app | [architecture.md](deliverables/As3l/2026-11-25-verified-tag-identity-only/architecture.md), [deliverables.md](deliverables/As3l/2026-11-25-verified-tag-identity-only/deliverables.md), [diagrams.md](deliverables/As3l/2026-11-25-verified-tag-identity-only/diagrams.md) |
| Listing Studio scroll lock and small-screen layout (app#406) | 2026-11-25 | As3l | app | [architecture.md](deliverables/As3l/2026-11-25-listing-studio-scroll-responsive/architecture.md), [deliverables.md](deliverables/As3l/2026-11-25-listing-studio-scroll-responsive/deliverables.md), [diagrams.md](deliverables/As3l/2026-11-25-listing-studio-scroll-responsive/diagrams.md) |
| Light/dark theme switch in the landing header (app#380) | 2026-11-25 | As3l | app | [architecture.md](deliverables/As3l/2026-11-25-landing-theme-toggle/architecture.md), [deliverables.md](deliverables/As3l/2026-11-25-landing-theme-toggle/deliverables.md), [diagrams.md](deliverables/As3l/2026-11-25-landing-theme-toggle/diagrams.md) |
| Booked-event decline, conflicts and edits on web, plus API date change (app#318) | 2026-11-25 | As3l | api, app | [architecture.md](deliverables/As3l/2026-11-25-booked-event-edits-web/architecture.md), [deliverables.md](deliverables/As3l/2026-11-25-booked-event-edits-web/deliverables.md), [diagrams.md](deliverables/As3l/2026-11-25-booked-event-edits-web/diagrams.md) |
| Provider application wizard, category tags and reviewed suggestions; same layout for Venue, Event and Event Coordinator (mobile#490, api#446) | 2026-11-23 | eyyannnn | api, mobile | [architecture.md](deliverables/eyyannnn/2026-11-23-provider-application-tags/architecture.md), [deliverables.md](deliverables/eyyannnn/2026-11-23-provider-application-tags/deliverables.md), [diagrams.md](deliverables/eyyannnn/2026-11-23-provider-application-tags/diagrams.md) |
| Roles: Providers subsection, Event Manager & Event Coordinator naming, remove Venue Staffing coordinator (api#429, app#396, app#397) | 2026-11-23 | rmValdez | api, app, mobile | [architecture.md](deliverables/rmValdez/2026-11-23-roles-provider-event-manager-coordinator/architecture.md), [deliverables.md](deliverables/rmValdez/2026-11-23-roles-provider-event-manager-coordinator/deliverables.md), [diagrams.md](deliverables/rmValdez/2026-11-23-roles-provider-event-manager-coordinator/diagrams.md) |
| Remove "Open the full map" from the landing outro card (app#378) | 2026-11-23 | Luwijiiiiiiii | app | [architecture.md](repositories/fox-passport-republic-app/deliverables/Luwijiiiiiiii/2026-11-23-remove-landing-full-map-link/architecture.md), [deliverables.md](repositories/fox-passport-republic-app/deliverables/Luwijiiiiiiii/2026-11-23-remove-landing-full-map-link/deliverables.md), [diagrams.md](repositories/fox-passport-republic-app/deliverables/Luwijiiiiiiii/2026-11-23-remove-landing-full-map-link/diagrams.md) |
| Portfolio uploads take PDF/DOC/DOCX only; portfolio links kept and validated (app#371) | 2026-11-21 | Luwijiiiiiiii | api, app, mobile | [architecture.md](deliverables/Luwijiiiiiiii/2026-11-21-portfolio-document-uploads/architecture.md), [deliverables.md](deliverables/Luwijiiiiiiii/2026-11-21-portfolio-document-uploads/deliverables.md), [diagrams.md](deliverables/Luwijiiiiiiii/2026-11-21-portfolio-document-uploads/diagrams.md) |
| Username and password setup after Google sign-in (api#419) | 2026-11-20 | Luwijiiiiiiii | api, app, mobile | [architecture.md](deliverables/Luwijiiiiiiii/2026-11-20-google-credential-setup/architecture.md), [deliverables.md](deliverables/Luwijiiiiiiii/2026-11-20-google-credential-setup/deliverables.md), [diagrams.md](deliverables/Luwijiiiiiiii/2026-11-20-google-credential-setup/diagrams.md) |
| Return to the app after Stripe payout setup (mobile#476) | 2026-11-20 | Luwijiiiiiiii | api, app, mobile | [architecture.md](deliverables/Luwijiiiiiiii/2026-11-20-stripe-onboarding-app-return/architecture.md), [deliverables.md](deliverables/Luwijiiiiiiii/2026-11-20-stripe-onboarding-app-return/deliverables.md), [diagrams.md](deliverables/Luwijiiiiiiii/2026-11-20-stripe-onboarding-app-return/diagrams.md) |
| Stripe webhook acknowledges Checkout payment intents (api#413) | 2026-11-20 | Luwijiiiiiiii | api | [architecture.md](repositories/fox-passport-republic-api/deliverables/Luwijiiiiiiii/2026-11-20-stripe-webhook-checkout-intent/architecture.md), [deliverables.md](repositories/fox-passport-republic-api/deliverables/Luwijiiiiiiii/2026-11-20-stripe-webhook-checkout-intent/deliverables.md), [diagrams.md](repositories/fox-passport-republic-api/deliverables/Luwijiiiiiiii/2026-11-20-stripe-webhook-checkout-intent/diagrams.md) |
| Venue draft with only a name; full check on publish (api#365) | 2026-11-19 | Luwijiiiiiiii | api | [architecture.md](repositories/fox-passport-republic-api/deliverables/Luwijiiiiiiii/2026-11-19-venue-draft-required-fields/architecture.md), [deliverables.md](repositories/fox-passport-republic-api/deliverables/Luwijiiiiiiii/2026-11-19-venue-draft-required-fields/deliverables.md), [diagrams.md](repositories/fox-passport-republic-api/deliverables/Luwijiiiiiiii/2026-11-19-venue-draft-required-fields/diagrams.md) |
| Role application validation, no raw Prisma errors (api#366) | 2026-11-19 | Luwijiiiiiiii | api | [architecture.md](repositories/fox-passport-republic-api/deliverables/Luwijiiiiiiii/2026-11-19-role-request-apply-validation/architecture.md), [deliverables.md](repositories/fox-passport-republic-api/deliverables/Luwijiiiiiiii/2026-11-19-role-request-apply-validation/deliverables.md), [diagrams.md](repositories/fox-passport-republic-api/deliverables/Luwijiiiiiiii/2026-11-19-role-request-apply-validation/diagrams.md) |
| Stripe payout setup (Connect webhook, settled transfers, payout retries, chargebacks) | 2026-11-16 | Luwijiiiiiiii | api | [architecture.md](repositories/fox-passport-republic-api/deliverables/Luwijiiiiiiii/2026-11-16-stripe-payout-setup/architecture.md), [deliverables.md](repositories/fox-passport-republic-api/deliverables/Luwijiiiiiiii/2026-11-16-stripe-payout-setup/deliverables.md), [diagrams.md](repositories/fox-passport-republic-api/deliverables/Luwijiiiiiiii/2026-11-16-stripe-payout-setup/diagrams.md) |
| Stripe payout follow-ups (₱0 payouts, cancel race, Accounts v2, admin payouts/chargebacks, mobile onboarding) | 2026-11-18 | Luwijiiiiiiii | api, app, mobile | [architecture.md](deliverables/Luwijiiiiiiii/2026-11-18-stripe-payout-followups/architecture.md), [deliverables.md](deliverables/Luwijiiiiiiii/2026-11-18-stripe-payout-followups/deliverables.md), [diagrams.md](deliverables/Luwijiiiiiiii/2026-11-18-stripe-payout-followups/diagrams.md) |
| Republic feed ranking and refresh (For you: fresh + resurfaced mix, New posts pill) (app#308) | 2026-11-18 | Luwijiiiiiiii | api, app, mobile | [architecture.md](deliverables/Luwijiiiiiiii/2026-11-18-republic-feed-ranking/architecture.md), [deliverables.md](deliverables/Luwijiiiiiiii/2026-11-18-republic-feed-ranking/deliverables.md), [diagrams.md](deliverables/Luwijiiiiiiii/2026-11-18-republic-feed-ranking/diagrams.md) |
| Rewards revision (Tokens, Paws, milestones, specialties; no XP) | 2026-11-11 | rmValdez | api, app, mobile | [architecture.md](deliverables/2026-11-11-rewards-revision/architecture.md), [deliverables.md](deliverables/2026-11-11-rewards-revision/deliverables.md), [diagrams.md](deliverables/2026-11-11-rewards-revision/diagrams.md) |
| Share video posts to Facebook Pages | 2026-11-11 | As3l | api, app | [architecture.md](deliverables/2026-11-11-facebook-video-share/architecture.md), [deliverables.md](deliverables/2026-11-11-facebook-video-share/deliverables.md) |
| Rewards revision completion week (finish RR-5 to RR-8, verify on a phone) | 2026-11-12 | eyyannnn | api, mobile | [architecture.md](deliverables/2026-11-12-rewards-revision-completion/architecture.md), [deliverables.md](deliverables/2026-11-12-rewards-revision-completion/deliverables.md), [diagrams.md](deliverables/2026-11-12-rewards-revision-completion/diagrams.md) |
| Token perks (Event Foxer, venue and FoxPassport perks; draft, nothing built) | 2026-11-18 | eyyannnn | api, mobile | [architecture.md](deliverables/eyyannnn/2026-11-18-token-perks/architecture.md), [deliverables.md](deliverables/eyyannnn/2026-11-18-token-perks/deliverables.md), [diagrams.md](deliverables/eyyannnn/2026-11-18-token-perks/diagrams.md) |
| FP-7b Events catalog reads packages (mobile#416) | 2026-11-16 | rmValdez | mobile | [architecture.md](deliverables/rmValdez/2026-11-16-events-catalog-browse/architecture.md), [deliverables.md](deliverables/rmValdez/2026-11-16-events-catalog-browse/deliverables.md), [diagrams.md](deliverables/rmValdez/2026-11-16-events-catalog-browse/diagrams.md) |
| Remove dead Supabase code (app#317) | 2026-11-16 | rmValdez | app | [architecture.md](deliverables/rmValdez/2026-11-16-remove-dead-supabase/architecture.md), [deliverables.md](deliverables/rmValdez/2026-11-16-remove-dead-supabase/deliverables.md), [diagrams.md](deliverables/rmValdez/2026-11-16-remove-dead-supabase/diagrams.md) |
| Next.js 16.4.6 Security Upgrade (app#359) | 2026-11-19 | rmValdez | app | [architecture.md](deliverables/rmValdez/2026-11-19-nextjs-security-upgrade/architecture.md), [deliverables.md](deliverables/rmValdez/2026-11-19-nextjs-security-upgrade/deliverables.md) |
| Foxer search query limit (app#300) | 2026-11-16 | As3l | api, app | [architecture.md](deliverables/As3l/2026-11-16-search-query-limit/architecture.md), [deliverables.md](deliverables/As3l/2026-11-16-search-query-limit/deliverables.md), [diagrams.md](deliverables/As3l/2026-11-16-search-query-limit/diagrams.md) |
| Search Max Price limit (app#286) | 2026-11-17 | As3l | api, app | [architecture.md](deliverables/As3l/2026-11-17-search-max-price-limit/architecture.md), [deliverables.md](deliverables/As3l/2026-11-17-search-max-price-limit/deliverables.md), [diagrams.md](deliverables/As3l/2026-11-17-search-max-price-limit/diagrams.md) |
| Country-aware TIN format (app#299) | 2026-11-17 | As3l | api, app | [architecture.md](deliverables/As3l/2026-11-17-tin-country-format/architecture.md), [deliverables.md](deliverables/As3l/2026-11-17-tin-country-format/deliverables.md), [diagrams.md](deliverables/As3l/2026-11-17-tin-country-format/diagrams.md) |
| Foxer ♥ favourite on /search (app#313) | 2026-11-17 | As3l | api, app | [architecture.md](deliverables/As3l/2026-11-17-foxer-favourite/architecture.md), [deliverables.md](deliverables/As3l/2026-11-17-foxer-favourite/deliverables.md), [diagrams.md](deliverables/As3l/2026-11-17-foxer-favourite/diagrams.md) |
| Date picker static today marker, opaque popover (app#314) | 2026-11-18 | As3l | app | [architecture.md](deliverables/As3l/2026-11-18-date-picker-today-marker/architecture.md), [deliverables.md](deliverables/As3l/2026-11-18-date-picker-today-marker/deliverables.md), [diagrams.md](deliverables/As3l/2026-11-18-date-picker-today-marker/diagrams.md) |
| Checkout Stripe payment form follows the theme (app#316) | 2026-11-18 | As3l | app | [architecture.md](deliverables/As3l/2026-11-18-checkout-stripe-light-theme/architecture.md), [deliverables.md](deliverables/As3l/2026-11-18-checkout-stripe-light-theme/deliverables.md), [diagrams.md](deliverables/As3l/2026-11-18-checkout-stripe-light-theme/diagrams.md) |
| Republic post action counts, view count, single-image fill (app#303) | 2026-11-18 | As3l | api, app | [architecture.md](deliverables/As3l/2026-11-18-post-action-counts-views/architecture.md), [deliverables.md](deliverables/As3l/2026-11-18-post-action-counts-views/deliverables.md), [diagrams.md](deliverables/As3l/2026-11-18-post-action-counts-views/diagrams.md) |
| Gear & Service draft saves with an empty description (app#322) | 2026-11-18 | As3l | api, app | [architecture.md](deliverables/As3l/2026-11-18-draft-empty-description/architecture.md), [deliverables.md](deliverables/As3l/2026-11-18-draft-empty-description/deliverables.md), [diagrams.md](deliverables/As3l/2026-11-18-draft-empty-description/diagrams.md) |
| Studio publish saves a draft without an Initial Status (app#323) | 2026-11-18 | As3l | app | [architecture.md](deliverables/As3l/2026-11-18-studio-initial-status/architecture.md), [deliverables.md](deliverables/As3l/2026-11-18-studio-initial-status/deliverables.md), [diagrams.md](deliverables/As3l/2026-11-18-studio-initial-status/diagrams.md) |
| Years of Experience keeps what was typed (app#327) | 2026-11-19 | As3l | app | [architecture.md](deliverables/As3l/2026-11-19-years-of-experience-decimal/architecture.md), [deliverables.md](deliverables/As3l/2026-11-19-years-of-experience-decimal/deliverables.md), [diagrams.md](deliverables/As3l/2026-11-19-years-of-experience-decimal/diagrams.md) |
| Provider rollout close-out and Outdoor Games plan (trail runs, group runs, Fox Finder) | 2026-11-12 | rmValdez | api, app, mobile | [architecture.md](deliverables/rmValdez/2026-11-12-provider-rollout-and-outdoor-games/architecture.md), [deliverables.md](deliverables/rmValdez/2026-11-12-provider-rollout-and-outdoor-games/deliverables.md), [diagrams.md](deliverables/rmValdez/2026-11-12-provider-rollout-and-outdoor-games/diagrams.md) |
| Google and Facebook Login (Thu 12 to Fri 13), then Stripe webhooks (next week) | 2026-11-12 | Luwijiiiiiiii | api, app, mobile | [architecture.md](deliverables/Luwijiiiiiiii/2026-11-12-google-facebook-login-and-stripe-webhooks/architecture.md), [deliverables.md](deliverables/Luwijiiiiiiii/2026-11-12-google-facebook-login-and-stripe-webhooks/deliverables.md), [diagrams.md](deliverables/Luwijiiiiiiii/2026-11-12-google-facebook-login-and-stripe-webhooks/diagrams.md) |
