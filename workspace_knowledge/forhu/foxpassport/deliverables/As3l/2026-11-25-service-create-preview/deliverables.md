---
title: Preview during service creation — deliverables
status: active
created_by: As3l
updated_by: []
updated: 2026-11-25
---

# Preview during service creation — deliverables

1. [x] Create `feat/service-create-preview` from `origin/staging` in the app. Link #405 and move it to In progress.
2. [x] Move the public summary card into `ServiceListingSummaryCard` and use it in `ServiceBookingClient`.
3. [x] Build `ServicePreviewModal`: dialog, Esc and "Back to editing", placeholders, responsive grid.
4. [x] Add the `onPreview` prop to `ListingStatusPanel`.
5. [x] Wire the create page: preview state, cancellation-policy name, city and country.
6. [x] Wire `ServiceEditClient` the same way.
7. [x] Tests:
   - `ServicePreviewModal`
   - `ListingStatusPanel` `onPreview`
8. [x] Run the checks: `pnpm validate`, `pnpm lint`, `pnpm type-check`, `pnpm test`, `pnpm build`. Build is blocked by the Next.js advisory gate, and one test is a pre-existing failure; see the task's QA outcomes.
9. [ ] Browser check:
   - create, preview, close, edit, preview again
   - mobile width
   - `?type=performer`
   - the public booking page looks the same
10. [x] `/code-reviewer` passed. Opened PR #434 to `staging` (closes #405).

## Acceptance criteria (#405)

- [ ] Preview is enabled during service creation.
- [ ] It shows the entered title, image, price, description and other details.
- [ ] It reflects the current inputs and updates after changes.
- [ ] Closing it returns to the studio without losing progress.
- [ ] The layout matches the published service page.
- [ ] It works at mobile and desktop widths.
