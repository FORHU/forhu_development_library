---
title: Partners app foundation Deliverables
status: active
updated: 2026-12-10
created_by: rmValdez
updated_by: [rmValdez]
---

# Partners app foundation: step by step

Design: [architecture.md](architecture.md). Plain words: [diagrams.md](diagrams.md).

## Plan as of 2026-12-10

**Building is paused (rmValdez, 2026-12-10): plan first, no more partners-app code yet.**
Where it stands:

- Phase 1 step 1 is done (partners-app#7, merged). Step 2, the Next 16 / Tailwind 4 /
  Storybook 9 upgrade, is in [PR #11](https://github.com/FORHU/fox-passport-republic-partners-app/pull/11)
  (`Closes #8`); its CI passes. It needs the owner's review, and nothing else depends on it yet.
- Hosting and the staging address (#9) are undecided. api#532 needs those addresses, so it
  waits for #9.
- On 2026-12-09 the owner decided that all partner work will most likely move here, and
  FoxPassport web and mobile become Citizen-only. This is the next initiative once the
  current task list is done. Until then, new partner features are built where owners work
  today (web creator dashboard, mobile spaces).

### Phase 0: decide before building (owner's order)

1. [ ] **Purpose and boundaries.** Reconfirm what Republic Events is for: one place for
   every partner (Provider, Event, Venue and Partner Foxer, Investor) to apply, list,
   manage bookings and get paid. FoxPassport stays for Citizens: discover, book, pay,
   passport, Republic feed.
2. [ ] **What lives where.** Draft from the web app's routes on `staging` (2026-12-10), to
   confirm screen by screen:

   | Moves to Republic Events | Stays in FoxPassport | To decide |
   |---|---|---|
   | `creator-dashboard/*` (events, services, assets, venues, performers, calendar, promotions, team, suppliers, check-in, earnings, partnerships, Stripe onboarding) | Browse, search, `venues/[id]`, `foxer/[id]`, maps | `admin/*`: one console for both sides, or split |
   | `foxer/apply`, `foxer/apply-investor`, `venue-foxer/*`, `creator-dashboard/apply`, `earn/[role]` (sign-up pitch) | Booking and checkout (`booking/*`, `checkout/*`) | `match/[foxerId]` and `foxer/marketplace-requests`: the Citizen asks in FoxPassport; does the Foxer answer in Republic Events? |
   | `foxer/create-*` (event, listing, service, investment), `foxer/resubmit/[id]`, `foxer/affiliations` | Passport, stamps, rewards, Republic feed | `republic/investments`: Citizen view or Investor workspace |
   | Mobile: spaces, Foxer and Venue Foxer tools | Mobile: Citizen app | Door team check-in on mobile (staff use a phone at the door) |

3. [ ] **Roles, permissions, flows and the API's part.**
   - Roles: same accounts and roles everywhere (ADR 0013: Investor holds `investor` and
     `providerFoxer`).
   - Bookings: one booking and payment flow in the API. Republic Events only adds the
     partner-facing screens (quote, accept, check-in, payouts).
   - Sign-in: two domains, two sign-ins, same account.
   - Links: what happens to links and notifications that point at moved screens.
4. [ ] **ADR** in the API repo: the split, the screen table, and that the API stays the
   only owner of shared records (option A, confirmed 2026-11-27).
5. [ ] **Issues**: per moved area, in the order of Phases 2–5 below. Each screen leaves
   FoxPassport only once its Republic Events version is live.

### Needs a decision now, before the split

- [x] **Owner consent for revenue shares** (ADR 0014, api#630). Decided 2026-12-10: in
  the web app for now. They already exist there, on `staging` and dev: Creator dashboard →
  Partnerships → "Investments to Review" (Accept, Decline, Withdraw) and "Funding
  Requests". They move with the rest of `creator-dashboard/partnerships`.
- [ ] **Hosting** (#9): Vercel, AWS ECR (template workflow), or next to dev. Then a staging
  address, DNS for `republicevents.com`, and api#532.

## Deliverables

1. `fox-passport-republic-partners-app` running the template, upgraded, with its own `AGENTS.md`.
2. Sign-in on `republicevents.com` with FoxPassport accounts, through the app's server.
3. FoxPassport roles and permissions in the app.
4. Investor and Provider application and status.
5. Provider and Partner Foxer workspaces moved from the web app (later phase).

## Steps

### Phase 1: Foundation (partners-app)
1. [x] Copy the template into the repository on a task branch from `staging`; keep its
   history out (fresh files); `AGENTS.md` adapted (FoxPassport names, `staging` workflow).
   (partners-app#7, merged 2026-11-27)
2. [x] Upgrade to Next 16 and Tailwind 4; all five checks pass (`pnpm validate`, `lint`,
   `type-check`, `test`, `build`). (PR #11, 2026-12-10, in review; Storybook 9.1 with
   `nextjs-vite`; 3 stale template e2e tests to fix with the home page)

### Phase 2: Sign-in through the app's server (partners-app, API configuration)
3. [ ] Proxy route forwarding to the FoxPassport API with the bearer token from an httpOnly
   cookie; remove `localStorage` token storage; navigation guard on the cookie.
4. [ ] API: `republicevents.com` (and its staging address) in `CORS_ORIGIN`; Google and
   Facebook return URLs. Environment change, no code.

### Phase 3: FoxPassport roles (partners-app)
5. [ ] Session user typed with `roleType[]`, `systemRole`, permissions; gates for Investor,
   Provider and admin; template roles removed.

### Phase 4: Applications (partners-app)
6. [ ] Apply as Investor or Provider using the API's existing role requests; upload proof
   of funds or portfolio; see status and reasons.

### Phase 5: Workspaces (partners-app, later)
7. [ ] Move Provider and Partner Foxer dashboards over, one feature at a time.

### Quality gate and delivery
8. [ ] Five checks pass per pull request; Playwright sign-in test against staging.
9. [ ] Pull requests to `staging`; the repository owner merges; deploy target Pending.

## Acceptance criteria

- [ ] A FoxPassport account signs in on `republicevents.com`; the browser holds no token
  readable by scripts.
- [ ] Signed-out visitors are sent to sign-in; the API refuses what a role may not do.
- [ ] An Investor or Provider applies there and the application appears in the existing
  admin queue.
- [ ] No FoxPassport record is copied into a second database.

## Open questions

- Role model: Option B approved 2026-11-27 ([requirements](../../../requirements/partners-role-model.md)); option A confirmed.
- Staging address for the app, and where it is deployed (#9; "decide later", 2026-12-10).
- When investors can put in money: terms, limits, legal review.
- The "To decide" column of Phase 0 step 2 (admin console, match requests, investments,
  door check-in on mobile).
- Owner-consent and funding-request screens: answered 2026-12-10, web Partnerships (already built).
