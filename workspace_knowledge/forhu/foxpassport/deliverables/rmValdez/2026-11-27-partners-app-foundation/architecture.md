---
title: Partners app foundation Feature Architecture
status: active      # active | completed | deprecated
updated: 2026-11-27
created_by: rmValdez
updated_by: []
---

# Partners app foundation Feature Architecture

Saved in `workspace_knowledge/forhu/foxpassport/deliverables/rmValdez/2026-11-27-partners-app-foundation/architecture.md`.
How the Investor and Provider workspace (`fox-passport-republic-partners-app`, on
`republicevents.com`) is built from `next-betterAuth-template-v1` and joined to the
FoxPassport API.

---

## 1. Feature Overview & Objectives

- **Purpose:** Investors (Partner Foxers) and Providers get their own site, on its own
  domain, where they apply and then manage their work. Same FoxPassport accounts: someone
  approved there is bookable in FoxPassport straight away.
- **Decisions (rmValdez, 2026-11-27):** full workspace; tracked in the FoxPassport project;
  built from `C:\Users\devrm\Documents\GitHub\template\next-betterAuth-template-v1`
  (`rmValdez/next-betterAuth-template-v1`, `6e02185`); domain `republicevents.com`.
- **Confirmed (2026-11-27):** option A, the FoxPassport API owns every shared record
  (accounts, roles, applications, listings, bookings, investments, payouts); this app owns
  no copy of them.
- **Scope:** `fox-passport-republic-partners-app` (new code); `fox-passport-republic-api`
  (configuration only: trusted origins, OAuth redirect URLs). Web app and mobile unchanged.

---

## 2. How It Works

- **Template as is:** Next.js 15 App Router, React 19, Better Auth client, React Query,
  Zustand, Zod, socket.io-client, Tailwind 3; layers `src/app` → `src/features` →
  `src/shared`, checked by `pnpm validate`; Vitest, Playwright, Storybook, Docker, CI.
- **Changes made to it:**
  1. **Versions:** Next 16 and Tailwind 4, matching `fox-passport-republic-app`
     (Next `^16.4.6`, Tailwind `^4`), so its features move over without restyling.
  2. **Session through the app's own server** (separate domain, so the API's cookie can't
     be shared): a route `src/app/api/proxy/[...path]/route.ts`, modelled on the web
     app's, forwards each call to the FoxPassport API with `Authorization: Bearer <token>`
     taken from an httpOnly cookie on `republicevents.com`. The browser never holds the
     token. The template's `localStorage` token (`src/shared/lib/token.ts`) is removed.
  3. **FoxPassport roles** replace the template's `SUPER_ADMIN / ADMIN / DEVELOPER / USER`:
     `roleType[]` (`investor`, `providerFoxer`, …), `systemRole`
     (`user`, `admin_secretary`, `admin`) and the API's permissions. UI gates only hide
     things; the API decides.
  4. **Navigation guard** (`middleware.ts`, renamed `proxy.ts` in Next 16) checks for the
     session cookie and redirects signed-out visitors; not an authorization boundary.
- **First features:** application (Investor: company, investment range, proof of funds;
  Provider: specialties, portfolio) and its status; then the Provider and Partner Foxer
  workspaces moved from the web app.

---

## 3. How It Collides & Integrates With The Project

- **API configuration:** `CORS_ORIGIN` (comma list, also Better Auth's `trustedOrigins`)
  gains `https://republicevents.com` and its staging address; Google and Facebook gain its
  sign-in return URLs. The Facebook login app is rmValdez's.
- **Sign-in:** a separate sign-in on `republicevents.com` with the same account; no
  single sign-on across the two domains in this deliverable.
- **Applications already exist in the API** (role requests, `InvestorApplication` with
  proof of funds, the admin queue): reused, never duplicated.
- **Investor is hidden** from role selection in the web app and mobile (api#429, app#396).
  It stays hidden there; this app is where people apply for it. Collecting investment money,
  revenue-share limits and legal review are out of scope here (separate decision).
- **Two places for Provider dashboards:** while features move, the web app keeps its own;
  each is removed from the web app only once the partners app's is live.
- **Boundaries:** template layer rules (features never import each other, `app/` uses
  feature hooks, never React Query directly); repository `AGENTS.md` adapted from the
  template's.

---

## 4. Data Flow

```mermaid
sequenceDiagram
  participant B as Browser (republicevents.com)
  participant S as Partners app server (proxy route)
  participant API as FoxPassport API (Better Auth)
  B->>S: sign in (email and password, or Google/Facebook)
  S->>API: /api/auth/sign-in
  API-->>S: session token
  S-->>B: httpOnly cookie on republicevents.com
  B->>S: /api/proxy/v1/role-requests (cookie)
  S->>API: same call + Authorization: Bearer <token>
  API-->>S: data, checked against roles and permissions
  S-->>B: data
```

---

## 5. Risks

| Risk | Mitigation |
|---|---|
| Token readable by page scripts | No browser storage; httpOnly, Secure, SameSite=Lax cookie on the app's domain |
| Origin not trusted by the API | Add it to `CORS_ORIGIN` before the first staging deploy |
| Template drift from the web app | Upgrade once at the start; same layer layout |
| Investor money taken without terms | Out of scope; no payment flow for investments in this deliverable |
