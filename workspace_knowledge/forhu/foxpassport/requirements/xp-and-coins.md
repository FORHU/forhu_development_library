---
title: XP, Coins, ranks, achievements and leaderboards
status: approved
created: 2026-11-04
created_by: eyyannnn
updated: 2026-11-05
updated_by: [eyyannnn, rmValdez]
---

# XP, Coins, ranks, achievements and leaderboards

How citizens and Foxers earn **XP** and **Coins**, what each is for, how ranks, badges, achievements and leaderboards work, and how to build it across the API, web app and mobile app.

Updated on **2026-11-05** following formal product and technical evaluation. Incorporates strict append-only financial ledger architecture, `providerFoxer` supply role consolidation, fee-basis margin safeguards, reward deduplication, and a phased rollout plan.

- Design canvas with all 17 screens and the implementation map: https://claude.ai/artifact/UHiwWp3KwZnHekBaWCaRc3. The screens, badges and charts in this document come from it. Names and numbers shown on the screens are placeholders, not real data.
- Figures are saved in `requirements/img/`. The nine rank badges are also saved as separate SVG files in `requirements/img/badges/`.

## Decision brief

**What this is.** A design for XP and Coins in FoxPassport, for citizens and Foxers: how each is earned, what each is for, how ranks, achievements and leaderboards work, and how to build it across the API, web app and mobile app.

**The idea in five lines**

- **XP is status.** It only goes up and drives level, rank, badges and leaderboards. XP is organized into three tiers: Community participation (supporting), Marketplace participation (high), and Real-world attendance (highest).
- **Coins are an immutable wallet.** They are earned from verified bookings and events and spent on booking discounts, at 5 Coins = ₱1. Never cash, never transferable, never withdrawable.
- **The fee strictly limits the cost.** Coins from a booking are capped at 40% of that booking's platform fee, and a voucher can take at most half the fee. The fee calculation basis across `PricingSvc`, checkout, and payouts ensures the platform retains at least 50% of the nominal fee.
- **Nine ranks,** from Newcomer to Legend, each with a badge drawn from the fox logo. Adventurer is level 20.
- **Supply roles consolidated.** Providers (`providerFoxer`) hold a unified supply identity with dual-space access (equipment and services), distinct from Venue Foxers and Event Foxers.

| Numbers at a glance | |
|---|---|
| Coin value | 5 Coins = ₱1 of discount |
| Most Coins from one booking | 2% of its price (40% of the 5% fee) |
| Biggest voucher saving | 2.5% of a booking (half the fee) |
| Smallest voucher | ₱20 off for 100 Coins, on a ₱800 booking |
| Coins from social actions | At most 100 Coins (₱20) a month, and only in a month with a paid booking |
| Ranks | 9, with Legend at level 50 |

**Decisions needed from you**

1. **Level curve.** Keep the existing one (Adventurer needs 88,211 XP) or switch to the flatter one (15,860 XP)? The existing curve makes ranks past level 10 unreachable.
2. **Margin.** Are you willing to spend 40% of the fee on earned Coins and let vouchers take up to half of it?
3. **Legal.** Is expiry after 12 months, and no cash-out, acceptable?
4. **Scope.** Build the recommended first release (section 12) before ranks, achievements and leaderboards?
5. **Foxers.** Do Foxers get their own spend catalogue (listing boosts, fee discounts)?

**Not yet verified.** The real fee overrides in `PlatformFeeConfig`, how `PayoutSvc` and `PricingSvc` apply a platform voucher, whether the mobile app can render SVG, and which videos exist to watch. The badges and screens are drafts for design review, and every number on them is a placeholder.

## 1. Definitions

