---
title: Rewards (Tokens, Paws, milestones, challenges and Provider specialties)
status: approved
created: 2026-11-04
created_by: eyyannnn
updated: 2026-12-10
updated_by: [eyyannnn, rmValdez]
---

# Rewards: Tokens, Paws, milestones, challenges and Provider specialties

How citizens earn and spend **Tokens**, how Foxers are judged by **Paws**, how milestones, challenges and badges work, and how Provider specialties are chosen. This is the canonical rewards spec for the API, web app and mobile app.

Rewritten on **2026-11-11** from the approved [rewards revision](rewards-revision-2026-11.md) (now `deprecated`), which came from the team whiteboard session of 2026-11-10. It replaces the XP-based design approved on 2026-11-05. The financial foundation from that design (append-only ledger, fee budget, redemption cap, held one-time rewards) is kept unchanged and is restated here.

- The old XP design is in this file's history before 2026-11-11 (git), with its figures still in `requirements/img/`. The rank badges in `requirements/img/badges/` are no longer used.
- Every amount, target, tier, threshold and cap in this file is a **default set by an admin** in the database. Changing one needs no deploy.

## Decision brief

- **No more XP.** XP, levels, the 9 ranks and rank badges are removed from the product. The stored XP data is kept, hidden.
- **Tokens** (the existing Coins, renamed for people) are the citizen reward. They're earned from achievements, milestones, challenges, referrals and daily login, and spent on discounts and vouchers.
- **Paws** are a Foxer's star rating, drawn as paws. The only leaderboard is the **Foxer leaderboard, ranked by Paws**.
- **Milestones add up.** Each tier pays its own Tokens once and upgrades the badge.
- **Everything is dynamic.** Amounts and limits live in the database and are set by an admin.
- **Providers** must have at least one specialty (sub-category) and may have many; they can only be booked for one thing at a time.

| Decision | Answer |
|---|---|
| Name people see | **Tokens** (data stays `coins`) |
| XP | **Removed**; data kept, hidden |
| Levels and ranks | **Removed** |
| Leaderboard | **Foxers only, by Paws**; the citizen leaderboard is removed |
| Level-locked rewards (`minLevel`) | **Removed.** A reward that has been earned can't be earned again |
| Milestone rewards | **Cumulative**: every tier pays once; badge upgrades |
| Amounts, targets, caps | **Dynamic**, set by admin |
| Big Spender | Starts at **₱20,000**, up to **₱1,000,000** |
| Provider specialties | **Many**, at least one, **one booking at a time** |
| Do Tokens expire? | **No.** The system can only reverse them for a valid reason (section 3.4) |
| Transfer between people, exchange for cash | **Never** |
| Who creates Tokens? | **Only the system**, from the rules. No admin or anyone else can give, add or edit Tokens |
| Can Foxers earn and redeem Tokens? | **Only as citizens.** Foxer actions pay no Tokens |
| Do cancelled or refunded bookings count? | **No**, for any reward (section 3.3) |
| Can new Foxers appear on the leaderboard? | **Yes**, in Rising |

## 1. Definitions

| Term | Meaning |
|---|---|
| **Tokens** | The reward currency: the `coins` ledger and wallet built in phase 1. Earned from verified actions, spent on discounts and vouchers. Never cash. 5 Tokens = ₱1 of discount. |
| **Achievement** | A one-time goal, such as "First booking". Pays Tokens once and may grant a badge. |
| **Milestone** | A counter with tiers, such as "Booked events: 1, 5, 10, 25, 50". Each tier pays Tokens once; the badge upgrades. |
| **Challenge** | A goal with a time window (day, week, month), such as "3 bookings this week". Pays Tokens each window it is met. |
| **Badge** | A collectable on the profile, from achievements and milestones. A milestone shows only its highest tier. Rarity uses the existing `BadgeRarity` enum. |
| **Stamp** | A passport stamp issued when a guest attends an event (existing). Counts toward milestones; pays no XP. |
| **Paws** | A Foxer's verified star rating (1 to 5), drawn as paws, always shown with the review count. |
| **Foxer Score** | An internal 0 to 100 operational score for search ranking and the Foxer's own dashboard (section 7.3). Never shown to citizens. |

## 2. What changed from the XP design

