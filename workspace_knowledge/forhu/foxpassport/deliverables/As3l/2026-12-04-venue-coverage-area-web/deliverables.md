---
title: Venue coverage area on the web Deliverables
status: active
updated: 2026-12-04
created_by: As3l
updated_by: []
---

# Venue coverage area on the web Deliverables

## 1. Steps

1. [x] Confirm the web doesn't have it and the API supports it; see architecture §2 (As3l, 2026-12-04).
2. [x] Create branch `feat/venue-coverage-area-web` from the latest `origin/staging` (`40f09cb7`) (As3l, 2026-12-04).
3. [x] Add the labels and hints for the six areas, and the `CoverageAreaPicker` component.
4. [x] Add coverage area to the store; wire the picker into the create and edit forms.
5. [x] Create sends it; edit loads and sends it, with `null` when cleared.
6. [x] Show the "Serves" row on the public venue page (`detail/VenueCoverage.tsx`) (As3l, 2026-12-04).
7. [x] Tests; run `pnpm validate`, `pnpm type-check`, ESLint, `pnpm test` and `pnpm build` (As3l, 2026-12-04; see the task record's QA outcomes).
8. [ ] Manual browser check (see §4).
9. [x] Commit, push, and open the PR to `staging`: [app#477](https://github.com/FORHU/fox-passport-republic-app/pull/477) (As3l, 2026-12-04).

## 2. Files

- `src/features/venue/data/venueBuilderData.ts`
- `src/features/venue/components/venue-builder/CoverageAreaPicker.tsx` (new), `VenueDetailsForm.tsx`, `index.ts`
- `src/features/venue/store/useVenueBuilderStore.ts`
- `src/features/venue/hooks/useVenueBuilder.ts`, `useHostVenueEdit.ts`
- `src/features/venue/components/VenueCreationClient.tsx`, `src/app/creator-dashboard/venues/[id]/edit/_components/VenueEditClient.tsx`
- `src/features/venue/types/venue.ts`, `src/features/venue/hooks/useVenuesByCategory.ts`
- `src/features/venue/components/VenueDetailClient.tsx`, `detail/VenueCoverage.tsx` (new), `detail/index.ts`
- Tests in each folder's `__tests__/`

## 3. Acceptance criteria

- [ ] The create and edit forms show six options, from smallest to largest area. Each option shows its label and hint, with the same wording as mobile.
- [ ] Only one option can be picked. The keyboard works: Tab reaches the group, and arrow keys move the choice.
- [ ] The field is optional. Clear removes the choice, and publishing does not need it.
- [ ] Create sends `coverageArea`. Edit shows the saved choice and saves changes, including clearing it.
- [ ] The public venue page shows "Serves: {label}" with the hint, and nothing when no area is set.
- [ ] A venue that has a drawn boundary keeps it after an edit, and it still shows on `/venues/map`.

## 4. Manual browser test

### Before you start

1. In `active_workspace/fox-passport-republic-app`, check you are on `feat/venue-coverage-area-web`.
2. Run `pnpm dev`, then open http://localhost:6001.
   - The app uses the API set in `.env` (`NEXT_PUBLIC_API_URL`). That API must have api#535, which both `staging` and `main` do.
   - If you use the local API clone, run it on `staging` or newer.
3. Sign in as a **Venue Foxer** (an account that can create venues).

### A. New venue

1. Go to **http://localhost:6001/venue-foxer/create-venue**.
2. Fill in the required fields: name, type, capacity and location.
3. Scroll to **Coverage area**, under the location map preview. Check that:
   - six cards show in this order: Local, Municipal, City-wide, Province-wide, National, International;
   - each card has a short line under it, for example "Throughout the city.";
   - nothing is picked yet, and no **Clear** link is showing.
4. Click **City-wide**. It turns green with a check mark, and **Clear** appears.
5. Click **National**. Only National is picked now.
6. Click **Clear**. Nothing is picked.
7. Pick **City-wide** again and click **Save Draft**. You get a "Draft saved" message.

### B. Edit the venue

1. Go to **http://localhost:6001/creator-dashboard/venues** and click **Edit** on the venue you just saved.
2. **City-wide** is already picked.
3. Pick **National** and save.
4. Reload the edit page. **National** is still picked.

### C. Public venue page

1. Open **http://localhost:6001/venues/<venue id>**. The id is in the edit page address.
   - A draft might not be public. If so, use an approved venue, or ask an admin to approve this one.
2. Under the venue highlights, near "Up to N guests", you see **Serves: National** with "Throughout the country." under it.
   - The page can take up to a minute to update after a save, so reload if it hasn't changed.

### D. Clearing it

1. On the edit page, click **Clear** and save.
2. Reload the edit page. Nothing is picked.
3. On the public page, the **Serves** line is gone.

### E. Keyboard only

1. On the edit page, press **Tab** until a coverage card has a focus ring.
2. Press **→** and **←**. The choice moves from card to card.
   - At the last card, **→** wraps to the first.
3. Press **Home** to pick Local, and **End** to pick International.

### F. Phone-sized screen

1. Open the browser dev tools and switch to a phone size, for example 375 px wide.
2. The cards show in **2 columns** with no text cut off. On a wide screen they show in 3 columns.

### G. Older venues still work

1. Open a venue made **before** this change, ideally one drawn on the web with a shape.
2. On its edit page, nothing is picked under Coverage area. Save it without changing anything.
3. The save works. The venue's shape still shows on **http://localhost:6001/venues/map** and on its public page.

### H. Same as mobile (optional)

1. Open the venue on the phone app. It shows the same area you picked on the web.
2. Pick a different area on the phone, then reload the web edit page. The web shows the phone's choice.

### What to record

In the task record's **QA outcomes**, mark each of A–H as **pass** or **fail**. For any fail, say what you saw, and add a screenshot if you can.
