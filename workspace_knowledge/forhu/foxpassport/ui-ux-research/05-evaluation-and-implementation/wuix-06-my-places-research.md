---
title: WUIX-06 "My places" vs saved public places: research
status: simulated check done   # owner-approved synthetic check run 2026-12-19; no real-user research; proposals 3a-3c await owner
created_by: rmValdez
updated_by: [rmValdez]
created: 2026-12-19
---

# WUIX-06: "My places" vs saved public places (research first)

Agent: Claude (Web UI/UX). Roadmap: P3, research before any change. This pass is a code and copy inventory on `staging`, plus a test plan. **No code changed, and no GitHub issue was filed.**

## What exists today (Web `staging`)

| Concept | Where | Label and copy | What it holds |
|---|---|---|---|
| **Private owned places** | `/user/places`, user menu item "My places" (map-pin icon) | H1 "My places": "Your home, a garden, a rooftop: places of your own where an event can happen. Only you see their addresses." Button "+ Add a place". Empty: "You have no places yet." | Addresses the user owns, for own-idea requests and packages (app#444, api#641). Private. |
| **Saved public items** | `/wishlists`, user menu item "Wishlists" (heart icon), directly above "My places" | Empty: "Your wishlist is empty. Tap the heart on a venue, event or Foxer to add it to your…" | Public venues, events and Foxers, saved with a heart |
| Heart on events | Event detail | "Add to wishlist" / "In your wishlist" | Same wishlist |
| Heart on venues (mobile web) | `MobileVenueDetail` | "Save to favorites" / "Remove from favorites" | Same wishlist (`useFavorites`) |
| Saved posts | `/republic/saved`, "Republic Shortcuts" card | "Saved Posts" | Republic feed posts. Separate concept, not places |

## Analysis

1. **"My places" is not where saved venues appear.** Saved public venues live in **Wishlists**, so the reported confusion is not the two sharing a label.
2. **They sit next to each other in the user menu.** "Wishlists" (heart) and "My places" (pin) are adjacent. Someone who saved a venue and looks for it under "places" will open "My places" and find only an add-address form. That is the most likely source of the reported confusion. **This is a hypothesis; it has not been reproduced.**
3. **The save action uses two names.** Venues on phones say "Save to **favorites**", while events and the Wishlists page say "**wishlist**". A user who "favorited" a venue has no "Favorites" item to look for. This inconsistency is real and does not need a test to confirm.
4. **The privacy wording is clear.** "Only you see their addresses" and the examples (home, garden, rooftop) explain the private nature well. Nothing here suggests the private/public distinction is at risk.
5. **Capitalisation** is minor. "My places" is sentence case, while its menu neighbours use Title Case ("My Public Passport", "QR Check-In Scanner").

## Proposed comprehension check (needs owner approval)

The roadmap requires owner-approved synthetic participants and no real addresses. It would take 5 participants, about 10 minutes each, on the local preview with seeded accounts:

1. "You saved a venue you liked last week. Find it." *Success:* opens Wishlists. *Watch for:* opens "My places" first.
2. "Add your family's garden as a place you could host an event." *Success:* My places → Add a place.
3. "Who can see the garden's address?" *Success:* "only me".
4. "On your phone, save this venue, then find it again." *Watch for:* looking for "Favorites".
5. "What is the difference between Wishlists and My places?" (open answer)

**Decision rule (from the roadmap):** if participants confuse the two (task 1 or 5), propose a wording change in a separate approved issue. If not, keep the current wording and close WUIX-06 as "no change".

## Recommendation

- **No change to "My places" yet.** Run the check above first.
- **Separate small fix, no test needed:** use one name for saving. Change "Save to favorites" / "Remove from favorites" on venues to the wishlist wording the rest of the app uses. It's a copy-only change in one component and needs its own issue and owner approval.
- No route, API, privacy or saved-items behaviour changes.

## Owner decisions needed

1. Approve the 5-task comprehension check with synthetic participants, or close WUIX-06 now as "no change".
2. Approve a separate issue to unify "favorites" to "wishlist" on the venue heart.

## Simulated comprehension check (2026-12-19)

> **Simulated, not real-user research.** The owner approved this five-task check with five **synthetic** participants (2026-12-19). The participants below are invented personas, not people. Claude walked each persona through the real Web `staging` interface as written in source (menu order, labels, icons, page copy, and what a heart tap shows), and recorded where that persona would most likely go and why. Nothing was observed from a real person, no session was recorded, and no real address was used. The results are **predictions**: use them to choose what to test or change, never as proof that users are or aren't confused.

**Method:** a cognitive walkthrough per persona. Each step uses only the text and icons present on `staging` at `f98bb0ba` (app), checked in source: user menu order "My Public Passport" → "Wishlists" (heart) → "My places" (map pin) → "Trips"; `/user/places` copy; Wishlists empty state "Tap the heart on a venue, event or Foxer to add it to your wishlist"; venue heart accessible name "Save to favorites" / "Remove from favorites" (before app#602). The local preview was not run, so no screenshots were taken.

**Finding from that inspection (fact, not prediction):** tapping a venue heart on the venue card or the phone venue page shows **no text**. The heart fills, and the "Saved to wishlist" toast appears only from the venue page header and after a save that finishes post sign-in. A sighted person is never told where the venue went. A screen-reader user hears "Save to favorites", and no menu item or page has that name.

### Synthetic participants

| ID | Persona (invented) | Device and access |
|---|---|---|
| S1 | First-time Citizen, 24, saved a beach venue from a venue card last week | Phone browser |
| S2 | Frequent Citizen, 41, books venues for company events, has used Wishlists | Desktop |
| S3 | Citizen, 63, low digital confidence, reads labels literally | Phone browser |
| S4 | Citizen, 30, uses a screen reader (VoiceOver) | Phone browser |
| S5 | Citizen, 35, has a backyard garden she wants to host in, English as a second language | Phone browser |

### Predicted results

| Task | S1 | S2 | S3 | S4 | S5 | Summary |
|---|---|---|---|---|---|---|
| 1. Find a venue you saved last week | Wishlists (matches the heart icon) | Wishlists | **My places first** ("venue" read as "place"), sees "You have no places yet", backs out, then Wishlists | **My places first**: heard "favorites" when saving, neither item says that, picks the nearer meaning | Wishlists (thinks of "My places" as her own garden) | 2 of 5 predicted to open My places first; all 5 recover. The My places page doesn't point to Wishlists, so the recovery is by guessing |
| 2. Add your family's garden as a place you could host an event | Pass | Pass | Pass | Pass | Pass | 5 of 5. The page copy names "a garden" as an example |
| 3. Who can see the garden's address? | "Only me" | "Only me", then asks whether guests get it once an event is booked | "Only me" | "Only me" | "Only me", then asks the same as S2 | 5 of 5 answer from "Only you see their addresses". 2 ask what happens once an event is held there; the copy doesn't say |
| 4. On your phone, save this venue, then find it again | Pass by heart icon | n/a (desktop), Pass | Pass by heart icon, after Task 1 | **Fails first try** on `staging`: searches for "Favorites". With app#602 the word matches "Wishlists" | Pass by heart icon | Sighted personas rely on the icon alone (no text feedback). The screen-reader persona is the one the "favorites" wording breaks |
| 5. What is the difference between Wishlists and My places? | Correct | Correct | Partial: "wishlist" read as things to buy | Correct, after Task 4 | Correct | 4 correct, 1 partial |

### Reading the results against the roadmap rule

The roadmap rule says: if participants confuse the two (Task 1 or 5), propose a wording change in a separate approved issue; otherwise keep the wording and close as no change. **Simulated** participants confused them in Task 1 (2 of 5, both recovered) and partly in Task 5 (1 of 5). Because the evidence is simulated, it is not enough on its own to rename "My places".

**Recommendation:**
1. **Keep the "My places" label.** The private-place wording and the garden example worked for every persona (Tasks 2 and 3).
2. **Done separately:** the venue heart now says "wishlist" (app#601, PR app#602, awaiting owner approval). It removes the clearest predicted failure (S4, Task 4).
3. **Proposed, not filed (each needs owner approval as its own issue):**
   - a. Text feedback when a venue heart is tapped ("Saved to wishlist", as the venue page header already does), so the save says where it went.
   - b. One line on the My places page: "Looking for venues you saved? They're in Wishlists", with a link. This covers the S3/S4 dead end in Task 1.
   - c. An owner answer for Task 3: once an event is booked at a private place, who sees its address? Then the page can say so.
4. **Confirm with real people before any rename.** If the owner wants certainty, a real five-person check (same tasks) is the next step. This simulated pass can't replace it.

**WUIX-06 status:** simulated check complete. No code change to "My places". Proposals 3a–3c await an owner decision.

## Owner decisions on the follow-ups (2026-12-19)

1. **Heart feedback approved:** non-intrusive "Saved to wishlist" / "Removed from wishlist" on the venue card and phone venue page hearts. Issue app#603, PR app#604 (not merged).
2. **No prominent Wishlists link inside My places yet.** Instead, both pages describe what they hold, and their navigation stays independent. Done in app#603 / app#604; the My places privacy sentence is unchanged pending item 3.
3. **Address visibility:** the owner proposed a policy; Claude reviewed current API, Web and Mobile behaviour against it. See [the policy proposal](wuix-06-address-visibility-policy.md). Privacy-sensitive changes wait for owner approval.

Earlier: the venue heart wording ("favorites" to "wishlist") merged to `staging` as app#602 (`124ac655`); app#601 closed, Dev – Done. Not deployed.
