---
title: Supplier decline on web (reason, note, block the day) Deliverables
status: active
updated: 2026-12-04
created_by: As3l
updated_by: []
---

# Supplier decline on web (reason, note, block the day) Deliverables

## 1. Steps

1. [x] Confirm the web lacks it and the API supports it (see architecture §2) (As3l, 2026-12-04).
2. [x] Branch `feat/supplier-decline-reason` from the latest `origin/staging` (`40f09cb7`) (As3l, 2026-12-04).
3. [x] `reviewLineItem` sends reason and note; label and local-day helpers; `ProviderLineItem.venueId`. (As3l, 2026-12-04)
4. [x] `SupplierDeclineDialog`; wire it into the marketplace requests page with the venue day block. (As3l, 2026-12-04)
5. [x] Booked-event page shows the reason and note on the declined line. (As3l, 2026-12-04)
6. [x] Tests; `pnpm validate`, `pnpm type-check`, ESLint, `pnpm test`, `pnpm build` (As3l, 2026-12-04; see the task record's QA outcomes).
7. [ ] Manual browser check with `pnpm seed:declines` on the API (see §4).
8. [x] Commit, push, and open the PR to `staging`: [app#474](https://github.com/FORHU/fox-passport-republic-app/pull/474) (As3l, 2026-12-04).

## 2. Files

- `src/features/event/api/marketplaceItems.ts`
- `src/shared/lib/eventEdit.ts`, `src/shared/types/eventEdit.ts`
- `src/features/event/components/SupplierDeclineDialog.tsx` (new)
- `src/app/foxer/marketplace-requests/_components/ProviderMarketplaceRequestsClient.tsx`
- `src/features/event/components/booked/BookedSuppliersPanel.tsx`, `NeedsAttentionSection.tsx` (the alert names the reason too)
- Tests next to each, under `__tests__/`

## 3. Acceptance criteria

- [ ] Declining a pending request or a booked line opens "Why can't {name} host this?" with the event name and date.
- [ ] Four reasons; "Closed that day" for a venue, "Not available that day" for gear and services.
- [ ] The note is optional, capped at 300 characters, and required for "Something else".
- [ ] Venue with a date only: "Also block {date} on my calendar", ticked for "Already booked" and "Closed", unticked for the others, and the user can change it.
- [ ] With the box ticked, the day shows as blocked on the venue calendar afterwards.
- [ ] If blocking fails, the decline still stands and the venue is told to block the day from the calendar.
- [ ] The Event Foxer's booked-event page shows the reason and the note on the declined line.

## 4. Manual browser test

**Setup (once)**

1. API: in `active_workspace/fox-passport-republic-api`, run `pnpm seed:declines` (local database, `NODE_ENV=development`; running it again resets the scenario), then `pnpm dev` (port 6002).
2. Web: in `active_workspace/fox-passport-republic-app` on `feat/supplier-decline-reason`, run `pnpm dev` and open http://localhost:6001.
3. Every seeded password is `Password123!`.

**A. The host sees the reasons already seeded** (Erin)

1. Sign in as `decline.erin@example.com` and open `/creator-dashboard`.
2. "Needs your attention" → Erin's Garden Party lists "Paula Provider declined: not available that day.", "Paula Provider declined: already booked that day." and "Vince Venue declined: something else."
3. Click the event to open its Suppliers page:
   - Stage lights: "Not available that day: “Our truck is in for repairs that week.”"
   - DJ set: "Already booked that day".
   - Event photography: "Something else: “A family emergency, so sorry.”"
   - Riverside Hall (still booked): no reason line.
4. Sign out.

**B. Reject a gear request: reason and note rules** (Vince)

1. Sign in as `decline.vince@example.com` and open **Requests** (`/foxer/marketplace-requests`).
2. On *PA speakers (Decline Test)*, Erin's Product Launch, click **Decline**.
3. The title is "Why can't PA speakers (Decline Test) host this?", with the event name and date under it. There are four reasons, with "Not available that day" (not "Closed"), and **no** "Also block" box.
4. Click **Decline** with nothing picked → "Pick a reason."
5. Pick **Something else** and click **Decline** → "Add a note for Something else." Typing only spaces still shows it.
6. Paste more than 300 characters → the box stops at 300 and the counter shows 300/300.
7. Type a short note and click **Decline** → toast "Declined. They've been told." The row shows as declined.

**C. Reject a venue request: the block-day box**

1. On *Garden Terrace (Decline Test)*, Erin's Product Launch, click **Decline**.
2. The dialog shows "Closed that day" and "Also block {date} on my calendar" (unticked).
3. **Already booked** ticks the box, **Doesn't suit** unticks it, and **Closed** ticks it.
4. With **Closed** picked, untick the box, then pick **Already booked** → it stays unticked (your choice is kept).
5. Tick it again and click **Decline**. You get the success toast and no warning.
6. Venues → *Garden Terrace (Decline Test)* → Edit → availability calendar: the Product Launch date is blocked.

**D. Leave a booked event; the host sees why**

1. On Requests, find *Riverside Hall (Decline Test)* for **Erin's Anniversary Dinner** (check the subtitle) and click its red-outlined **Decline**.
2. The text under the form says the host and citizen are told. The button reads **Decline this booking**.
3. Pick **Closed that day**, type the note "Private event that night", leave the box ticked, and click **Decline this booking** → toast "You declined. The host and the citizen were told."
4. Riverside Hall's calendar shows the Anniversary Dinner date blocked.
5. Sign in as Erin → `/creator-dashboard` → "Vince Venue declined: closed that day." → open Anniversary Dinner → the Riverside Hall row shows "Declined this event" and "Closed that day: “Private event that night”".

**E. Blocking the day fails, but the decline stands**

1. As Vince, open DevTools → Network → right-click → **Block request URL** → `*blocked-dates*`.
2. Decline *Riverside Hall* for **Erin's Garden Party** with **Already booked**, with the box ticked.
3. You see the success toast **and** the warning "We couldn't block {date}. Block it from your venue's calendar." The row shows as declined.
4. Unblock the URL in DevTools.

**F. (Optional) The API refuses: the dialog stays open**

1. In DevTools → Network, set the throttling preset to **Offline** and decline any open row → an error toast appears and the dialog stays open with your answers.
2. Go back online and decline again → it goes through.

**Reset:** run `pnpm seed:declines` again.