| Term | Meaning |
|---|---|
| **XP** | Experience. Measures how much you have done. Only goes up (a refund can reverse the XP it paid). Never spent. Drives level, rank, badges and leaderboards. |
| **Coins** | Currency. Earned from verified actions, spent on rewards. Goes up and down. One wallet per person, not per role. Never convertible to cash: spent only on discounts and perks at a fixed rate of 5 Coins = ₱1. |
| **Level** | A number from XP. Level 1 at 0 XP. Computed by the server, never by the app. |
| **Rank** | A named tier covering several levels, such as "Adventurer" at level 20. Each rank has its own badge. |
| **Rank badge** | The emblem for your rank, based on the FoxPassport fox logo. Changes at every rank. |
| **Achievement** | A goal with a counter and tiers (I, II, III), such as "Attend 5 / 25 / 100 events". Finishing a tier pays XP and Coins; tier III also grants a badge. |
| **Badge** | A collectable shown on the profile. Earned from ranks and achievements. Has a rarity: Common, Uncommon, Rare, Epic, Legendary (**Existing** enum `BadgeRarity`). |
| **Stamp** | A passport stamp issued when you attend an event (**Existing**). Awards XP. |
| **Season** | One calendar month. The monthly leaderboard counts XP gained in the season and resets on the 1st. Ranks never reset. |
| **Foxer Score** | A 0 to 100 reputation score for a Foxer, used for leaderboards and to help citizens choose. See [section 9](#9-foxer-reviews-and-the-foxer-score). |

**Where each is stored today.** XP and level live per path in `PassportPath` (`totalXP`, `level`). Badges live in `Badge` and `UserBadge`. Perks are keys on `Passport.perks`, unlocked at set levels. There is no Coins balance, no ledger of XP events and no achievement counters.

![XP and Coins at a glance: what each one is for, and how one verified action pays both.](img/fig-xp-vs-coins.png)

## 2. Citizens and Foxers

| | Citizen | Foxer |
|---|---|---|
| Who | Anyone who books and attends | Anyone holding an active Foxer role: Provider (`providerFoxer`, encompassing equipment, services, and entertainment), Venue (`venueFoxer`), or Event (`eventFoxer`). Organizers and investors follow Foxer progression rules. Legacy supply roles (`gearFoxer`, `serviceFoxer`, `performerFoxer`) remain backward-compatible and map to the Provider progression path. |
| XP goes to | Path `user` | The Foxer's role path (`providerFoxer`, `eventFoxer`, `venueFoxer`, `organizer`, `investor`) |
| Rank shown | Level of path `user`, citizen rank names | Highest Foxer-path level, Foxer rank names |
| Coins | One wallet, shared with the person's citizen activity | Same wallet |
| Spends Coins on | Booking vouchers and cosmetic rewards | Listing boosts and platform-fee discounts, plus the citizen rewards |

A person who is both keeps both XP tracks, shows the Foxer rank on their Foxer listings and the citizen rank on their citizen profile, and has one Coins wallet. Distinct roles maintain independent progression tracks (e.g. high-level Venue Foxer status does not transfer to an unrelated Provider listing).

## 3. Earning XP and Coins

All awards happen on the **server**, after the action is verified. The app never asks to be paid. Every award is one row in a ledger (section 11), unique per user, action and reference, so an action cannot pay twice. XP is credited at once. Coins start as **Pending** and become spendable only on the safe date in [section 7.4](#74-solvency-rules), and every Coin is limited by the budget rules there.

![From a verified action to what the user sees: one server entry point grants everything and the response carries the result.](img/fig-flow.png)

### 3.1 Citizens

| Action | XP | Coins | Limit | Counts when | Source |
|---|---|---|---|---|---|
| Finish the introduction (welcome reel and first-run tour) | 50 | 20 | Once | Server stores the completion (section 3.4) | Proposal |
| Complete profile (photo, username, bio, city) | 30 | 10 | Once | All four fields filled | Proposal |
| Verify identity | 100 | 40 | Once | ID check approved | Proposal |
| Book an event | 50 | Up to 1.5% back (see [section 7](#7-spending-coins)) | Per booking | Payment confirmed | XP **Existing** (`bookEvent`), Coins Proposal |
| Attend an event | 100 | 40 | Per booking | Foxer checks the guest in; stamp issued | XP **Existing** (`attendEvent`), Coins Proposal |
| Leave a review | 25 | 15 | One per booking | Review is linked to an attended booking | XP **Existing** (`leaveReview`), Coins Proposal |
| Share a review as a post | 20 | 5 | One per review | Post created | XP **Existing** (`shareReviewPost`), Coins Proposal |
| Post in Republic | 15 | 3 | 1 rewarded post a day | Post created | XP and cap **Existing**, Coins Proposal |
| Comment | 3 | 1 | 5 rewarded a day; one per post; not on your own post | At least 20 characters | Proposal |
| Like | 1 | 0 | 10 rewarded a day; not your own post | First like on that post | Proposal |
| Watch | 2 | 1 | 3 rewarded a day; each video once | 90% watched, checked by the server | Proposal |
| Follow a Foxer | 2 | 0 | 5 rewarded a day | New follow, not unfollowed within 24 hours | Proposal |
| Refer a friend, sign-up | 25 | 0 | 10 a month | Friend verifies their email and phone | Proposal |
| Refer a friend, first booking | 100 | 100 (and 50 to the friend) | Per friend | Friend's first paid booking of at least ₱2,500 is attended. Paid from that booking's Coin budget, so it can never exceed the fee. | Proposal |
| Weekly streak | 20 | 20 | One a week | Book or attend at least once in the week; consecutive weeks add 10% up to 30% to that week's Coins | Proposal |
| Finish an achievement tier | see [section 6](#6-achievements) | | | | Proposal |
| Reach a new rank | none | 50 to 2,000 (see [section 4](#4-levels-and-ranks)) | Per rank | Level crosses a rank threshold | Proposal |

Likes pay XP only. A like is a tap, so paying Coins for it invites farming for very little gain. Change this if you want likes to pay Coins.

**Engagement cap.** Posts, comments, likes, watches and follows together pay at most **25 XP and 3 Coins a day**. Booking, attending, reviewing, referring and the one-time actions are not capped by it.

**Social Coins need a recent paid booking.** The Coins from posts, comments, watches and shares (and from streaks and achievements) are paid only in a month where the user has an attended paid booking. The XP is always paid. Someone who never spends can climb levels, but cannot farm Coins. In total these sources pay at most **100 Coins (₱20) a month** per person.

**One-time Coins are held.** The introduction, profile and ID Coins (70 in total, ₱14) stay Pending until the account's first attended paid booking.

**Booking Coins are trimmed to the budget.** Every Coin tied to a booking comes out of that booking's Coin budget (section 7.4). On a small booking the budget runs out, so some amounts are paid in part or not at all. For example, a ₱500 booking has a fee of ₱25 and a budget of 50 Coins: the guest's attend Coins (40) are paid in full, the Foxer's booked Coins (20) are cut to 10, and the review Coins and cashback are 0. XP is never trimmed.

**Pending.** Introduction completion is stored only on the device today, so section 3.4 adds a server flag. Still to check before build: which videos exist to watch (welcome reel only, or event and Foxer highlight videos).

### 3.2 Foxers

| Action | XP (role path) | Coins | Limit | Counts when | Source |
|---|---|---|---|---|---|
| Finish the Foxer tour | 50 | 20 | Once | Tour completed | Proposal |
| Get the role approved and profile complete | 100 | 50 | Once per role | Role application approved | Proposal |
| Create a listing | 100 | 25 | Per published listing, 5 rewarded a month | Listing approved and still live after 14 days | XP **Existing** (`createListing`), Coins Proposal |
| Upload a venue | 75 | 25 | Per venue, 5 rewarded a month | Venue approved and still live after 14 days | XP **Existing** (`uploadVenue`), Coins Proposal |
| Listing booked | 150 | 20 | Per booking | Payment confirmed | XP **Existing** (`listingBooked`), Coins Proposal |
| Venue booked | 100 | 20 | Per booking | Payment confirmed | XP **Existing** (`venueBooked`), Coins Proposal |
| Complete an event | 200 | 50 | Per event | Event finished with attendance recorded | XP **Existing** (`completeEvent`), Coins Proposal |
| Receive a 5-star review | 50 | 10 | Per review | Review is on an attended booking | XP **Existing** (`receive5StarReview`), Coins Proposal |
| Reply to a review within 48 hours | 10 | 2 | Per review | Reply posted | Proposal |
| Answer a booking request within 24 hours | 10 | 2 | Per request | Reply or decision recorded | Proposal |
| Mayor approves a venue | 200 | 100 | Per venue | Approved | XP **Existing** (`mayorVenueApproved`), Coins Proposal |
| Role announcement post | 25 | 3 | 1 rewarded post a day | Post created | XP **Existing**, Coins Proposal |
| Investment partner action | 50 | 20 | Per action | As the investment flow defines | XP **Existing**, Coins Proposal |
| All citizen actions above | as above | as above | as above | | Proposal |

**Small bookings.** The Foxer Coins that depend on a booking (listing or venue booked, completed event, 5-star review) come out of the same booking budget as the guest's, so on a small booking they can be 0. The Foxer's tour and role Coins are held Pending until their first attended paid booking, like the citizen's one-time Coins.

**Cancelling.** A Foxer cancelling a confirmed booking reverses the XP and Coins that booking paid them and counts against their Reliability in the Foxer Score. It never removes XP from earlier bookings.

### 3.3 Reversals

A refund or a cancelled booking writes negative ledger rows that undo the XP and Coins that booking paid, for both the guest and the Foxer. XP never drops below the start of the person's current level, so a refund cannot cost someone a rank. Coins can go negative only through a reversal after the Coins were spent; the balance is then held at 0 and the shortfall is deducted from the next award. A payment dispute (chargeback) is treated as a refund.

![Where XP and Coins show up in the mobile app: Home, the reward moment after an event, and Passport.](img/fig-where-it-shows.png)

### 3.4 Onboarding and how-to

XP, Coins, ranks and achievements only work if people understand them in the first minute. The app has a welcome reel (first launch) and a Foxer tour. Citizens have a 3-step checklist on Home and nothing that explains XP, Coins or ranks. This section adds what is missing and fixes where completion is stored.

| Piece | For | Where | Pays | Status |
|---|---|---|---|---|
| Welcome reel | Everyone | First launch, before sign-in | Nothing | **Existing** |
| First-run tour: spotlight cards, one per tab | Citizens (Home, Republic, Bookings, Messages, Passport) and Foxers (their space's tabs) | First sign-in on an account; replay from Settings (citizens) or More (Foxers) | 50 XP and 20 Coins, once, for reaching the last card | Foxer tour **Existing**, per device. Citizen tour Proposal |
| Getting started checklist | New users | Top of Home | Each step pays its own reward | Proposal. Replaces the 3-step "plan your first event" card |
| How XP and Coins work screen | Everyone | The "How Coins work" button in the Wallet, Settings, and "Learn more" on the reward sheet | Nothing | Proposal |
| First-reward hint | Everyone | Under the level bar on the first reward sheet: "XP builds your level. Coins buy discounts." | Nothing | Proposal |

**Where completion is stored.** Today the welcome reel flag (`welcomeSeen`) and the Foxer tour flags live only on the device, in local storage. The server does not know about them, so a reinstall replays the guide and nobody can verify it was finished. The change:

- A new table `UserOnboarding` (`userId`, `step`, `completedAt`), unique on `(userId, step)`. Steps: `intro` (citizen tour) and `foxer_tour`.
- The app calls `POST /onboarding/:step` once, when the user reaches the last card. The call is idempotent, and the server grants the reward through `RewardService`.
- Profile and ID steps are not reported by the app. The server sees them itself (profile fields filled, ID approved).
- The device flag stays only to avoid showing a tour twice on one phone. After sign-in the app checks the server, so a new device or a reinstall does not replay a tour the account has already finished. It stays replayable by hand.
- The tour can be skipped. Skipping pays nothing, it stays available in Settings, and finishing later still pays once.
- The one-time Coins are held Pending until the first attended paid booking (section 3.1).

**Citizen tour cards.** The Foxer tour already exists (`showSpaceTour`, cards in `space_tour_content.dart`); the citizen tour reuses it with five cards, in the tab order of the bottom bar.

| # | Card | Title | One line |
|---|---|---|---|
| 1 | Home | Find what's on | Search events, venues and Foxers, and see your next booking. |
| 2 | Republic | Join the conversation | Read and post what's happening. Posting earns XP. |
| 3 | Bookings | Your tickets live here | Tickets, requests and your calendar, with a badge when something needs you. |
| 4 | Messages | Talk to Foxers | Ask a venue or a Foxer a question before you book. |
| 5 | Passport | Your progress | Your level, stamps, badges and Wallet. Attend an event to earn your first stamp. |

**Getting started checklist.** It sits at the top of Home until all four steps are done, then goes away. Home never draws an empty box or an error: if the call fails, the card is simply left out. Finishing steps completes the "First Steps" and "Passport Holder" achievements (section 6).

**Deduplication rule:** Each action awards its base XP/Coins grant exactly once via `RewardService.grant()`. Milestone achievements ("First Steps", "Passport Holder") celebrate completion and grant badge recognition, but do **not** trigger double reward payouts for the same underlying verification or tour event.

| Step | Pays | How it is detected |
|---|---|---|
| Take the tour | 50 XP, 20 Coins | The app reports reaching the last card |
| Complete your profile | 30 XP, 10 Coins | Server: photo, username, bio and city are filled |
| Verify your ID | 100 XP, 40 Coins | Server: ID check approved |
| Make your first booking | 50 XP, plus the booking's Coins | Server: payment confirmed |

**How XP and Coins work screen.** Five short cards in plain words: *XP is your progress* (only goes up, sets level and rank), *Coins are your wallet* (earn from bookings, events and reviews; 5 Coins is ₱1 off), *How to earn*, *How to spend* (Rewards, with the booking size each reward works on) and *Ranks and achievements*. It ends with a "Take the app tour again" button.

**Checked.** The welcome reel and the Foxer tour flags are device-only (`storage_service.dart`; the Foxer tour task note). Which videos exist to watch is still unchecked.

![Onboarding: a citizen tour card, the Getting started checklist on Home, and the How it works screen.](img/fig-onboarding.png)

## 4. Levels and ranks

### 4.1 The level curve

**Existing:** level N needs the sum of `1000 × 1.15^(i−1)` for levels below N. That gives:

| Level | 2 | 5 | 10 | 20 | 30 | 50 |
|---|---|---|---|---|---|---|
| XP needed | 1,000 | 4,993 | 16,785 | 88,211 | 377,170 | 6,275,408 |

At the existing rewards, attending an event pays 100 XP, so level 5 takes 50 attended events and level 20 takes about 880. An active citizen earning around 1,000 XP a month would reach level 20 in about 7 years, and levels 30 and above are out of reach. A rank ladder past level 10 would be decoration only.

**Proposal:** a gentler curve that still rises, then goes flat. Level cost is `250 × 1.12^(L−1)` up to level 25 and the same cost for every level after.

| Level | 2 | 3 | 5 | 10 | 15 | 20 | 30 | 40 | 50 |
|---|---|---|---|---|---|---|---|---|---|
| XP needed | 250 | 530 | 1,195 | 3,694 | 8,098 | 15,860 | 48,514 | 86,464 | 124,414 |
| Active user at about 1,000 XP a month | 1 week | 2 weeks | 5 weeks | 4 months | 8 months | 16 months | 4 years | 7 years | 10 years |

This makes Adventurer (level 20) a long-term goal of about a year and a half, and Legend (level 50) a status for the most committed. The curve is two constants in `passport.service.ts` (`XP_PER_LEVEL`, `XP_MULTIPLIER`) plus the flat cap. **Migration:** levels are derived from `totalXP`, so existing users' levels are recomputed on deploy. Do not fire level-up bonuses or reward sheets for levels that are only reached by the recalculation; run a one-off script that records the new level and grants any missing perks silently.

![The existing curve against the proposed curve. At the existing rate, Adventurer takes 88,211 XP and Legend over six million.](img/fig-level-curve.png)

### 4.2 The rank ladder

Nine ranks. Citizen and Foxer ladders share the same level thresholds and rarity; only the names differ. Rank thresholds sit on the levels where perks already unlock (5, 10, 15), so existing perks line up with rank-ups.

| # | Starts at level | Citizen rank | Foxer rank | Rarity | Rank-up Coins | Citizen perk (Existing key) |
|---|---|---|---|---|---|---|
| 1 | 1 | Newcomer | Rookie | Common | none | `early_bird` |
| 2 | 3 | Wanderer | Regular | Common | 50 | none yet |
| 3 | 5 | Explorer | Pro | Uncommon | 100 | `priority_access` |
| 4 | 10 | Trailblazer | Veteran | Uncommon | 200 | `vip_lounge` |
| 5 | 15 | Voyager | Headliner | Rare | 300 | `founding_citizen` |
| 6 | 20 | **Adventurer** | Maestro | Rare | 500 | none yet |
| 7 | 30 | Pioneer | Icon | Epic | 800 | none yet |
| 8 | 40 | Vanguard | Luminary | Epic | 1,200 | none yet |
| 9 | 50 | Legend | Legend | Legendary | 2,000 | none yet |

Foxer perks stay as defined per path in `PERK_THRESHOLDS` (for example `featured_listing` at level 10 for event Foxers). New perks for the empty cells are a product decision and not needed to launch.

## 5. Rank badges: designed from the logo

**The logo.** `fox-passport-republic-app/public/foxonlylogo.svg` (PNG copies in the app's `static-assets/` and the mobile app's `assets/images/foxonlylogo.png`) is an angular fox head built from straight lines, with two triangular ears, two cheek facets and a **keyhole** in the middle. Every rank badge reuses this head and keyhole, so ranks read as the same brand.

**One idea: the keyhole opens as you rise.** The head is always there. What changes is the frame around it, how it's filled, and the state of the keyhole.

![The nine rank badges, drawn from the FoxPassport fox logo. The frame grows with each rank and the keyhole opens until Legend, where a key is in it.](img/fig-rank-badges.png)

The artwork is saved as `img/badges/rank-1-newcomer.svg` through `rank-9-legend.svg`. Each file is one self-contained SVG with a transparent background, made for dark surfaces.

| # | Rank | Frame | Fill and colour | Keyhole |
|---|---|---|---|---|
| 1 | Newcomer / Rookie | None | Logo outline only, grey `#A9ADBA` | Empty |
| 2 | Wanderer / Regular | Single thin ring | Outline, grey | Empty |
| 3 | Explorer / Pro | Ring with three notches (like compass ticks) | Outline, green `#4ADE80` | Soft glow |
| 4 | Trailblazer / Veteran | Hexagon | Outline with a filled keyhole, green | Soft glow |
| 5 | Voyager / Headliner | Shield | Solid head, cyan `#00D2FF` | Lit |
| 6 | Adventurer / Maestro | Shield with side wings | Solid head, cyan | Lit, with a small star above |
| 7 | Pioneer / Icon | Winged shield with a laurel | Solid head, magenta `#E879F9` | Lit, with two stars |
| 8 | Vanguard / Luminary | Winged shield, laurel and a crest | Solid head, magenta | Lit, with three stars |
| 9 | Legend | Winged shield, laurel and a crown | Solid head, lime `#CCFF00` | A key inserted in the keyhole |

- **Colours** come from the mobile design system and match the existing badge rarities: grey Common, green Uncommon, cyan Rare, magenta Epic, lime Legendary. Lime is used **only** on the Legend badge, which keeps it rare and keeps lime rationed in the app.
- **Build as layers** (frame, head, keyhole, stars) in SVG, so one source recolours per rarity and the keyhole can animate on a rank-up. Export PNG at 3 sizes: 24 (chip), 64 (profile), 160 (reward sheet). Confirm the mobile app can render SVG before choosing the format (not checked).
- **Rank-up moment.** The reward sheet shows the old badge morphing into the new one, then the new rank name and the Coins bonus. A new badge appears on the profile, in the leaderboard row and next to the name on posts.
- **Visibility.** Everyone sees the rank badge and level. Only the owner sees raw XP (**Existing** rule in the mobile profile).

## 6. Achievements

Goals with counters, like a game's achievement list. Each achievement has up to three tiers. Rewards depend on the tier:

| Tier | XP | Coins | Extra |
|---|---|---|---|
| I | 50 | 25 | none |
| II | 150 | 75 | none |
| III | 400 | 200 | Badge for the achievement |

Progress is stored per user and shown on the profile as a bar with the next target. Locked achievements show their name and goal so people know what to chase.

### 6.1 Citizen achievements

| Achievement | Tier I | Tier II | Tier III |
|---|---|---|---|
| First Steps | Finish the introduction | | |
| Passport Holder | Verify identity | | |
| Regular | Attend 1 event | 10 events | 50 events |
| Stamp Collector | 5 distinct venues (**Existing** badge "Manila Explorer") | 10 venues (**Existing** "Venue Connoisseur") | 25 venues |
| City Hopper | Stamps in 2 cities | 5 cities | 10 cities |
| Critic | 1 review ("First Review") | 10 reviews | 50 reviews |
| Storyteller | 5 posts | 25 posts | 100 posts |
| Conversationalist | 25 comments | 100 comments | 500 comments |
| Crowd Favorite | 50 likes received | 250 likes received | 1,000 likes received |
| Connector | 1 referral | 5 referrals | 25 referrals |
| Dedicated | 4-week streak | 12-week streak | 26-week streak |
| Squad Goals | Existing badge, criteria as seeded | | |

### 6.2 Foxer achievements

| Achievement | Tier I | Tier II | Tier III |
|---|---|---|---|
| Open for Business | First listing live | 5 listings | 25 listings |
| Fully Booked | 10 bookings | 50 bookings | 250 bookings ("Host Master", **Existing**) |
| Five Stars | 10 five-star reviews | 50 | 200 |
| Quick Responder | 20 requests answered within 24 hours | 100 | 500 |
| Reliable | 20 bookings with no cancellation by you | 100 | 500 |
| Rising Star | Reach the top 10 of Rising in your role | Top 3 | Number 1 |
| Local Legend | Top 10 of your role in your city | Top 3 | Number 1 |
| City Builder, District Champion, Grand Mayor | **Existing** venue badges, criteria as seeded | | |

**Social achievements pay XP only.** Storyteller, Conversationalist and Crowd Favorite count posts, comments and likes, which fake accounts can inflate. Their tiers award the XP and the badge, but no Coins. Coins from achievements are paid only for goals tied to a paid, attended booking (Regular, Stamp Collector, City Hopper, Critic, Connector, Dedicated and the Foxer goals), and always from the monthly pool.

The other **Existing** badges (Early Adopter, Nature Lover, Night Owl, Trendsetter, Culture Vulture, Social Butterfly, Foodie Explorer, VIP Foxer, Marathon Runner, The Architect, Event Evangelist, Visionary Leader, Republic Voice, and the rest of `badge.seeder.ts`) stay and become achievement rewards. Each needs its trigger written; the seeder has a `criteria` text but nothing evaluates it today. Which to automate first is an open decision.

![Left: the rank-up sheet from section 5. Right: the Achievements screen, with tier pips, progress and the reward for each goal.](img/fig-rankup-achievements.png)

## 7. Spending Coins

**Value.** Fixed at 5 Coins = ₱1 (1 Coin = ₱0.20). The rules around the rate are in [7.3](#73-conversion-rate) to [7.6](#76-loopholes-and-controls).

### 7.1 Citizens

| Reward | Cost | Rule | Delivered as |
|---|---|---|---|
| ₱20 off a booking | 100 | Any level. Booking of ₱800 or more | One-time voucher |
| ₱50 off a booking | 250 | Any level. Booking of ₱2,000 or more | One-time voucher |
| ₱100 off a booking | 500 | Any level. Booking of ₱4,000 or more | One-time voucher |
| ₱250 off a booking | 1,250 | Any level. Booking of ₱10,000 or more | One-time voucher |
| ₱500 off a booking | 2,500 | Level 7 and up. Booking of ₱20,000 or more | One-time voucher |
| Priority support for 30 days | 800 | Level 7 and up | Perk key with expiry |
| Cosmetic: profile frame or name colour | 300 | Rank-gated | Cosmetic key |

### 7.2 Foxers

| Reward | Cost | Delivered as |
|---|---|---|
| Boost a listing for 7 days | 600 | Listing priority flag with expiry |
| Platform fee discount (for example 20% off fees on the next booking) | 1,000 | Fee voucher |
| Featured on the city leaderboard page for 7 days | 1,500 | Feature flag with expiry |

The minimum booking for each voucher is not typed in by hand: it is `2 × discount ÷ fee rate`, computed from the live fee, so it moves if the fee changes. The figures above use the **5% default** (`PLATFORM_FEE_PERCENT`). The Rewards screen shows the minimum on every voucher, so nobody earns Coins they can't use.

**Booking cashback.** Target up to 1.5% of the **cash** the guest paid: `floor(cash paid in ₱ × 0.075)` Coins. It is paid only from what is left of the booking's Coin budget (see [7.4](#74-solvency-rules)), so it is smaller on small bookings, and cash paid excludes anything a voucher covered. At the 5% default fee the budget caps all Coins from one booking at 2% of its price, so a 3% target cannot be reached.

**How redemption works.** Redeeming checks the balance and rule, writes a negative ledger row and creates a voucher through the existing `Promotion`, `Voucher` and `VoucherRedemption` models. Checkout already redeems vouchers, so checkout does not change. Foxer fee vouchers need the platform-fee code to read them; check `platform-fee-config` before promising them.

![The spending screens: Wallet with its history, the Rewards shop, and the redeem confirmation.](img/fig-spend-screens.png)

### 7.3 Conversion rate

| | Rule |
|---|---|
| **Rate** | **5 Coins = ₱1 of discount.** 1 Coin = ₱0.20. One flat rate for every reward, with no bonus for bigger packs, so there is nothing to arbitrage. |
| **Pays out as** | A discount on a booking, a platform-fee discount for Foxers, or a perk. **Never cash.** Not withdrawable, not transferable, not giftable, not sellable. |
| **Smallest redemption** | 100 Coins (₱20 off) |
| **Changing prices** | Reward prices in Coins can change with 30 days' notice. A voucher already issued keeps its value. The 5-to-1 rate itself only changes with the same notice. |
| **Where the rate lives** | One config value (`coinValuePhp = 0.20`), used by earning, redeeming and every screen, so there is never a second rate |
| **Foreign currency** | The `fx` module exists. Cashback is worked out on the Peso equivalent at the booking-day rate; rewards are priced in Pesos only. |

**Why no cash-out.** Cash-out is the loophole that makes every other abuse profitable: anyone who can farm Coins could turn them into money. It may also make Coins a regulated stored-value product (to confirm with legal; not verified). If you still want it, it should be a separate, later decision with identity checks, a minimum, a delay and a worse rate than discounts; see [Open decisions](#13-open-decisions).

### 7.4 Solvency rules

Five rules make it impossible for Coins to cost more than they bring in. They are checked in code, not by trust.

1. **Coins are not cash** (7.3).
2. **Booking Coin budget.** Every Coin tied to one booking, for every person (the guest's cashback, attend, review and referral Coins, and the Foxer's booked, completed and 5-star Coins), together can be worth at most **40% of the platform fee collected on that booking**. A booking with no fee, such as a free event, awards **no Coins** (XP is still awarded). Coins are granted in this order until the budget runs out: attend, event completed, listing or venue booked, referral, review, 5-star review, then cashback with whatever is left.
3. **Redemption cap and fee basis consistency.** A Coin voucher can take at most **50% of the platform fee** on the booking it is applied to, at most 30% of the subtotal and ₱500, and the booking needs a minimum subtotal. 
   - **Crucial fee basis alignment:** The voucher cap calculation must use the exact same gross fee basis across `PricingSvc`, checkout calculation, and `PayoutSvc`. Specifically, the nominal platform fee is computed against the gross subtotal before voucher deduction, and the voucher discount is deducted from the platform's retained fee portion without recalculating the platform fee on the shrunken base. This guarantees the platform retains at least 50% of the nominal fee in all transactions.
4. **Marketing budget for everything else.** Coins that aren't tied to a booking (introduction, profile, ID verification, achievements, rank-ups, streaks, leaderboard prizes, engagement) draw from a monthly pool of the larger of a fixed floor and **10% of last month's platform fee revenue**. The pool is released in four weekly slices, so a burst of activity on day one cannot use up the month, and no one can take more than **100 Coins (₱20) a month** from it through social actions, streaks and achievements. Those Coins are paid only in a month where the user has an attended paid booking. One-time welcome Coins and rank-up bonuses are outside that per-person limit but still draw on the pool. When a slice is used up, those Coin awards pause until the next one (XP continues) and an alert goes to the team.
5. **Strict append-only lifecycle: Pending, Available, Redeemed, Expired, Reversed.**
   - Initial reward grants in `RewardEvent` are **strictly immutable** and record the financial event.
   - Lifecycle events (releasing Pending to Available after 7 days, redeeming for a voucher, expiring after 12 months, or reversing on refund/cancellation) are written as **separate append-only records** linked via `reversalOf`.
   - Original grant entries are never modified in place.
   - The user's active Coins wallet balance is derived from the sum of append-only ledger entries, with a cached balance stored in `Passport.coins` for high-throughput reads.

**Worked examples** at the **5% default fee** (`PLATFORM_FEE_PERCENT`). A category can override it through a `PlatformFeeConfig` row, whose values I did not read; recompute with those rows. At 5%, Coins earned from one booking are worth at most 2% of its price, and a voucher can cut at most 2.5% of it.

| Booking | Platform fee | Coin budget (40%) | Fixed Coins wanted (attend 40, host 20, review 15) | Guest cashback paid (target 1.5%) | Result |
|---|---|---|---|---|---|
| Free event | ₱0 | ₱0 | 0 | 0 | No Coins, XP only |
| ₱500 | ₱25 | ₱10 = 50 Coins | attend 40, host 10 (trimmed), review 0 | 0 | Budget used up by attend and host |
| ₱1,000 | ₱50 | ₱20 = 100 Coins | 75 | 25 Coins (0.5%) | Cashback trimmed to what is left |
| ₱2,000 | ₱100 | ₱40 = 200 Coins | 75 | 125 Coins (1.25%) | Cashback trimmed to what is left |
| ₱5,000 | ₱250 | ₱100 = 500 Coins | 75 | 375 Coins (1.5%) | Full target, budget not exhausted |

A voucher of ₱X can only be used where the fee is at least ₱2X, so at 5% the booking must be at least 40 times the discount: ₱20 off needs a ₱800 booking, ₱100 off needs ₱4,000, and ₱500 off needs ₱20,000. Booking-tied referral Coins come out of the same budget, which is why the referral minimum is ₱2,500 (fee ₱125, budget ₱50 = 250 Coins, against 150 referral Coins plus attend and host).

**Wash trading is unprofitable by design.** If a Foxer books their own listing, or two friends book each other, they pay the platform fee and can get back at most 40% of it in Coins. Every loop loses at least 60% of the fee. Referral rewards come out of the referred booking's budget, so the same limit holds for them. What remains worth guarding against is XP and leaderboard gaming, not money (see the table below).

![How the budget works for a ₱1,000 booking at the 5% default fee, and why a ₱100 voucher needs a ₱4,000 booking.](img/fig-coin-budget.png)

### 7.5 Redemption rules

| Rule | Detail |
|---|---|
| One Coin voucher per booking | It cannot be combined with another platform-wide promotion. It can combine with a Foxer's own promotion, but total discount from all sources is at most 50% of the subtotal. |
| Owner only | A voucher belongs to the user who redeemed it. The `Voucher` table has no owner column today, so add `ownerUserId` and check it at redemption, or anyone holding the code could use it. |
| Expiry | A voucher expires 30 days after issue. Unused, it is not refunded in Coins; Coins already left the balance. |
| Covers | Booking price only. Not taxes, platform fees or tips. |
| Foxer fee voucher | Takes at most 50% of the fee on the booking it is applied to, like guest vouchers. |
| Atomic spend | The balance check and deduction happen in one database statement (`UPDATE … WHERE coins >= cost`) plus an idempotency key on the request, so double taps and parallel requests cannot spend the same Coins twice. |
| Step-up check | Redeeming asks for a recent login or a one-time code, so a stolen session cannot drain a wallet. |
| Refunds | Cash refunds return only the cash paid. The discount part goes back as Coins, not as a new voucher, and any Coins that booking earned are reversed. |

### 7.6 Loopholes and controls

| Loophole | How it would be abused | Control |
|---|---|---|
| Cashback loop | Pay with a voucher, earn Coins on the voucher-covered part, repeat | Cashback is worked out on cash paid after vouchers |
| Self-booking, fake guests | Foxer or friends book each other to earn Coins and XP | Budget rule makes it lose money (7.4). No Coins when guest and Foxer share a payment method or device. Leaderboards ignore XP from linked accounts. |
| Fake free events | Foxer creates free events so fake guests collect attend Coins | Free bookings have no budget, so no Coins |
| Refund after earning | Earn Coins, refund the booking, keep the Coins | Pending period, then reversal on refund or dispute |
| Voucher refund loop | Book with a voucher, cancel, get both cash and a new voucher | Refunds return cash paid and the discount as Coins, never a voucher |
| Voucher sharing or selling | Pass a code to someone else | Owner-only voucher, non-transferable |
| Cash-out | Convert Coins to money | Not offered (7.3) |
| Many accounts for welcome bonuses | Create accounts to collect 20 + 10 + 40 Coins each | Welcome Coins stay Pending until the account is verified and has an attended paid booking; per-device and per-payment-method limits; the monthly pool caps the total |
| Referral rings | Refer your own accounts | Coins only when the friend's first paid booking of at least ₱2,500 is attended, and only from that booking's Coin budget, so the reward can never exceed the fee; monthly cap; same device or payment method disqualifies |
| Fake engagement for achievements | Fake accounts like and comment to finish social achievements | Social achievements pay XP and a badge only, no Coins |
| Voucher shrinks its own cap | The fee is charged on the discounted total, so checking the cap against it drifts | The cap is checked against the fee on the full price, before the voucher |
| Junk listings | Foxer posts many listings to collect Coins | Coins only after 14 days live; 5 rewarded a month |
| Engagement farming | Spam comments, likes and posts | Daily caps, the engagement cap (3 Coins a day), minimum comment length, nothing for your own content, and Coins only in a month with an attended paid booking, all inside the monthly pool |
| Draining the pool | A few heavy users use up the pool before others get any | A per-person limit of 100 Coins a month, and a pool released in four weekly slices |
| Double claim and races | Tap fast, replay a request | Ledger unique key on user, action and reference; awards in the same transaction as the action; atomic spend |
| Daily cap evasion | Change time zone to reset caps | Server time, fixed to Asia/Manila |
| Chargebacks | Pay, earn, dispute | Treated as a refund; Coins reversed; balance held at 0 until cleared |
| Hoarding and old liability | Coins sit forever and the debt grows | 12-month expiry, with a warning |
| Dormant account takeover | Drain an abandoned wallet | Step-up check on redeem; redemption alerts by email or push |
| Insider abuse | An admin gives themselves Coins | Manual adjustments need a reason, are written to the audit log (the `audit` module exists), and need a second approver above ₱500 of value |
| Price games | A Foxer raises prices to profit from the platform-funded voucher | The Foxer's payout is on the undiscounted price and the voucher can't exceed half the fee, so there is nothing extra to take |
| Rate changes | Users race the old rate | 30 days' notice; issued vouchers keep their value |

## 8. Leaderboards

**Existing:** `GET /passport/leaderboard` lists the top 20 by total XP across every path, citizens and Foxers mixed, cached. This needs splitting.

### 8.1 Citizen leaderboard ("Top Citizens")

| Tab | Ranked by | Resets |
|---|---|---|
| This month | XP gained this season | 1st of the month |
| All time | Level, then XP | Never |
| My city | XP gained this season, in the user's city | 1st of the month |

Each row shows position, avatar, name, rank badge and level. XP numbers stay private. The user's own position is pinned at the bottom.

### 8.2 Foxer leaderboard ("Top Foxers")

Filter by **role** (Venues, Events, Gear, Services, Performers) and **city**.

| Tab | Ranked by | Eligibility |
|---|---|---|
| Top rated | Foxer Score | At least 3 completed bookings |
| Most booked | Completed bookings this month | None |
| Rising | Foxer Score gain over 30 days | Foxers under 6 months old |

Each row shows position, name, rank badge, star rating with review count, and role. The Foxer's own position is pinned.

Rewards for the top: the Local Legend and Rising Star achievements, a "Top 10 in Manila Venues" tag on their listing cards, and a month-end Coins prize, for example 1,000 for 1st, 500 for 2nd and 250 for 3rd in each role and city. The prize amounts are a Proposal.

![The two leaderboards. Citizens show rank badge and level only; Foxers show star rating, review count and rank badge, filtered by role and city.](img/fig-leaderboards.png)

## 9. Foxer reviews and the Foxer Score

Citizens choosing between Foxers need honest, transparent signals. 

**Separation of Customer Ratings and Foxer Score:**
- **Customer Star Rating (Public):** The verified, authentic 1-to-5 star rating and review count from real guests who checked into attended bookings. Never obfuscated into a composite number.
- **Foxer Score (Internal & Operational):** A 0-to-100 composite operational metric used internally for search ranking, reliability monitoring, and provider tiering. It prevents low-reliability providers from ranking at the top solely on star volume, while avoiding misrepresenting customer feedback.

### 9.1 Foxer Score (0 to 100, Internal Ranking & Operational Metric)

| Part | Weight | How it's calculated |
|---|---|---|
| Rating | 45 | Bayesian average of review stars, so one 5-star review doesn't beat 80 good ones: `(v × R + 5 × C) / (v + 5)`, where R is the Foxer's average, v their review count and C the platform's average. Scaled from 1 to 5 stars onto 0 to 45. |
| Volume | 20 | Completed bookings on a log scale, full marks at 100 |
| Responsiveness | 15 | Share of booking requests answered within 24 hours |
| Reliability | 15 | One minus the Foxer's cancellation rate over their last 20 bookings |
| Trust | 5 | 3 for verified identity, 2 scaled by rank level |

Recomputed nightly and when a review or cancellation lands. Weights and the prior (5) are config. Citizens see the verified star rating (for example 4.8) with the review count and concrete operational metrics (response time, cancellation rate); the 0 to 100 Foxer Score is shown only on the Foxer's own management console and used by ranking queries. With fewer than 5 reviews, show "New" and no star rating.

![The five parts of the Foxer Score and their weights.](img/fig-foxer-score.png)

### 9.2 What a citizen sees on a Foxer card and profile

- Rank badge and name, role, city.
- Star rating and review count.
- Three facts: events hosted, typical reply time, cancellation rate.
- Earned labels: **Top rated**, **Fast responder**, **Reliable**, **Rising**.
- Leaderboard position, for example "#3 Venues in Manila".
- Photos and the latest reviews.

A **compare** view for two or three Foxers side by side is possible later; it reuses the same fields.

![What a citizen sees when choosing a Foxer: the profile with rating, facts, labels and leaderboard position, and the reviews with their breakdown.](img/fig-foxer-screens.png)

### 9.3 Making reviews trustworthy

- **Only attended bookings.** Reviews are tied to a booking that was checked in (**Existing**: one review per booking, `bookingId` unique) and show a "Verified booking" tag.
- **Sub-ratings.** Optional 1 to 5 scores for Quality, Communication, Value and Punctuality, shown as averages on the profile.
- **Photos** on a review.
- **Helpful votes.** Readers mark reviews helpful. The reviewer earns 2 XP per vote, up to 10 XP a day. Reviews sort by Most helpful, Recent, Highest, Lowest and With photos.
- **Host reply** (**Existing**: `ReviewReply`), rewarded when within 48 hours.
- **Report.** Reviews can be reported; moderation removes fakes and reverses their rewards.
- **Reminders.** A notification one day after the event asks for a review and mentions the XP and Coins.

## 10. Preventing abuse

Abuse that costs money (farming Coins, fake bookings, referrals, vouchers, double claims) is covered in section 7.6. This table covers what is left: XP, reviews and leaderboards.

| Risk | Control |
|---|---|
| Fake attendance | XP, Coins and the stamp only after a Foxer's check-in |
| Review swaps and fake reviews | Verified-booking reviews only; Bayesian score; minimum counts for the leaderboard; moderation with reversal |
| Leaderboard gaming | Monthly seasons; Foxer ranking uses the Score, not raw volume; XP from linked accounts is ignored |
| Client tampering | The app never sends amounts or calls an award endpoint |

## 11. Implementation

### 11.1 Data (API, `fox-passport-republic-api`)

| Table | Purpose |
|---|---|
| `RewardRule` | One row per action: `action`, `xp`, `coins`, `dailyCap`, `onceOnly`, `active`. Lets you tune values without a deploy. |
| `RewardEvent` (immutable ledger) | `id`, `userId`, `path`, `action`, `refType`, `refId`, `xp`, `coins`, `idempotencyKey`, `createdAt`. **Strictly immutable**: records the initial financial grant. |
| `RewardLifecycle` (append-only events) | `id`, `grantEventId`, `userId`, `type` (`RELEASE`, `REDEMPTION`, `EXPIRY`, `REVERSAL`), `coinsDelta`, `reversalOf`, `createdAt`. Replaces in-place mutations. |
| `Passport.coins` | High-performance cached spendable Coins balance, updated in the same transaction as ledger/lifecycle rows. |
| `Achievement` | Definition: id, name, category, audience, tiers with targets |
| `UserAchievement` | Per user: progress, current tier, `completedAt` |
| `CoinReward` | Catalogue: audience, title, cost, `minLevel`, kind, linked `Promotion` or perk key, `active` |
| `CoinRedemption` | Who redeemed what, the voucher or perk issued |
| `Rank` (code constants or table) | The ladder in section 4.2 |
| `UserOnboarding` | Per user and step (`intro`, `foxer_tour`): when it was completed. Unique on user and step. |

### 11.2 Services

- **`RewardService.grant(userId, action, refId, ctx)`** is the one entry point. It reads the `RewardRule`, checks caps, once-only rules, and booking fee budgets, writes the immutable ledger row, updates XP, Coins, level and rank, advances achievements, and returns `{ xpAwarded, coinsAwarded, newLevel, newRank, achievementsCompleted }`. It replaces the scattered `PassportSvc.awardXP` calls; `awardXP` becomes an internal step.
- **`RewardService.reverse(refType, refId)`** handles refunds and cancellations by appending a new `REVERSAL` lifecycle record linked via `reversalOf` without altering the original grant.
- **`RankService`** maps level to rank and badge.
- **`LeaderboardService`** builds the citizen and Foxer leaderboards, with caching.
- **`FoxerScoreService`** recomputes internal Scores.

**Call sites to change** (all in `fox-passport-republic-api/src/modules/`): `booking/booking.service.ts` (book, attend, stamp), `review/review.service.ts` (review, 5-star), `feed/feed.service.ts` (posts), `appointment/organizer-xp.service.ts`, `event-request/event-request.service.ts`, `asset-booking/asset-booking.service.ts`, `service-booking/service-booking.service.ts`, `venue/venue.service.ts`, `investment/investment.service.ts` and `admin/admin.service.ts` (venue and mayor approvals). New call sites: comments and likes in `feed/`, `follow/`, referrals, introduction completion, identity verification, and the watch endpoint.

### 11.3 Endpoints

| Endpoint | Purpose |
|---|---|
| `GET /passport/me` (**Existing**, extend) | Add coins, rank, next rank, achievement summary |
| `GET /rewards/me` | Coins balance and immutable ledger history |
| `GET /rewards/catalog` | Rewards for the user's audience, with the level rule and what's affordable |
| `POST /rewards/redeem` | Redeem a reward; returns the voucher or perk |
| `GET /achievements/me` | Progress on every achievement |
| `GET /leaderboard/citizens?tab=&city=` | Citizen leaderboard |
| `GET /leaderboard/foxers?role=&city=&tab=` | Foxer leaderboard |
| `GET /foxers/:id/score` | Score breakdown for the Foxer's own dashboard |
| `POST /onboarding/:step` | The user reached the last card of a tour. Idempotent: it grants the reward once. |
| Existing action endpoints | Return `xpAwarded`, `coinsAwarded`, `newLevel`, `newRank` so the app can show the reward moment without a second call |

### 11.4 Mobile (`fox-passport-republic-mobile`) and web

Follows the [design canvas](https://claude.ai/artifact/UHiwWp3KwZnHekBaWCaRc3) and its implementation map.

- **New features:** `lib/features/rewards/` (Wallet, Rewards, Redeem) and `lib/features/gamification/` (reward sheet, achievements list, leaderboards).
- **Shared widgets in `lib/shared/`** because features may not import each other: XP bar, Coins chip, rank badge, level chip.
- **Changed:** `home_page.dart` (Coins chip, reward hints), `citizen_hero.dart` (xp colour, rank badge, Wallet row), `colors.dart` (`xp` token), `app_en.arb` (strings).
- **Web app:** shows the same data. XP already has a violet token and a level chip.

![The empty states a new user sees: Passport at level 1 and a Wallet with no Coins yet.](img/fig-empty-states.png)

## 12. Rollout

| Phase | Focus | Scope | Responsibility |
|---|---|---|---|
| **Phase 1: Financial Foundation** | Core safety & ledger | Immutable ledger (`RewardEvent`), lifecycle records (`RewardLifecycle`), `RewardRule`, `RewardService` (`grant`/`reverse`), 40% fee budget cap, `PricingSvc` fee alignment, and routing existing XP call sites. | Backend API (`fox-passport-republic-api`) |
| **Phase 2: Citizen Rewards** | Earning & Spending | Booking rewards, check-in stamp rewards, verified review rewards, Coin redemption endpoint, voucher issuance, Wallet and Rewards UI screens. | API, Web (`fox-passport-republic-app`), Mobile (`fox-passport-republic-mobile`) |
| **Phase 3: Identity & Progression** | Ranks & visual status | 9-rank system, citizen vs. Foxer rank badges (SVG), level curve recalculation, rank-up sheets, and profile integration. | API, Web, Mobile |
| **Phase 4: Foxer Development** | Role-specific growth | Provider and Venue progression tracks, internal Foxer Score engine, dashboard reputation metrics, listing boosts, and fee discount perks. | API, Web, Mobile |
| **Phase 5: Achievements & Community** | Milestones & engagement | Achievement counters, identity achievements (Explorer, Contributor, Seeker, Reviewer), Republic engagement XP, and automated seeded badges. | API, Web, Mobile |
| **Phase 6: Leaderboards & Competition** | Fair competition | Monthly seasons, city and role leaderboards, anti-abuse audit controls, and DTI-compliant campaign mechanics. | API, Web, Mobile |

### 12.1 Recommended first release

Ship the money-critical part first and prove it, then add the rest on top of the ledger. Each later piece is additive, so nothing here is thrown away.

| Build first | Wait for later |
|---|---|
| Ledger, `RewardRule`, `RewardService` (grant and reverse), Coins balance, Pending and expiry, the booking budget and redemption cap checks | Ranks, rank badges and the rank-up sheet (phase 3) |
| Every **Existing** XP action moved onto `grant` | The level-curve change (decide it before ranks) |
| Coins for attend, book, review, referral, and the one-time introduction, profile and ID rewards | Achievements (phase 5) |
| Vouchers for ₱20, ₱100 and ₱250, with owner-only vouchers (`ownerUserId`) | Both leaderboards and the Foxer Score (phase 6) |
| Mobile: Coins chip, Wallet, Rewards, Redeem, reward sheet, violet XP, Wallet row on Passport | Coins for posts, comments, watching and streaks (XP only for now) |
| Citizen tour, Getting started checklist, How it works screen, server onboarding flag | The Foxer spend catalogue |

Why this order: the ledger, the fee-based budget and the voucher cap are where money can leak, so they get built and checked first. Everything social is XP-only until that is proven.
## 13. Open decisions

1. **Level curve.** Keep the existing one (levels past 10 unreachable) or switch to the proposed curve? Needs the one-off migration above.
2. **Coin value and the budget percentages.** 5 Coins = ₱1, up to 1.5% cashback, the 40% booking budget, the 50% redemption cap, the 10% monthly pool and the 12-month expiry are my proposals. The examples now use the real 5% default fee, but a category can override it in `PlatformFeeConfig` (I did not read those rows). At 5% the program is small by design: Coins earned are worth at most 2% of a booking and a voucher saves at most 2.5%, so the biggest vouchers need big bookings. If that feels too stingy, the levers are a larger budget share or a higher fee, and each costs margin.
3. **Coins for likes.** Currently none. Add if you want, with the existing cap.
4. **Which level shows for people with several roles.** Proposal: citizen level on the citizen profile, highest Foxer level on Foxer listings.
5. **Do Foxers get their own spend catalogue** (boosts, fee discounts)? Fee vouchers depend on the platform-fee code.
6. **Month-end leaderboard prizes** and their amounts.
7. **Which seeded badges to automate first.**
8. **Pending fact:** what can be watched. (Introduction completion is device-only today; section 3.4 fixes that.)
9. **Rank names.** Citizen: Newcomer, Wanderer, Explorer, Trailblazer, Voyager, Adventurer, Pioneer, Vanguard, Legend. Foxer: Rookie, Regular, Pro, Veteran, Headliner, Maestro, Icon, Luminary, Legend. Change freely; they are strings.

10. **Cash-out.** Recommended: never. If wanted later, it needs a legal check, identity verification, a minimum, a delay and a worse rate than discounts.
11. **Expiry.** Coins expiring after 12 months limits liability, but confirm it is acceptable to your users and to legal before promising it.
12. **First release scope.** Build the table in 12.1 first, and leave ranks, achievements, leaderboards and the Foxer Score for later?

## 14. What was checked

Read in the code: XP rewards, level curve, perk thresholds and leaderboard in `passport.service.ts`; badge list and rarities in `badge.seeder.ts`; `Passport`, `PassportPath`, `Badge`, `UserBadge`, `PassportStamp`, `Review`, `ReviewReply` and the `UserPath` and `BadgeRarity` enums in `passport.prisma`; post XP awards and the one-a-day cap in `feed.service.ts`; the XP privacy rule, tabs and progression bar in the mobile `citizen_hero.dart`; the logo file names; `storage_service.dart` (`welcomeSeen`, device only) and the Foxer tour task note (per device and tab); `PlatformFeeConfig`, `Promotion`, `Voucher` and `VoucherRedemption` in `money.prisma` (platform-wide promotions are absorbed by the platform; Foxer promotions come out of the Foxer's payout; fees are percentage or fixed rows); `config.ts` and `booking.service.ts` for the fee: the default is `PLATFORM_FEE_PERCENT` = 5, and the fee is charged on top of the already-discounted items total. **Not verified:** which videos exist to watch, whether the mobile app can render SVG, how `platform-fee-config` could take a discount, the current counts of users per level (needed to size the migration), the values of the `PlatformFeeConfig` rows that can override the 5% default, how `PayoutSvc` and `PricingSvc` apply a platform-wide promotion (so whether the 50%-of-fee check fits there), and whether a `Voucher` code can be redeemed by anyone who has it (the schema has no owner column).
