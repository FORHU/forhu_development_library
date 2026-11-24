---
title: Years of Experience keeps what was typed (app#327) — deliverables
status: active
updated: 2026-11-19
created_by: As3l
updated_by: []
---

# Years of Experience keeps what was typed (app#327) — deliverables

1. **Helper:** `src/features/role-application/utils/yearsOfExperience.ts` with `WHOLE_YEARS_MESSAGE`, `yearsOfExperienceError` and `toYearsOfExperience`.
2. **Field:** an optional `error` prop on `IconField` (message under the input, `aria-invalid`, `aria-describedby`).
3. **Provider:**
   - Store the value as typed and drop `pattern`.
   - Show the inline error.
   - The Offerings step `validate` checks experience first.
   - Submit sends `toYearsOfExperience`.
4. **Organizer:** the same changes. The About-you step `validate` checks experience first.
5. **Event Foxer:** the same changes in `HostApplicationClient.tsx`. The payload is unchanged.
6. **Tests:** `src/features/role-application/utils/__tests__/yearsOfExperience.test.ts`.
7. **Verification:**
   - Run `pnpm type-check`, `pnpm lint` and `pnpm test` (uppercase `C:\` cwd).
   - `pnpm validate` / `pnpm build` are skipped, because the change stays inside one feature. Record the reason.
   - Run `/code-reviewer`.
8. **Delivery:** PR to `staging` with `Closes #327` (PR mode `auto`). Then a browser check on the three forms.

## Acceptance criteria

- [ ] Typing or pasting `2.5` keeps `2.5` in the field and shows "Enter whole years (0–100)". It never becomes `25`.
- [ ] Next and Submit are blocked while the value is invalid, with the same message.
- [ ] `0` to `100` are accepted and sent as numbers (Provider, Organizer). An empty optional field sends nothing.
- [ ] `101`, `-1` and letters show the message. They aren't silently changed.
- [ ] All three forms behave the same: Provider, Organizer and Event Foxer.
