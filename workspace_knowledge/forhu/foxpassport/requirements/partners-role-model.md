---
title: Partners app role model and module boundaries
status: approved
updated: 2026-11-27
created_by: rmValdez
updated_by: []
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
| Investor | Shown under Provider; keeps its own `investor` role and permissions |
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
