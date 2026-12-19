---
title: WUIX-06 "My places" vs saved public places: research
status: proposed   # research only; no code, no issue filed; awaiting owner decision on the comprehension check
created_by: rmValdez
updated_by: []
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
