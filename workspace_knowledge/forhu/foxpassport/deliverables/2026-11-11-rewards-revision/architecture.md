---
title: Rewards Revision Feature Architecture
status: active
updated: 2026-11-11
created_by: rmValdez
updated_by: []
---

# Rewards Revision Feature Architecture

Saved in `workspace_knowledge/forhu/foxpassport/deliverables/2026-11-11-rewards-revision/architecture.md`.
How the rewards revision works and where it touches the existing API, web app and mobile app. The product rules are in the canonical spec [xp-and-coins.md](../../requirements/xp-and-coins.md); this file covers only the technical design. The steps, owners and dates are in [deliverables.md](deliverables.md).

---

## 1. Feature Overview & Objectives

- **Purpose:** replace the XP, levels and ranks design with **Tokens** (the existing `coins` ledger) for citizens and **Paws** (the star rating) for Foxers, plus milestones, challenges and Provider specialties, with every amount set by an admin.
- **Scope:** `fox-passport-republic-api` (rewards, passport, leaderboard, Foxer Score, specialties, admin settings), `fox-passport-republic-app` (wallet, store, passport, leaderboard, Foxer card, admin screens), `fox-passport-republic-mobile` (the same screens).
- **Team:** rmValdez and Ian (eyyannnn) only.

---

## 2. How The New Feature Works

- **Tokens:** created only by `RewardService.grant` when a `RewardRule` (or, from Stage 2, a `Milestone`/`Challenge`) is met. Each grant is an immutable `RewardEvent`; every later change (`RELEASE`, `REDEMPTION`, `VOUCHER_RETURN`, `REVERSAL`) is an append-only `RewardLifecycle` row. The balance is the ledger sum, cached in `Passport.coins`. No expiry; no path edits a balance.
- **Budget rules (unchanged):** booking-linked Tokens at most 40% of the booking's platform fee; a voucher at most 50% of the fee; held one-time rewards until the first attended paid booking.
- **XP:** no longer earned or returned. `PassportPath.totalXP`/`level` and old `RewardEvent.xp` values stay in the database, unread.
- **Paws:** Bayesian average of verified review stars, `(v × R + p × C) / (v + p)`, prior `p` and minimum completed bookings from settings. Ranks "Top rated" on the Foxer leaderboard, the only leaderboard.
- **Specialties:** catalog-checked `Category` slugs under the Provider groups, stored in `FoxerSpecialization` (`userId`, `roleType`, `category`, `source`); at least one per Provider.
- **Milestones and challenges (Stage 2):** `Milestone`/`MilestoneTier`/`Challenge` tables; each tier or window pays once, Pending until the counted bookings are attended.

---

## 3. How It Collides & Integrates With The Project

- **Affected layers (API, on `staging` `9f742f3`):**
  - `reward/` (`reward.service.ts`, `reward.types.ts`): grant and reverse results, wallet, catalog, redeem.
  - `passport/passport.service.ts`: `awardXP` (line 164) also unlocked perks, rank badges, rank-up Coins and the Venue "District Champion"/"Grand Mayor" level badges. All of that stops with XP.
  - 12 direct `awardXP` / `OrganizerXpService` call sites: achievement, admin approvals, asset, service and venue bookings, event completion, check-ins, investment, venue upload.
  - `leaderboard/leaderboard.service.ts`: Top rated sorts by `foxerScore` (lines 143, 154), with the minimum of 3 hard-coded at line 142; rows carry `rankTitle` and `level`; it calls `RewardService.calculateRank`.
  - `foxer-score/`: `calculateTrustScore` and `getTrustFactors` use the highest Foxer level.
  - `identity.prisma`: `ProviderFoxerApplication.specializations String[]` is not checked against any list.
