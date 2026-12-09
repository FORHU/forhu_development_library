---
title: Revenue share withdrawal (api#630) — architecture
status: active
updated: 2026-12-09
created_by: rmValdez
updated_by: []
---

# Revenue share withdrawal — architecture

## Context

ADR 0014 (api#631): the owner of a Venue or Event may withdraw a revenue share they accepted, with 30 days' notice and no cancelling. Payouts already work out the investor's cut when an Event booking reaches `completed` (`PayoutSvc.resolveInvestorSplit`), from the shares accepted at that moment.

## Design

- **Data:** four nullable columns on `partner_investments`: `withdrawnAt`, `withdrawnById`, `shareEndsAt` (withdrawal + 30 days), `shareEndNotifiedAt`. Migration `20261209140000_investment_withdrawal`, no backfill.
- **API:** `PATCH /v1/investments/:id/withdraw`, owner only (same check as accept and decline, allow-listed in `validate-rbac-guards.mjs`). Refuses a pending share (decline instead), a share without a revenue share, and a second withdrawal (409, so it can't be cancelled or restarted). One conditional `updateMany`, so two clicks can't both win.
- **Payouts:** `resolveInvestorSplit` takes the booking's payment time and counts a withdrawn share only when `shareEndsAt > paidAt`. `createPayoutsForEventBooking` reads the paid time from the first paid Central Payment on the booking's lines; with none (older Events, direct venue bookings), it uses the completion time, which is never earlier than the payment, so a share is never paid past its end. Payouts already made are never touched.
- **Notifications:** `investment_share_withdrawn` to the investor at withdrawal (with the end date); `investment_share_ended` once, from an hourly job (`jobs/investment-share-end.job.ts`).
- **Web:** Creator dashboard → Partnerships: a Withdraw button on accepted shares, behind a confirmation; withdrawn shares show their end date. The web only calls the API; every rule is in the API.

## Collision analysis

- `ownerAcceptance` keeps its values (`pending`, `accepted`, `not_needed`), so existing clients don't break; withdrawal shows in the new fields.
- Known approximation: a booking without a Central Payment record counts as paid at completion. For a booking paid during the notice period but completed after the end, the investor gets no share in that case.
- Out of scope: an Investor-side screen with share status (the web has none yet); the Partners app (later separation).
