---
title: Partners app foundation Deliverables
status: active
updated: 2026-11-27
created_by: rmValdez
updated_by: []
---

# Partners app foundation: step by step

Design: [architecture.md](architecture.md). Plain words: [diagrams.md](diagrams.md).

## Deliverables

1. `fox-passport-republic-partners-app` running the template, upgraded, with its own `AGENTS.md`.
2. Sign-in on `republicevents.com` with FoxPassport accounts, through the app's server.
3. FoxPassport roles and permissions in the app.
4. Investor and Provider application and status.
5. Provider and Partner Foxer workspaces moved from the web app (later phase).

## Steps

### Phase 1: Foundation (partners-app)
1. [ ] Copy the template into the repository on a task branch from `staging`; keep its
   history out (fresh files); `AGENTS.md` adapted (FoxPassport names, `staging` workflow).
2. [ ] Upgrade to Next 16 and Tailwind 4; all five checks pass (`pnpm validate`, `lint`,
   `type-check`, `test`, `build`).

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
- Staging address for the app, and where it is deployed.
- When investors can put in money: terms, limits, legal review.