- **Clients:** web `features/gamification/` (`RankBadge.tsx`, `ProgressDashboard.tsx`, passport tabs, `LeaderboardView.tsx`), `shared/api/{leaderboard,citizen,rewards}.ts`; mobile `core/utils/rank_info.dart`, `rank_ladder.dart`, `features/gamification/`, `shared/citizens/citizen_hero.dart`, `features/rewards/`, `l10n/app_en.arb`.
- **Response contract:** the removed fields and endpoints are listed in the [D0 note on api#298](https://github.com/FORHU/fox-passport-republic-api/issues/298#issuecomment-6785869318). Clients stop reading them first, so the API removal can't break a screen.
- **Collisions and mitigations:**
  - `passport.service.ts` is edited by both RR-1 branches: rmValdez owns `awardXP` and its callers, Ian the read methods; rmValdez's PR merges first.
  - `leaderboard.service.ts` is edited by Ian (D7, the citizen route only) and rmValdez (RR-2, the Foxer rows and the sort).
  - `RewardService.calculateRank`, `awardXP` and `organizer-xp.service.ts` stay, uncalled, until nothing references them, so `staging` builds at every merge.
  - Level-based perks stop unlocking. What existing perks mean is an open owner question.
- **Boundary rules:** the API's layer validator (`pnpm validate`: repositories never import services) and capability guards (`pnpm validate:rbac`); Prisma schema changes with reviewed SQL and the three-step `NOT NULL` pattern.

---

## 4. Architectural Data Flow & Topology

### 4.1 Structural Component & Boundary Diagram

```mermaid
flowchart TD
  subgraph UI_Layer["UI & Presentation Layer (web and mobile)"]
    Wallet["Wallet, Rewards store, history
(app: RewardsWalletView, RewardsStoreModal)"]
    Board["Foxer leaderboard & Foxer card
(app: LeaderboardView; mobile: foxers_view)"]
    Passport["Passport: Badges tab, stamps"]
  end

  subgraph Server_Layer["API: routes -> controllers -> services"]
    RewardsRoutes["/rewards/me, /rewards/catalog, /rewards/redeem"]
    BoardRoute["/leaderboard/foxers?tab&role&city&specialty"]
    RewardSvc["RewardService
(grant, reverse, redeem, returnExpiredVouchers)"]
    LeaderboardSvc["LeaderboardService
(pawsRankingScore)"]
    ScoreSvc["FoxerScoreService
(internal score, public reputation)"]
    Actions["Action endpoints
(booking, review, onboarding)"]
    Job["Nightly job
voucher-return.job.ts"]

    Wallet --> RewardsRoutes --> RewardSvc
    Board --> BoardRoute --> LeaderboardSvc --> ScoreSvc
    Actions -->|"grant Tokens"| RewardSvc
    Job --> RewardSvc
  end

  subgraph Data_Layer["Data & Persistence (Prisma / Postgres)"]
    Rules["RewardRule
(admin-set amounts; Foxer-only rules inactive)"]
    Ledger["RewardEvent (immutable grants)
RewardLifecycle (RELEASE, REDEMPTION,
VOUCHER_RETURN, REVERSAL)"]
    Wallets["Passport.coins (cached balance)
CoinRedemption / Voucher"]
    Specs["FoxerSpecialization
(Provider specialties)"]
    Hidden["PassportPath XP and level
(kept, unread)"]

    RewardSvc --> Rules
    RewardSvc --> Ledger
    RewardSvc --> Wallets
    LeaderboardSvc --> Specs
  end

  classDef ui fill:#e0f2fe,stroke:#0284c7,stroke-width:2px;
  classDef server fill:#fef3c7,stroke:#d97706,stroke-width:2px;
  classDef data fill:#f3e8ff,stroke:#7e22ce,stroke-width:2px;
  classDef hidden fill:#f1f5f9,stroke:#94a3b8,stroke-dasharray: 5 5;

  class Wallet,Board,Passport ui;
  class RewardsRoutes,BoardRoute,RewardSvc,LeaderboardSvc,ScoreSvc,Actions,Job server;
  class Rules,Ledger,Wallets,Specs data;
  class Hidden hidden;
```

### 4.2 Runtime Sequence Diagram

```mermaid
sequenceDiagram
  autonumber
  actor User as Citizen
  participant App as Web / Mobile
  participant Action as Action endpoint (booking, review, onboarding)
  participant Reward as RewardService.grant
  participant DB as RewardRule + ledger (RewardEvent, RewardLifecycle)
  participant Job as Nightly voucher-return job

  User->>App: Books, attends, reviews
  App->>Action: Verified action
  Action->>Reward: grant(userId, action, refId, bookingFeeAmount)
  Reward->>DB: Read rule, caps, once-only, 40% fee budget
  Reward->>DB: Append RewardEvent (xp: 0, coins)
  DB-->>Reward: Balance cached in Passport.coins
  Reward-->>Action: { coinsAwarded }
  Action-->>App: Response without XP, level or rank
  Job->>DB: Expired unused voucher -> VOUCHER_RETURN (once per voucher)
```

---

## 5. Data Contracts & Interfaces

```typescript
// API, after RR-1 (reward.types.ts)
export interface GrantRewardResult {
  coinsAwarded: number;
  isIdempotentReplay?: boolean;
}

export interface ReverseRewardResult {
  reversed: boolean;
  coinsReversed: number;
  grantEventId?: string;
}

// After RR-2: Foxer leaderboard row and Foxer profile additions
export interface FoxerReputation {
  paws: number | null; // null shows "New" (fewer than 5 reviews)
  reviewCount: number;
  completedBookings: number;
  foxerSince: string; // role approval date, else account creation
}
```

---

## 6. Security, Permissions & Access Control

- **Role scoping:** citizens earn and redeem; Foxers earn only through citizen actions. Admins change rules (Stage 3, RR-8), never balances.
- **Input sanitization:** specialties accept only catalog slugs under a Provider group; the app never sends amounts.
- **Audit logging:** every admin settings change, freeze and fraud mark is logged with who made it (RR-8). Redemption keeps the atomic balance check, idempotency key and step-up check.
