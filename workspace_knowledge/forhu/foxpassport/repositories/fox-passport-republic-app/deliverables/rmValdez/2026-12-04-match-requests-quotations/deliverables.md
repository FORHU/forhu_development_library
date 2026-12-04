---
title: Match Requests with Venue, Place and Quotations on Web Deliverables & Execution Plan
status: active      # active | completed | deprecated
updated: 2026-12-04
created_by: rmValdez
updated_by: []
---

# Match Requests with Venue, Place and Quotations on Web Deliverables & Implementation Plan

Issue [app#445](https://github.com/FORHU/fox-passport-republic-app/issues/445). Branch `feat/match-requests-quotations` from `staging`. Design: [architecture.md](architecture.md).

---

## 1. Deliverables Breakdown

1. API client and types for `/v1/match-requests` and `GET /v1/places/mine`.
2. `MatchConfig` sends a match request with a package, Venue or Place; no payment at submit.
3. Place picker (minimal; Place management stays in app#444).
4. Request page: state, history, quotation, accept/decline, cancel, pay.
5. Foxer and Mayor inbox with accept/decline and the quotation builder.
6. Notification links to the request page.
7. Tests and checks.

## 2. Step-by-Step Implementation Process

### Phase 1: Contracts & decisions
- [ ] Read the API response shapes (`present()`, list and detail) and notification types; write `src/features/match/types/matchRequest.ts`.
- [ ] Settle the three open questions in [architecture.md](architecture.md) section 7 with rmValdez.

### Phase 2: API client
- [ ] `src/features/match/api/matchRequests.ts`: submit, mine, inbox, get, mayorRespond, foxerRespond, cancel, pay, sendQuote, acceptQuote, declineQuote.
- [ ] Places client (`listMyPlaces`) in a place feature folder app#444 can extend.
- [ ] React Query hooks; query keys under `["match-requests", …]`; invalidate on every mutation.

### Phase 3: UI
- [ ] `MatchConfig`: kind from the chosen style; location required; submit to the new API; success goes to the request page.
- [ ] Place picker with empty state and a link to add a Place.
- [ ] `/match-requests/[id]`: state badge, history, quotation card (lines, fees, total, expiry), actions by viewer and state; Pay through the existing Stripe Elements setup; total 0 shown as paid.
- [ ] Inbox: Mayor and Foxer sections; accept/decline with reason; quotation builder from the Foxer's own services and gear.
- [ ] Notification routing to `/match-requests/[id]`.
- [ ] Legacy match lists per the phase 1 decision.

### Phase 4: Verification
- [ ] Hook and component tests: submit body per kind, location required, quotation accept/decline, pay with and without `clientSecret`, actions hidden by state.
- [ ] `pnpm validate`, `pnpm lint`, `pnpm type-check`, `pnpm test`, `pnpm build` (substantial change: all five).

### Phase 5: Staging review & delivery
- [ ] `/code-reviewer`, then PR to `staging` (`Closes #445`), PR mode `auto`.
- [ ] After release (with the shared staging migrations applied): one package, one Venue and one own-idea request through Mayor, quotation and payment on dev.foxpassport.com.

## 3. Acceptance Criteria

- [ ] Match page sends a package id, a Venue or a Place; can't send without a location.
- [ ] Own idea with a Place; quotation view, accept and decline; pay after acceptance.
- [ ] Foxer inbox shows waiting for the Mayor, quotation sent, expired.
- [ ] No new match goes through `POST /v1/matches` from the web.
- [ ] All five checks pass or each failure is reported as it is.