| Part | Before | Now |
|---|---|---|
| Coins ledger, wallet, held one-time rewards, fee budget, vouchers, discounts | Built | **Kept**, shown as Tokens |
| `RewardRule` (amounts in the database) | Built | **Kept**; its `xp` column is no longer used |
| XP, `PassportPath.level` and `totalXP` | Built | **Hidden.** No longer earned or shown; data kept, not deleted |
| 9 ranks, rank badges, rank-up sheet, rank-up Tokens, level curve | Built in part | **Removed** from the product |
| Citizen leaderboard (by XP) | Built | **Removed** |
| Foxer leaderboard | Built; "Top rated" sorts by Foxer Score | **Kept**, ranked by **Paws** |
| Foxer Score | Built | **Kept** internally; its Trust part uses verified identity only |
| Achievements | Hard-coded in `achievement.constants.ts`, tiers 1/10/50, pay XP and Coins | **Moved to the database** as achievements and milestones, tiers 1/5/10/25/50, pay Tokens only, cumulative |
| `CoinReward.minLevel` | Built | **Removed.** Anyone can redeem what they can afford |
| Token expiry | 12 months | **None** |
| Voucher expires unused | Tokens lost | **Tokens come back** to the wallet |
| Foxer Tokens | Paid for Foxer actions | **None**; Foxers earn as citizens only |
| Manual admin adjustments | With reason, audit log and second approver | **None.** No path edits a balance |
| Reviews, stamps, identity verification, double-booking check | Built | **Kept** |

## 3. Earning Tokens (citizens)

All awards happen on the **server**, after the action is verified, through `RewardService.grant`. The app never asks to be paid and never sends amounts. Every award is one ledger row, unique per user, action and reference, so an action can't pay twice.

| Action | Pays | Limit | Counts when |
|---|---|---|---|
| First booking | Tokens + "First Booking" badge | Once | First paid booking, payment confirmed |
| Verify identity | Tokens + "Verified" badge | Once | ID check approved (held until the first attended paid booking, as built) |
| Referral | Tokens to the referrer and to the friend | Per friend; monthly cap by admin | The friend's first paid booking is attended |
| Daily login | 15 Tokens (default) | Once a Manila day; monthly cap by admin | First authenticated app open of the day; verified email **and** phone |
| Leave a review | Tokens | One per attended booking | As built |
| Milestones | Section 4 | Each tier once | |
| Challenges | Section 5 | Each window once | |

**Earned once.** Every achievement, milestone tier and referral pays one time per person. Reaching it again (for example after a refund and a new booking) pays nothing. A refund still reverses the Tokens that booking paid.

**Foxers earn Tokens only as citizens.** Foxer actions (listing approved, booking received, event completed, 5-star review received, mayor approval and the other former Foxer rewards) pay nothing. Their reward is Paws and their place on the leaderboard. The Foxer-only `RewardRule` rows are set inactive, not deleted.

### 3.1 Keeping Tokens affordable

Every Token is a promise of a discount, so it costs the platform. These rules are enforced in code:

