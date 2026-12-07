---
title: Partners app role model and module boundaries
status: approved
updated: 2026-12-04
created_by: rmValdez
updated_by: [rmValdez]
---

# Partners app role model and module boundaries

Approved by rmValdez on 2026-11-27 (Option B). Recorded in the API's `CONTEXT.md` and
[ADR 0012](https://github.com/FORHU/fox-passport-republic-api/blob/staging/docs/adr/0012-investor-stays-its-own-role.md)
(api#533). Applies to `fox-passport-republic-partners-app` (Republic Events,
`republicevents.com`); plan in
[partners-app-foundation](../deliverables/rmValdez/2026-11-27-partners-app-foundation/architecture.md).

**Principle:** the Partners app introduces a new business-facing experience, never a second
version of FoxPassport's business logic.

## Decisions

| Concept | Decision |
|---|---|
| Citizen | Every user remains a Citizen |
| Provider Foxer | Umbrella business-partner experience |
| Provider specialties | Several per Provider; category tags, no permissions |
| Investor | Inside Provider: holds `investor` **and** `providerFoxer` (ADR 0013, accepted 2026-12-01, api#537; confirmed by rmValdez 2026-12-04). `investor` keeps the Investor-only permissions; a Provider or a specialty never grants them. Can't also be a Venue or Event Foxer |
| Event Coordinator | Provider specialty; only an Appointment grants authority over an event |
| Venue Foxer, Event Foxer | Independent marketplace roles |
| Admin | Separate system-level role (`SystemRole`) |
| Accounts | One account holds any combination of roles and specialties |
| Sign-in, database, backend | One Better Auth, one PostgreSQL database, one FoxPassport API |

**Out of the initial scope:** collecting investment money, limits on revenue shares,
legal agreements for investors.

## Portal structure and what serves it

Every screen uses an existing API endpoint. Gaps are listed, not built in this app.

| Section | Screen | API (verified 2026-11-27) |
|---|---|---|
| Registration | Apply as Provider or Investor; upload documents | `POST /v1/role-requests/apply` (files: ID, NBI, TIN, BIR permit, selfie, portfolio; investor proof of funds as `proofFileId`) |
| | My applications, status, withdraw, resubmit | `GET /v1/role-requests/my`, `PATCH /:id/withdraw`, `PATCH /:id/resubmit-documents` |
| | Admin approval | Unchanged: `GET /list`, `PATCH /review/:id` (`roles:manage`), in the FoxPassport admin |
| Provider workspace | Open packages, apply with a listing | `GET /v1/package-applications/open`, `POST /open/:id/applications` (`venue:manage`, `asset:manage` or `service:manage`) |
| | Listings, invitations, bookings | Existing listing, package-invite and booking endpoints used by the web app (moved in partners-app#6) |
| Investment | Investments: list, create, edit, cancel, archive; map | `/v1/investments` (create checks the `investor` role) |
| | Proposals to a Venue or Event; accept, reject, withdraw | `/v1/partnerships/proposals` (create needs `partnership:propose`) |
| | Revenue share received | Payouts (`investor_revenue_share`); display only |
| Shared account | Profile, notifications, documents | Existing user, notification and file endpoints |

## Module boundaries in the Partners app

- One feature folder per section (`registration`, `provider-workspace`, `investment`,
  `account`); features never import each other (template rule).
- Navigation groups Investor under Provider; showing a section depends on the session's
  `roleType[]` and permissions. The UI hides; the API decides.
- No business rule is re-implemented: prices, fees, availability, approval and payouts are
  computed by the API only.

## Sign-in across the two domains

`republicevents.com` and `foxpassport.com` are different sites, so the API's session cookie
is not shared. Same account, separate sign-in:

1. The Partners app's server signs in at the API's Better Auth (`/api/auth/*`).
2. It keeps the session token in an httpOnly, Secure, SameSite=Lax cookie on
   `republicevents.com`; the browser never holds it.
3. Every call goes through the app's proxy route, which adds `Authorization: Bearer`
   (the API's `bearer` plugin), as the web app's `/api/proxy` does.
4. The API trusts `republicevents.com` (`CORS_ORIGIN`) and Google and Facebook list its
   return URLs (api#532).

Single sign-on across both domains is not in scope.

## Proposed changes under review (2026-11-27)

A team proposal, published as the page
[Partners Role Model](https://claude.ai/artifact/JfMeDWvg7UKQd3Cb2BHYZp#proposed) (copy saved
here as [partners-role-model-proposal-2026-11-27.html](partners-role-model-proposal-2026-11-27.html)), would make
**Provider the parent role**, with Investor and Event Coordinator as its children inheriting
every Provider permission. **Update 2026-12-04:** ADR 0013 (2026-12-01) built change 1 as "Investor holds `investor` + `providerFoxer`" and change 5; rmValdez confirmed keeping ADR 0013 (Investor is not turned into a plain specialty) and retiring `organizer` step by step. Audit: [2026-12-04-provider-role-hierarchy](../deliverables/rmValdez/2026-12-04-provider-role-hierarchy/architecture.md). Earlier text: nothing here was decided or built; Option B above stayed in force
until the team decides. Follow-up: [event-coordinator-provider-specialty](../tasks/rmValdez/event-coordinator-provider-specialty.md).

| # | Change | Status on the page | Effect |
| :--- | :--- | :--- | :--- |
| 1 | Investor becomes a child of Provider, with every Provider permission and every specialty | Team decision | Replaces ADR 0012 (Option B) |
| 2 | Event Coordinator becomes a Provider with the `event_coordinators` specialty; `organizer` retired | Approved 2026-11-26 (Option C), not built | Updates ADR 0005; api#527 |
| 3 | Event Foxers ask Investors for funds or services (`FundingRequest`, answered by a `PartnershipProposal`) | Suggested | New records |
| 4 | Investors back Venue Foxers with land or property; the Mayor or Event Owner accepts before any revenue share | Suggested | Consent step |
| 5 | Venue Foxers and Event Foxers can't also be Investors | Suggested | Check in role-request apply; decide for existing accounts |

**Checked against `staging` (2026-11-27):** Event Coordinator is still its own `organizer`
RoleType; `event_coordinators` is only a `ServiceCategory` value with no permissions.

**Open questions:**

- What an investor application must include, now that it would unlock Provider permissions.
- Whether Investors must declare specialties.
- Whether booking a Coordinator's Service also creates an Appointment, and whether picking
  `event_coordinators` needs a background clearance.
- Whether Coordinators can still help run Venues.
- Whether funding requests go to every Investor or one.
- Whether change 5 also applies the other way round.
- Who owns the API work, and its ticket.

**Problems the page reports in the current API code** (not verified; the page says nothing was
run):

| Severity | Finding |
| :--- | :--- |
| High | An investor can take up to 100% of a Venue's or Event's payouts without the owner's consent. |
| Medium | Accepting an investment proposal creates no revenue share, so the path owners agree to pays nothing. |
| Low | The investor application differs from partners-app ticket #5: one amount instead of a range; proof of funds optional. |
| To confirm | Investment read endpoints are public and return partner IDs and amounts. |
