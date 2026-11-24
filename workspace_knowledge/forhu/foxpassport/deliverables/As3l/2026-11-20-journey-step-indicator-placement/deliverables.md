---
title: Journey card step indicator moved off the photo (app#377) — deliverables
status: active
updated: 2026-11-20
created_by: As3l
updated_by: []
---

# Journey card step indicator moved off the photo (app#377) — deliverables

1. **Step row:** in `JourneyHero.tsx`, remove the absolute `Step N of 5` pill from the photo. Add a header row as the card's first child with the label and a five-segment progress bar. Use the body's `px-5` gutter so the row lines up with the text below it. Done.
2. **Photo height:** shrink the photo by the row's height (`h-[calc(22svh-2.25rem)] max-h-49 min-h-36`). Done.
3. **Card estimate:** update `pinPad` to count the row and the new photo bounds. Done.
4. **Verification:**
   - `pnpm type-check` and `pnpm lint` on the file: passed.
   - No landing tests exist (`vitest run src/features/landing` finds none).
   - `pnpm validate`, `pnpm build` and the full `pnpm test` were skipped: the change is localized to one component's markup.
   - Browser check with Playwright against the dev server: light and dark themes at 1440×900, 1366×768, 768×1024, 375×667 and 390×844. Done.
5. **Delivery:** PR to app `staging`, linked to #377 (PR mode `auto`).

## Acceptance criteria

- [x] The step indicator is outside the photo, in its own row at the top of the card.
- [x] It reads as process progress (label plus five step segments), not as a carousel control. The carousel controls are the only overlay at the photo's top.
- [x] Spacing and alignment: the row uses the body's 20px gutter, and a hairline border separates it from the photo.
- [x] Responsive: no horizontal overflow at any tested size. The row stays below the site header on phones. Two-line titles still clear the carousel controls on a 375×667 phone.
- [x] Light and dark themes are both legible.
