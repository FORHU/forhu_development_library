---
title: Rewards revision (Tokens, Paws, milestones, Provider specialties, no XP)
status: deprecated
created: 2026-11-10
created_by: rmValdez
updated: 2026-11-11
updated_by: [rmValdez]
---

# Rewards revision: Tokens, Paws, milestones and Provider specialties

> **Deprecated 2026-11-11.** Approved by the product owner and merged into the canonical [rewards spec](xp-and-coins.md). Read that file; this one is kept as the record of the revision.

A full revision of the approved [XP, Coins, ranks, achievements and leaderboards](xp-and-coins.md) spec, from the team whiteboard session on 2026-11-10 and rmValdez's answers the same day. Where the two disagree, this file wins. Once the owner approves it, `xp-and-coins.md` is rewritten to match and this file is marked `deprecated`.

## Decision brief

- **No more XP.** XP, levels, the 9 ranks and rank badges are removed from the product. The stored XP data is kept, hidden.
- **Tokens** (the existing Coins, renamed for people) are the citizen reward. They're earned from achievements, milestones, challenges, referrals and daily login, and spent on discounts and vouchers.
- **Paws** are a Foxer's star rating, drawn as paws. The only leaderboard is the **Foxer leaderboard, ranked by Paws**.
- **Milestones add up.** Each tier pays its own Tokens once and upgrades the badge.
- **Everything is dynamic.** Every amount, target, tier, threshold and cap is set by an admin in the database, with no deploy.
- **Providers** must have at least one specialty (sub-category) and may have many; they can only be booked for one thing at a time.

| Decision | Answer |
|---|---|
| Name people see | **Tokens** (data stays `coins`) |
| XP | **Removed**; data kept, hidden |
| Levels and ranks | **Removed** |
| Leaderboard | **Foxers only, by Paws (ratings)**; the citizen leaderboard is removed |
| Level-locked rewards (`minLevel`) | **Removed.** A reward that has been earned can't be earned again |
| Milestone rewards | **Cumulative**: every tier pays once; badge upgrades |
| Amounts, targets, caps | **Dynamic**, set by admin |
| Big Spender | Starts at **₱20,000**, up to **₱1,000,000** |
| Provider specialties | **Many**, at least one, **one booking at a time** |
| Do Tokens expire? | **No.** Tokens never expire; the system can only reverse them for a valid reason (section 3.3) |
| Transfer between people | **No** |
| Exchange for cash | **No** |
| Who creates Tokens? | **Only the system**, from the rules. No admin or anyone else can give, add or edit Tokens |
| Can Foxers redeem Tokens? | **Yes**, under the citizen rules |
| Do cancelled or refunded bookings count? | **No**, for any reward (section 3.2) |
| Can new Foxers appear on the leaderboard? | **Yes**, in Rising |

## 1. Definitions

| Term | Meaning |
|---|---|
| **Tokens** | The reward currency (the `coins` ledger and wallet built in phase 1). Earned from verified actions, spent on discounts and vouchers. Never cash. |
| **Achievement** | A one-time goal, such as "First booking". Pays Tokens once and may grant a badge. |
| **Milestone** | A counter with tiers, such as "Booked events: 1, 5, 10, 25, 50". Each tier pays Tokens once; the badge upgrades. |
| **Challenge** | A goal with a time window (day, week, month), such as "3 bookings this week". Pays Tokens each window it is met. |
| **Badge** | A collectable on the profile, from achievements and milestones. A milestone shows only its highest tier. |
| **Paws** | A Foxer's verified star rating (1 to 5), drawn as paws. |

## 2. What happens to the current design