| Rule | Default |
|---|---|
| Value | 5 Tokens = ₱1 of discount. One config value (`coinValuePhp = 0.20`) used by earning, redeeming and every screen |
| Booking-linked Tokens | Together worth at most **40% of that booking's platform fee** (section 6.2). A booking with no fee pays no booking-linked Tokens |
| Biggest discount on one booking | **Half of its platform fee** (section 6.2) |
| Daily login (Tokens with no booking behind them) | Monthly cap per person, default 100 Tokens (₱20), and only in a month with an attended paid booking |
| Referral Tokens | **Booking-backed**: paid only when the friend's first paid booking is attended, from that booking's Token budget, so they don't count toward the ₱20 cap. A sign-up alone pays nothing. Monthly referral cap per person, set by admin |
| Expiry | **None** |
| Held Tokens | One-time rewards stay Pending until the first attended paid booking (as built) |
| Attending | Attending an event pays **no Tokens** (api#606, 2026-12-09). Tokens come from challenges, milestones and rewards. The attendance still pays its XP, counts toward milestones and challenges, issues the stamp, and an attended paid booking still frees the held Tokens. Grants paid before this change are kept |
| Cash-out, transfer | Never |
| Voucher expires unused | Its Tokens come back to the wallet (section 3.4) |
| Reversal | A refund, cancellation or chargeback reverses every Token that booking paid, including milestone and challenge Tokens it qualified |

### 3.2 Abuse controls

- Daily login and referrals pay only accounts with a verified email and phone. Referrals don't pay when the two accounts share a phone, payment card or device.
- One account per verified phone number for rewards.
- An admin report lists accounts whose Tokens come mostly from daily login or referrals, and accounts with repeated book-and-cancel. An admin can freeze an account's Pending Tokens while it is reviewed.
- Server time, fixed to Asia/Manila, for every daily, weekly and monthly window, so changing the device time zone resets nothing.

### 3.3 Which booking counts

Every milestone and challenge names its qualifying event, and the definition stores it (`counts`: `paid` or `attended`):

| Booking state | Counts? |
|---|---|
| Payment confirmed | Counts toward "booked" goals, but the Tokens stay **Pending** until that booking is attended |
| Attended (checked in) | Counts; releases the Pending Tokens |
| Cancelled (by anyone) | Never counts; its Pending Tokens are dropped |
| Refunded or charged back | Never counts; any Tokens it released are reversed |

So someone who books three times and cancels gets nothing, and someone who books three times and attends gets the weekly challenge once the third booking is attended.

### 3.4 No expiry, system-only Tokens and refunds

**Tokens don't expire.**

- Every Token earned stays in the account with no time limit and can be redeemed whenever the person is eligible.
- Tokens are only taken back by the system for a valid reason: a refunded, cancelled or charged-back booking, or a booking or referral confirmed as fraud. No expiry doesn't mean no reversal.
- Every change is in the history the person and admins can see: earned, pending, released, redeemed, returned and reversed, each with the action or booking that caused it.
- The existing `EXPIRY` lifecycle type stays unused.
- Trade-off: without expiry, unspent Tokens are a liability that only grows. Finance tracks the total outstanding Tokens (in ₱ at 5 Tokens = ₱1) monthly; the budget rules in section 3.1 stay the control.

**Tokens are system-generated only.**

- Tokens are created only by the server when a rule is met (`RewardService.grant`). There is no endpoint, screen or script that lets an admin or anyone else give, add, move or edit Tokens on an account.
- Admins control the **rules** (amounts, limits, milestones, challenges, redemption and abuse settings), never a person's balance.
- Fraud: an admin can **freeze** an account's Tokens (no earning, no redeeming) while it is reviewed, and can mark a booking or referral as fraudulent. The system then reverses the Tokens that booking or referral paid, through the same reversal as a refund. Unfreezing restores the account as it was.
- Rule changes apply to new earnings only; they never recalculate Tokens already paid.

**Refunds after Tokens were spent:**

| Situation | What happens |
|---|---|
| A booking paid partly with a Tokens voucher is refunded | The cash refund returns only the cash paid. The voucher's discount comes back as **Tokens**, never as a new voucher |
| That booking had earned Tokens | They are reversed (milestone and challenge Tokens it qualified too) |
| The person already spent the Tokens being reversed | The balance stops at 0 and the shortfall is taken from their next earnings. An admin report lists shortfalls above an admin-set amount |
| A voucher bought with Tokens expires unused | The full Token price comes back to the wallet |

**Vouchers bought with Tokens:**

- A voucher is valid for **30 days** after it is issued (as built; admin setting). After that it can't be used.
- If it expires **completely unused**, the system returns the full Token price to the wallet. A voucher used on a booking is never returned, even if part of its value wasn't needed.
- The return is a **new** `RewardLifecycle` row of type `VOUCHER_RETURN`, with reason `VOUCHER_EXPIRED`, linked to the original `REDEMPTION`. The redemption row is never changed or deleted.
- The nightly job that finds expired vouchers writes the return once per voucher (idempotent on the voucher id).

## 4. Milestones

Each milestone has tiers. Reaching a tier pays that tier's Tokens once, and **the rewards add up** (reaching the 10th means the 1st and 5th were paid along the way). The badge upgrades to the tier's level, and the profile shows only the highest.

| Milestone | Counts | Default tiers |
|---|---|---|
| Booked events | Paid bookings, payment confirmed | 1, 5, 10, 25, 50 |
| Attended events | Checked-in bookings | 1, 5, 10, 25, 50 |
| Cities visited | Distinct cities with a stamp | 1, 5, 10, 25, 50 |
| Venues visited | Distinct venues with a stamp | 1, 5, 10, 25, 50 |
| Reviews written | Reviews on attended bookings | 1, 5, 10, 25, 50 |
| **Big Spender** | Money the guest actually paid on attended bookings | ₱20,000, ₱50,000, ₱100,000, ₱250,000, ₱500,000, ₱1,000,000 |

Default Tokens per tier: 10, 25, 50, 100, 200 (Big Spender: a badge plus a per-tier amount set by admin).

**Big Spender counts what the guest actually paid:** the amount charged on attended bookings (after discounts, vouchers and Tokens), minus anything refunded or charged back. A refund lowers the total; a tier already reached keeps its badge, but its Tokens are reversed if the refund drops the total below that tier.

**Dynamic.** Milestones live in tables (`Milestone`: key, name, counter, `counts`, active; `MilestoneTier`: target, tokens, badge). An admin adds, edits or retires them. Changing a target never takes back a tier already reached.

**Existing progress.** When this ships, people who already passed a tier get its badge, with **no back-pay of Tokens**.

## 5. Booking challenges

A challenge counts bookings whose payment was confirmed inside the window, and pays Tokens each window it is met. The Tokens stay Pending until the counted bookings are attended (section 3.3). A cancellation or refund that drops the count below the target removes or reverses that window's Tokens.

| Challenge | Window | Default target |
|---|---|---|
| Book today | Day (Manila) | 1 booking |
| Weekly regular | Week (Monday to Sunday) | 3 bookings |
| Monthly explorer | Calendar month | 5 bookings |
| Monthly champion | Calendar month | 10 bookings |

**Dynamic.** `Challenge` table: key, name, window, target, tokens, active, starts and ends. An admin adds or retires challenges and changes targets and Tokens.

## 6. Spending Tokens

### 6.1 Rewards catalogue

The catalogue is the existing `CoinReward` table, without `minLevel`: anyone can redeem what they can afford. Each reward's minimum booking is computed from the live fee, not typed in: `2 × discount ÷ fee rate`, so it moves if the fee changes. At the **5% default fee** (`PLATFORM_FEE_PERCENT`):

| Reward | Cost | Minimum booking |
|---|---|---|
| ₱20 off a booking | 100 Tokens | ₱800 |
| ₱50 off a booking | 250 Tokens | ₱2,000 |
| ₱100 off a booking | 500 Tokens | ₱4,000 |
| ₱250 off a booking | 1,250 Tokens | ₱10,000 |
| ₱500 off a booking | 2,500 Tokens | ₱20,000 |

The Rewards screen shows the minimum on every voucher, so nobody saves Tokens they can't use. Redeeming checks the balance and rule, appends a `REDEMPTION` lifecycle row and creates a voucher through the existing `Promotion`, `Voucher` and `VoucherRedemption` models, so checkout doesn't change.

**Why no cash-out.** Cash-out is the loophole that makes every other abuse profitable: anyone who can farm Tokens could turn them into money. It may also make Tokens a regulated stored-value product (not verified with legal).

### 6.2 Solvency rules

1. **Tokens are not cash.** Not withdrawable, transferable, giftable or sellable.
2. **Booking Token budget.** Every Token tied to one booking (the guest's review and booking-linked Tokens and the referral Tokens it backs) together can be worth at most **40% of the platform fee collected on that booking**. A booking with no fee pays no booking-linked Tokens. When the budget runs out, the remaining amounts are trimmed.
3. **Redemption cap and fee basis.** A Token voucher can take at most **50% of the platform fee** on the booking it is applied to, at most 30% of the subtotal and ₱500. The nominal platform fee is computed on the gross subtotal before the voucher, and the voucher is deducted from the platform's retained fee without recalculating the fee on the smaller base. `PricingSvc`, checkout and `PayoutSvc` use that same basis, so the platform always keeps at least 50% of the nominal fee.
4. **Marketing pool for Tokens with no booking behind them.** One-time rewards, daily login, and milestone and challenge Tokens draw from a monthly pool of the larger of a fixed floor and **10% of last month's platform fee revenue**, released in four weekly slices. When a slice is used up, those awards pause until the next slice and an alert goes to the team. The ₱20 per-person monthly cap (section 3.1) applies to daily login only.
5. **Append-only ledger.** Initial grants in `RewardEvent` are immutable. Every later change (`RELEASE`, `REDEMPTION`, `VOUCHER_RETURN`, `REVERSAL`) is a separate `RewardLifecycle` row linked to the grant. No row is ever edited in place. The wallet balance is the sum of the ledger, cached in `Passport.coins` and updated in the same transaction.

**Worked example** at the 5% default fee: a ₱1,000 booking has a ₱50 fee and a Token budget of ₱20 (100 Tokens). A ₱100 voucher needs a booking whose fee is at least ₱200, so a ₱4,000 booking.

![How the budget works for a ₱1,000 booking at the 5% default fee, and why a ₱100 voucher needs a ₱4,000 booking (figure from the earlier design; "Coins" there means Tokens).](img/fig-coin-budget.png)

**Wash trading is unprofitable by design.** Booking your own listing, or two friends booking each other, pays the platform fee and returns at most 40% of it in Tokens. Every loop loses at least 60% of the fee.

### 6.3 Redemption rules

| Rule | Detail |
|---|---|
| One Token voucher per booking | It can't be combined with another platform-wide promotion. It can combine with a Foxer's own promotion, but the total discount is at most 50% of the subtotal |
| Owner only | A voucher belongs to the user who redeemed it (`Voucher.ownerUserId`), checked at redemption |
| Validity | 30 days after issue; returned in Tokens if it expires completely unused (section 3.4) |
| Covers | Booking price only. Not taxes, platform fees or tips |
| Atomic spend | The balance check and deduction happen in one statement (`UPDATE … WHERE coins >= cost`) plus an idempotency key, so double taps and parallel requests can't spend the same Tokens twice |
| Step-up check | Redeeming asks for a recent login or a one-time code, so a stolen session can't drain a wallet |
| Frozen account | Can't redeem while frozen (section 3.4) |

### 6.4 Loopholes and controls

| Loophole | Control |
|---|---|
| Earning on the voucher-covered part of a booking | Booking-linked Tokens are worked out on cash paid after vouchers |
| Self-booking, fake guests | The budget rule makes it lose money; no Tokens when guest and Foxer share a payment method or device |
| Fake free events | Free bookings have no budget, so no booking-linked Tokens |
| Refund after earning | Pending until attended, then reversal on refund or dispute |
| Voucher refund loop | Refunds return the cash paid and the discount as Tokens, never a voucher |
| Voucher sharing or selling | Owner-only, non-transferable |
| Many accounts for one-time rewards | Held until verified and an attended paid booking; one account per verified phone; the monthly pool caps the total |
| Referral rings | Paid only on the friend's first attended paid booking, from its budget; monthly cap; shared phone, card or device disqualifies |
| Daily login farming | Verified email and phone, ₱20 monthly cap, only in a month with an attended paid booking |
| Book-and-cancel for challenges | Cancelled bookings never count; Tokens stay Pending until attended |
| Double claim and races | Ledger unique key on user, action and reference; atomic spend |
| Time zone tricks | Server time, Asia/Manila |
| Chargebacks | Treated as a refund; Tokens reversed; balance held at 0 until cleared |
| Insider abuse | No path exists to add or edit a balance; freezes and fraud marks are logged |
| Price games | The Foxer's payout is on the undiscounted price and the voucher can't exceed half the fee |
| Rule changes | Apply to new earnings only; issued vouchers keep their value |

### 6.5 Buying Tokens, and voice messages (team agreed 2026-12-10, not built)

Besides earning them, a citizen can **buy** Tokens with money. This replaces "Tokens are only earned" wherever this file says it.

- Top-ups: ₱50 = 250 Tokens, ₱100 = 500, ₱200 = 1,000 (the same 5 Tokens = ₱1).
- Bought Tokens are kept apart from earned ones. They buy voice message packages only (never discounts or vouchers) and are not refundable, except for a failed or double charge. If their payment is undone anyway (a refund the law requires, an unauthorized payment, a chargeback), the unspent ones are taken back; earned Tokens never are, and FoxPassport bears what was already spent ([D18 and D19](payment-decisions-2026-12.md)).
- Voice message packages, bought with money or Tokens: 25 for ₱50 (250 Tokens), 60 for ₱100 (500), 130 for ₱200 (1,000). Packages start at ₱50.
- The full rule for paid voice messages is in the [paid voice messaging plan](../deliverables/eyyannnn/2026-12-10-paid-voice-messaging/architecture.md).

## 7. Foxers: Paws, the leaderboard and the Foxer Score

### 7.1 Paws

**Paws** are the verified star rating from reviews on attended bookings, drawn as 1 to 5 paws, one decimal, with the review count ("4.8 Paws · 32"). With fewer than 5 reviews the card shows "New".

Paws never appear alone: always with the review count, and on the profile with completed bookings and verification, so 4.9 Paws from 100 reviews reads as stronger than 5.0 from one.

### 7.2 Foxer leaderboard (the only leaderboard)

- **Top rated:** ranked by Paws, using a Bayesian average so one 5-star review can't beat 80 good ones: `(v × R + p × C) / (v + p)`, where R is the Foxer's average, v their review count, C the platform average and p the prior (default 5, set by admin). Ties break on completed bookings. A Foxer needs a minimum of completed bookings to appear (default 3, set by admin).
- **Most booked** (completed bookings this month) and **Rising** (Foxers under 6 months old, no minimum booking count) stay as built, so newer Foxers get seen.
- Filter by role (Venue, Event, Provider), Provider specialty and city. The Foxer's own position is pinned.

**Foxer card and profile:**

| Field | Source |
|---|---|
| Foxer since | Role approval date, falling back to account creation |
| Paws and review count | Section 7.1 |
| Number of bookings | Completed bookings across the Foxer's listings |
| Verified | "Verified" badge when the identity check is approved (`User.identityVerifiedAt`) |
| Specialties (Providers) | Section 8 |

### 7.3 Foxer Score (internal)

A 0 to 100 operational score used for search ranking and shown only on the Foxer's own dashboard. Citizens see Paws, never the Score.

| Part | Weight | How it's calculated |
|---|---|---|
| Rating | 45 | The Bayesian Paws average, scaled from 1 to 5 onto 0 to 45 |
| Volume | 20 | Completed bookings on a log scale, full marks at 100 |
| Responsiveness | 15 | Share of booking requests answered within 24 hours |
| Reliability | 15 | One minus the Foxer's cancellation rate over their last 20 bookings |
| Trust | 5 | Verified identity only (no rank level) |

Recomputed nightly and when a review or cancellation lands. Weights and the prior are config.

### 7.4 Making reviews trustworthy

- **Only attended bookings.** One review per checked-in booking (existing, `bookingId` unique), tagged "Verified booking".
- **Sub-ratings** for Quality, Communication, Value and Punctuality, shown as averages on the profile.
- **Photos** on a review.
- **Helpful votes.** Readers mark reviews helpful; reviews sort by Most helpful, Recent, Highest, Lowest and With photos. Votes pay no XP.
- **Host reply** (existing `ReviewReply`).
- **Report.** Moderation removes fakes and reverses their Tokens.
- **Reminder** one day after the event asks for a review.

## 8. Provider specialties

- **The list** is the `Category` catalog: the sub-categories under the Provider groups (today `ServiceCategory`: photography, videography, DJ, live band, MC, catering, design, service staff, plus the equipment asset types). Admins add sub-categories without a deploy.
- **At least one, no maximum.** Every Provider must have a specialty. It is chosen in the application (`ProviderFoxerApplication.specializations`) and stored per Provider.
- **Checked:** the API accepts only catalog slugs under a Provider group.
- **Changing:** a Provider can add or remove specialties in profile settings. They can't remove one that has upcoming bookings, and they can't remove their last one.
- **One booking at a time.** A Provider with several specialties can still be booked for only one thing at a time. This is already enforced: a booking locks the person, not the listing, so all of their services are blocked for that day, and the day before and after when it's in another city (`availability.service.ts`).
- **Shown** on the card and profile, and **filterable** in search and on the leaderboard. Each specialty is searchable on its own: a Provider with Photography, Videography and Drone photography appears in all three searches, while the booking check still locks them across all of their services.

## 9. Admin settings

| Setting | Where |
|---|---|
| Token amounts per action, daily caps, once-only | `RewardRule` (exists) |
| Redemption rules (Token value, most discount per booking) and abuse controls | Settings |
| Freeze or unfreeze an account's Tokens; mark a booking or referral as fraud | Admin actions, logged (no balance editing) |
| Daily login amount and monthly cap | `RewardRule` plus a monthly cap setting |
| Referral amounts (referrer and friend) and monthly cap | `RewardRule` |
| Milestones and tiers, including Big Spender | `Milestone`, `MilestoneTier` (new) |
| Challenges | `Challenge` (new) |
| Paws prior and leaderboard minimum bookings | Settings |
| Provider specialties | `Category` (exists) |
| Rewards catalogue | `CoinReward` (exists, without `minLevel`) |

Each gets an admin screen in the web app (stage 3). Every change is logged with who made it.

## 10. Implementation

### 10.1 Data (`fox-passport-republic-api`)

| Table | Purpose |
|---|---|
| `RewardRule` | One row per action: `action`, `coins`, `dailyCap`, `onceOnly`, `active`. The `xp` column stays but is unused |
| `RewardEvent` | Immutable ledger of grants: `userId`, `action`, `refType`, `refId`, `coins`, `idempotencyKey` |
| `RewardLifecycle` | Append-only changes: `RELEASE`, `REDEMPTION`, `VOUCHER_RETURN` (new), `REVERSAL`, linked to the grant. `EXPIRY` stays unused |
| `Passport.coins` | Cached spendable balance, updated in the same transaction |
| `Milestone`, `MilestoneTier`, `Challenge` (new) | Sections 4 and 5 |
| `CoinReward` | Catalogue, without `minLevel` |
| `PassportPath` (`totalXP`, `level`) | Kept in the database, hidden; nothing reads or writes it |

### 10.2 Services and endpoints

- **`RewardService.grant`** is the only way Tokens are created. It pays Tokens only and returns `coinsAwarded` and any badge or milestone reached, never XP, level or rank.
- **`RewardService.reverse`** appends a `REVERSAL` row for refunds, cancellations, chargebacks and fraud.
- **`LeaderboardService`** builds the Foxer leaderboard only; the citizen leaderboard endpoint is removed.
- **`FoxerScoreService`** recomputes internal Scores.
- **Token history endpoint** lists earned, pending, released, redeemed, returned and reversed entries, each with its cause.
- No response from any endpoint exposes XP, level or rank.

### 10.3 Web and mobile

Remove XP bars, level chips, rank badges, the rank-up sheet and the citizen leaderboard. Rename Coins to **Tokens** in every string. Add Paws and the Foxer card fields, milestones and challenges, the daily login moment, referrals, and specialties in the apply form, profile and search. The web app also gets the admin settings screens (stage 3).

## 11. Rollout

Referrals, daily login, challenges, Big Spender and Paws don't exist in the API yet; they are new development. The ledger, budget and reversal code stays as the foundation throughout.

| Stage | Scope | Issues (board #29) |
|---|---|---|
| **1. Foundation** | Retire XP, levels, ranks and the citizen leaderboard; Tokens wording; Paws and the Foxer card; Provider specialties | RR-1 api#298, RR-2 api#299, RR-3 api#300, RR-4 app#279, RR-5 mobile#373 |
| **2. Engagement** | Milestones (cumulative, upgrading badges), challenges, Big Spender, First Booking and Verified badges, daily login, referrals, abuse controls | RR-6 api#301, RR-7 api#302 |
| **3. Administration** | Admin endpoints and screens for every setting in section 9, the abuse report, the change audit log | RR-8 api#303 |

Stage 2 settings are stored in the database from the start, so they can be changed by a script or the API before the stage 3 screens exist.

## 12. Still to confirm

- Exact default amounts (all placeholders, adjustable by admin).
- Whether the onboarding rewards from the earlier design (finishing the introduction, completing the profile) and the small social rewards (posts, comments, watches, follows, shared reviews, weekly streak) still pay Tokens. They aren't in section 3's list; until confirmed, their `RewardRule` rows are left as they are.
- Whether the onboarding pieces (citizen tour, Getting started checklist, How it works screen, `UserOnboarding` server flag) keep their current design with the XP wording removed.

## 13. What was checked

Read on API `staging` (2026-11-10): `achievement.constants.ts` (hard-coded tiers 1/10/50), `leaderboard.service.ts` (Top rated by `foxerScore`, at least 3 completed bookings), `reward.service.ts` (rank and level in grant results), `reward.prisma` (`RewardRule`, ledger, `CoinReward.minLevel`), `passport.prisma` (`PassportPath`, `Badge`), `category.prisma`, `catalog.prisma` (`ServiceCategory`), `identity.prisma` (`ProviderFoxerApplication.specializations`), `availability.service.ts` (a booking locks the Provider across all services, with travel days). The fee default is `PLATFORM_FEE_PERCENT` = 5 (`config.ts`). **Not found:** referrals, daily login, challenges, Big Spender, Paws. **Not verified:** every web and mobile screen that shows XP, level or rank; the `PlatformFeeConfig` rows that can override the 5% default; whether `Voucher.ownerUserId` exists on `staging`.
