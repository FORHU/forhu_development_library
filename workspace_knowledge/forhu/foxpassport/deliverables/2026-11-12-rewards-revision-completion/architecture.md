---
title: Rewards Revision Completion Architecture Delta
status: active
updated: 2026-11-12
created_by: eyyannnn
updated_by: []
---

# Rewards Revision Completion: Architecture Delta

Saved in `workspace_knowledge/forhu/foxpassport/deliverables/2026-11-12-rewards-revision-completion/architecture.md`.
Only what the completion week adds or changes. The base design (Tokens ledger, Paws, specialties, budget rules) stays in [2026-11-11-rewards-revision/architecture.md](../2026-11-11-rewards-revision/architecture.md); do not copy it here. Plan: [deliverables.md](deliverables.md).

## 1. What is added

- **Milestones and challenges (RR-6):** rows in the database with a step list (1, 5, 10, 25, 50), a progress count per citizen and a claim state. Claim is one endpoint that calls `RewardService.grant` inside a transaction and marks the step claimed, so a second claim finds it claimed and pays nothing.
- **Badges and recurring rewards (RR-7):** First Booking and Verified badges, daily login, referrals. Each is a `RewardRule` with a one-time or per-day key so it cannot pay twice.
- **Admin settings (RR-8):** reward amounts, milestone steps, the Paws prior and the minimum completed bookings move from env settings to a settings table, with endpoints and an audit log row per change.
- **Mobile:** Milestones and Challenges screens, badges on the Passport, strings in `app_en.arb`, new data under `lib/features/rewards/` (no feature imports another feature).

## 2. Where it touches the project

| Layer | Touch | Risk |
|---|---|---|
| API rewards | new grant sources go through `RewardService.grant`; no route edits a balance | a shortcut that writes the balance breaks the ledger audit |
| 40% fee budget | booking-linked milestone and badge Tokens still obey it; non-booking ones need their own cap | unbounded Token creation |
| Settings | RR-8 replaces env values from api PR #312 | defaults must equal today's env values so nothing changes on deploy |
| Mobile wallet | claimed Tokens appear in `GET /rewards/me` history | the history mapping must know the new event types |
| Shipped app | old fields (`rankTitle`, `starRating`) stay readable for current clients | removing them early breaks older installs |
| Specialties | the catalog endpoint is api#326 (merged); api#324 was a duplicate and is closed | none left |

## 3. Boundaries

- Tokens are created only by `RewardService.grant`; never by script or by editing a balance.
- XP, level and rank are not shown or granted; old data stays unread in the database.
- Citizen-only rewards (milestones, challenges) never pay Foxer-only rules, and the reverse.
- Admin endpoints need the admin role and are covered by `pnpm validate:rbac`.

## 4. Claim flow

```mermaid
sequenceDiagram
  participant M as Mobile
  participant A as API
  participant R as RewardService
  participant D as Database
  M->>A: POST claim (milestone step)
  A->>D: begin, lock step row
  alt step already claimed
    A-->>M: 409, no Tokens
  else step reached and unclaimed
    A->>R: grant(rule, citizen)
    R->>D: RewardEvent + ledger row
    A->>D: mark step claimed, commit
    A-->>M: 200, new balance
  end
```