| Part | Today | After |
|---|---|---|
| Coins ledger, wallet, held one-time rewards, fee budget, vouchers, discounts | Built | **Kept**, shown as Tokens |
| `RewardRule` (amounts in the database) | Built | **Kept**; its `xp` column is no longer used |
| XP, `PassportPath.level` and `totalXP` | Built | **Hidden.** No longer earned or shown; data kept, not deleted |
| 9 ranks, rank badges, rank-up sheet, rank-up Tokens | Built in part | **Removed** from the product |
| Citizen leaderboard (by XP) | Built | **Removed** |
| Foxer leaderboard | Built; "Top rated" sorts by Foxer Score | **Kept**, ranked by **Paws** |
| Foxer Score (internal) | Built | **Kept** for search ranking and the Foxer's dashboard; its "Trust" part stops using rank level (verified identity only) |
| Achievements | Hard-coded in `achievement.constants.ts`, tiers 1/10/50, pay XP and Coins | **Moved to the database**, tiers 1/5/10/25/50, pay Tokens only, cumulative |
| `CoinReward.minLevel` | Built | **Removed**. Anyone can redeem what they can afford |
| Reviews, stamps, identity verification, double-booking check | Built | **Kept** |

## 3. Earning Tokens (citizens)

All amounts below are **placeholders set by an admin** (`RewardRule`, `Milestone`, `Challenge`). All awards stay on the server and go through the ledger, as in phase 1.

| Action | Pays | Limit | Counts when |
|---|---|---|---|
| First booking | Tokens + "First Booking" badge | Once | First paid booking, payment confirmed |
| Verify identity | Tokens + "Verified" badge | Once | ID check approved (held until the first attended paid booking, as built) |
| Referral | Tokens to the referrer and to the friend | Per friend; monthly cap by admin | The friend's first paid booking is attended |
| Daily login | 15 Tokens (default) | Once a Manila day; monthly cap by admin | First authenticated app open of the day; verified email **and** phone (section 3.1) |
| Leave a review | Tokens | One per attended booking | As built |
| Milestones | See section 4 | Each tier once | |
| Challenges | See section 5 | Each window once | |

**Earned once.** Every achievement, milestone tier and referral pays one time per person. Reaching it again (for example after a refund and a new booking) pays nothing. A refund still reverses the Tokens that booking paid (the existing reversal rules).

### 3.1 Keeping Tokens affordable

Every Token is a promise of a discount, so it is a cost to the platform. These rules from the approved spec stay, and every number is set by an admin:

| Rule | Default | Source |
|---|---|---|
| Value | 5 Tokens = ₱1 of discount | `xp-and-coins.md` 7.3 |
| Booking-linked Tokens | At most 40% of that booking's platform fee | 7.4 (built) |
| Biggest discount on one booking | Half of its platform fee | 7.4, 7.5 |
| Tokens with no booking behind them (daily login) | Monthly cap per person, default 100 Tokens (₱20), and only in a month with an attended paid booking | 3.1 |
| Referral Tokens | **Booking-backed**: paid only when the friend's first paid booking is attended, from that booking's Token budget, so they don't count toward the ₱20 cap. A sign-up alone pays nothing. Monthly referral cap per person, set by admin | 3.1 |
| Expiry | **None.** Tokens never expire (replaces the approved spec's 12 months) | This revision |
| Held Tokens | One-time rewards stay Pending until the first attended paid booking | 3.1 (built) |
| Cash-out, transfer | Never | 1 |
| Voucher expires unused | Its Tokens come back to the wallet | This revision (3.3) |
| Reversal | A refund, cancellation or chargeback reverses every Token that booking paid, including milestone and challenge Tokens it qualified | 3.3 (built) |

**Abuse controls** (on top of the approved spec's section 7.6):

- Daily login and referrals pay only accounts with a verified email and phone. Referrals don't pay when the two accounts share a phone, payment card or device.
- One account per verified phone number for rewards.
- An admin report lists accounts whose Tokens come mostly from daily login or referrals, and accounts with repeated book-and-cancel. An admin can freeze an account's Pending Tokens while it is reviewed.

### 3.2 Which booking counts

Every milestone and challenge names its qualifying event, and the definition stores it (`counts`: `paid` or `attended`):

| Booking state | Counts? |
|---|---|
| Payment confirmed | Counts toward "booked" goals, but the Tokens stay **Pending** until that booking is attended |
| Attended (checked in) | Counts; releases the Pending Tokens |
| Cancelled (by anyone) | Never counts; its Pending Tokens are dropped |
| Refunded or charged back | Never counts; any Tokens it released are reversed |

So someone who books three times and cancels gets nothing, and someone who books three times and attends gets the weekly challenge once the third booking is attended.

### 3.3 No expiry, refunds and Big Spender

**Tokens don't expire.**

- Every Token earned stays in the account with no time limit, and can be redeemed whenever the person is eligible.
- Tokens stay non-transferable and can't be turned into cash.
- Tokens are only taken back by the system, for a valid reason: a refunded, cancelled or charged-back booking, or a booking or referral confirmed as fraud. No expiry doesn't mean no reversal.
- Every change is in the history the person and admins can see: earned, pending, released, redeemed and reversed, each with the action or booking that caused it.

**Tokens are system-generated only.**

- Tokens are created only by the server when a rule is met (`RewardService.grant`). There is no endpoint, screen or script that lets an admin or anyone else give, add, move or edit Tokens on an account.
- Admins control the **rules** (amounts, limits, milestones, challenges, redemption and abuse settings), never a person's balance.
- Fraud: an admin can **freeze** an account's Tokens (no earning, no redeeming) while it is reviewed, and can mark a booking or referral as fraudulent. The system then reverses the Tokens that booking or referral paid, through the same reversal as a refund. Unfreezing restores the account as it was.
- Rule changes apply to new earnings only; they never recalculate Tokens already paid.
- The existing `EXPIRY` lifecycle type stays unused.
- Trade-off: without expiry, unspent Tokens are a liability that only grows. Finance tracks the total outstanding Tokens (in ₱ at 5 Tokens = ₱1) monthly; the budget rules in section 3.1 stay the control.

**Refunds after Tokens were spent** (keeps `xp-and-coins.md` 3.3 and 7.5):

| Situation | What happens |
|---|---|
| A booking paid partly with a Tokens voucher is refunded | Cash refund returns only the cash paid. The voucher's discount comes back as **Tokens**, never as a new voucher. |
| That booking had earned Tokens | They are reversed (milestone and challenge Tokens it qualified too) |
| The person already spent the Tokens being reversed | The balance stops at 0 and the shortfall is taken from their next earnings. An admin report lists shortfalls above an admin-set amount. |
| A voucher bought with Tokens expires unused | The full Token price comes back to the wallet (see Vouchers below) |

**Vouchers bought with Tokens:**

- A voucher is valid for **30 days** after it is issued (as built; admin setting). After that it can't be used.
- If it expires **completely unused**, the system returns the full Token price to the wallet. A voucher used on a booking is never returned, even if part of its value wasn't needed.
- The return is a **new** `RewardLifecycle` row of a new type `VOUCHER_RETURN`, with reason `VOUCHER_EXPIRED`, linked to the original `REDEMPTION`. The redemption row is never changed or deleted.
- Returned Tokens never expire, like any other Tokens. The history shows the return with its reason.
- The nightly job that finds expired vouchers writes the return once per voucher (idempotent on the voucher id).

**Big Spender counts what the guest actually paid:** the amount charged on attended bookings (after discounts, vouchers and Tokens), minus anything refunded or charged back. A refund lowers the total; a tier already reached keeps its badge, but its Tokens are reversed if the total drops below that tier because of the refund.

## 4. Milestones

Each milestone has tiers. Reaching a tier pays that tier's Tokens once, and **the rewards add up** (reaching the 10th means the 1st and 5th were paid along the way). The badge upgrades to the tier's level, and the profile shows only the highest.

| Milestone | Counts | Default tiers |
|---|---|---|
| Booked events | Paid bookings, payment confirmed | 1, 5, 10, 25, 50 |
| Attended events | Checked-in bookings | 1, 5, 10, 25, 50 |
| Cities visited | Distinct cities with a stamp | 1, 5, 10, 25, 50 |
| Venues visited | Distinct venues with a stamp | 1, 5, 10, 25, 50 |
| Reviews written | Reviews on attended bookings | 1, 5, 10, 25, 50 |
| **Big Spender** | Money the guest actually paid on attended bookings (section 3.3) | ₱20,000, ₱50,000, ₱100,000, ₱250,000, ₱500,000, ₱1,000,000 |

Placeholder Tokens per tier: 10, 25, 50, 100, 200 (Big Spender: badge plus a per-tier amount set by admin).

**Dynamic.** Milestones live in tables (`Milestone`: key, name, counter, active; `MilestoneTier`: target, tokens, badge). An admin adds, edits or retires them. Changing a target never takes back a tier already reached.

**Existing progress.** When this ships, people who already passed a tier get its badge, with **no back-pay of Tokens**.

## 5. Booking challenges

A challenge counts bookings whose payment was confirmed inside the window, and pays Tokens each window it is met. The Tokens stay Pending until the counted bookings are attended (section 3.2). A cancellation or refund that drops the count below the target removes or reverses that window's Tokens.

| Challenge | Window | Default target |
|---|---|---|
| Book today | Day (Manila) | 1 booking |
| Weekly regular | Week (Monday to Sunday) | 3 bookings |
| Monthly explorer | Calendar month | 5 bookings |
| Monthly champion | Calendar month | 10 bookings |

**Dynamic.** `Challenge` table: key, name, window, target, tokens, active, starts and ends. An admin adds or retires challenges and changes targets and Tokens.

## 6. Foxers: Paws and the leaderboard

**Paws** are the verified star rating from reviews on attended bookings, drawn as 1 to 5 paws, one decimal, with the review count ("4.8 Paws · 32"). With fewer than 5 reviews the card shows "New".

**Foxer leaderboard** (the only leaderboard):

- **Top rated:** ranked by Paws, using a Bayesian average so one 5-star review can't beat 80 good ones: `(v × R + p × C) / (v + p)`, where R is the Foxer's average, v their review count, C the platform average and p the prior (default 5, set by admin). Ties break on completed bookings. A minimum of completed bookings to appear (default 3, set by admin).
- Filter by role (Venue, Event, Provider), Provider specialty, and city.
- **Most booked** and **Rising** stay as built, so newer Foxers get seen. Rising is for Foxers under 6 months old and has no minimum booking count.

**Foxer card and profile** (the whiteboard's "trustable"):

| Field | Source |
|---|---|
| Foxer since | Role approval date, falling back to account creation |
| Paws and review count | As above |
| Number of bookings | Completed bookings across the Foxer's listings |
| Verified | "Verified" badge when the identity check is approved (`User.identityVerifiedAt`) |
| Specialties (Providers) | Section 7 |

Paws never appear alone: always with the review count, and on the profile with completed bookings and verification, so 4.9 Paws from 100 reviews reads as stronger than 5.0 from one.

**Foxers earn Tokens only as citizens.** Foxer actions (listing approved, booking received, event completed, 5-star review received, mayor approval and the rest of the old section 3.2) pay nothing; their reward is Paws and their place on the leaderboard. The Foxer `RewardRule` rows are set inactive, not deleted.

## 7. Provider specialties

- **The list** is the `Category` catalog: the sub-categories under the Provider groups (today `ServiceCategory`: photography, videography, DJ, live band, MC, catering, design, service staff, plus the equipment asset types). Admins add sub-categories without a deploy.
- **At least one, no maximum.** Every Provider must have a specialty; it is chosen in the application (`ProviderFoxerApplication.specializations`, today not checked against any list) and stored per Provider.
- **Changing:** a Provider can add or remove specialties in profile settings. They can't remove one that has upcoming bookings, and they can't remove their last one.
- **One booking at a time.** A Provider with several specialties can still be booked for only one thing at a time. This is already enforced: a booking locks the person, not the listing, so all of their services are blocked for that day, and the day before and after when it's in another city ("This Foxer is already booked on one of those days", `availability.service.ts`).
- **Checked:** the API accepts only catalog slugs under a Provider group.
- **Shown** on the card and profile; **filterable** in search and on the leaderboard. Each specialty is searchable on its own: a Provider with Photography, Videography and Drone photography appears in all three searches, while the booking check still locks them across all of their services.

## 8. Admin settings (everything dynamic)

| Setting | Where |
|---|---|
| Token amounts per action, daily caps, once-only | `RewardRule` (exists) |
| Redemption rules (Token value, most discount per booking) and abuse controls | Settings |
| Freeze or unfreeze an account's Tokens; mark a booking or referral as fraud | Admin actions, logged (no balance editing) |
| Daily login amount and monthly cap for no-booking Tokens | `RewardRule` plus a monthly cap setting |
| Referral amounts (referrer and friend) and monthly cap | `RewardRule` |
| Milestones and tiers, including Big Spender | `Milestone`, `MilestoneTier` (new) |
| Challenges | `Challenge` (new) |
| Paws prior and leaderboard minimum bookings | Settings |
| Provider specialties | `Category` (exists) |
| Rewards catalogue (discounts, vouchers) | `CoinReward` (exists, without `minLevel`) |

Each needs an admin screen in the web app (stage 3, section 9). Every change is logged with who made it.

## 9. Rollout stages

Referrals, daily login, challenges, Big Spender and Paws do not exist in the API today; they are new development. The Coins ledger, budget and reversal code stays as the foundation throughout.

| Stage | Scope | Issues (section 10) |
|---|---|---|
| **1. Foundation** | Retire XP, levels, ranks and the citizen leaderboard; Tokens wording; Paws and the Foxer card; Provider specialties | 1, 4, 5, and the matching parts of 7 and 8 |
| **2. Engagement** | Milestones (cumulative, upgrading badges), challenges, First Booking and Verified badges, daily login, referrals, Big Spender, abuse controls | 2, 3, and the matching parts of 7 and 8 |
| **3. Administration** | Admin screens for every setting in section 8, the abuse report, the change audit log | 6, and the admin part of 7 |

The stage 2 settings are stored in the database from the start, so they can be changed by a script or the API before the stage 3 screens exist.

## 10. Work by repository (draft issues)

| # | Repository | Work |
|---|---|---|
| 1 | api | Retire XP: stop granting XP, remove level and rank from responses, drop the citizen leaderboard, drop `minLevel`, Foxer Score Trust without rank, set Foxer-only reward rules inactive. Data kept. Full Token history endpoint; no manual grant path; freeze and fraud-reversal; `VOUCHER_RETURN` lifecycle type and the nightly return of Tokens for vouchers that expire unused (section 3.3) |
| 2 | api | Milestones and challenges in the database (`Milestone`, `MilestoneTier`, `Challenge`), cumulative once-only Tokens, badge upgrade, migration of existing progress without back-pay; Big Spender |
| 3 | api | First Booking and Verified badges; daily login with monthly cap; referrals (codes, attribution, reward on the friend's first attended paid booking) |
| 4 | api | Paws: Top rated by Bayesian rating; `paws`, `reviewCount`, `completedBookings`, `foxerSince` on leaderboard and Foxer responses; specialty filter |
| 5 | api | Provider specialties: catalog-checked, at least one, edit rules, search filter |
| 6 | api | Admin endpoints for every setting in section 8, with an audit log |
| 7 | web | Remove XP, levels and ranks; Tokens wording; Paws; Foxer card; milestones, challenges and referrals pages; specialties in apply form, profile and search; admin settings screens |
| 8 | mobile | Remove XP, levels and ranks; Tokens wording; Paws; Foxer card; milestones and challenges; daily login moment; referrals; specialties |

## 11. Still to confirm

- Exact default amounts (all placeholders, adjustable later).
- Decided: Tokens never expire (replaces `xp-and-coins.md` decision 11).
- Decided: a voucher bought with Tokens stays valid 30 days; if it expires unused, its Tokens come back.
- Decided: Foxers earn Tokens only as citizens (section 6).

## 12. What was checked

Read on API `staging` (2026-11-10): `achievement.constants.ts` (hard-coded tiers 1/10/50), `leaderboard.service.ts` (Top rated by `foxerScore`, at least 3 completed bookings), `reward.service.ts` (rank and level in grant results), `reward.prisma` (`RewardRule`, ledger, `CoinReward.minLevel`), `passport.prisma` (`PassportPath`, `Badge`), `category.prisma`, `catalog.prisma` (`ServiceCategory`), `identity.prisma` (`ProviderFoxerApplication.specializations`), `availability.service.ts` (a booking locks the Provider across all services, with travel days). **Not found:** referrals, daily login, challenges, Big Spender, Paws. **Not verified:** every web and mobile screen that shows XP, level or rank.
