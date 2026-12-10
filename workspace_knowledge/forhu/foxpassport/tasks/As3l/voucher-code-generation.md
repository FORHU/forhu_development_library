---
title: Voucher code generation — API rules and findable controls (BUG-17)
status: archived
updated: 2026-12-10
created_by: As3l
updated_by: [Jahz, rmValdez]
owner: As3l
---

# Voucher code generation — API rules and findable controls (BUG-17)

## Status and resume point

- **State:** done (merged into `staging`: `api#234` (2026-11-05), `app#217` (2026-11-05); archived by rmValdez, 2026-12-10)
- **Done so far:** bug checked: generation exists but is hidden behind an unlabelled card click;
  the API doesn't refuse deactivated, expired or auto-apply promotions; the app filters the
  hidden `AUTO-` voucher itself. Plan approved (API computes, app only displays); branches
  created; #134 moved to `In progress`. (As3l, 2026-11-04)
  Parts A and B done and checked against BUG-17's expected behaviors; `/code-reviewer`
  passed with no blockers. PRs opened to `staging` (not merged): API
  https://github.com/FORHU/fox-passport-republic-api/pull/234 (`Closes #160`, part of #159),
  app https://github.com/FORHU/fox-passport-republic-app/pull/217 (`Closes #134`, part of
  api#159, depends on api#234). Both PRs linked in a comment on #159. (Jahz, 2026-11-05)
  Local checks: API `validate`, `validate:rbac`, `build` pass, and the promotion tests pass
  (23/23). `lint` fails on CRLF noise in other files plus 2 prettier errors already on staging
  (`tests/pricing-audit.spec.ts`). `test` has 9 failures in DB and auth suites (no local
  `foxpassportrepublic_test` database), none in promotions. App `validate`, `lint`,
  `type-check`, `test` (609/609) pass; `next build` left to CI.
- **Next steps:**
  1. CI passes on api#234 (Lint, Build & Test; Vercel) and app#217 (Lint, Build & Test).
     Ask the owner to review. Merge the API first.
  2. Browser check as a Venue Foxer and as an Admin: new promotion → 0 codes + hint →
     Manage codes → Generate → count updates; a deactivated promotion shows the reason.
  3. PR #213 follow-up (Part C): remove the frontend venue fallback.
  4. Optional: friendlier Joi message for a blank count in `GENERATE_VOUCHERS_SCHEMA`.
- **Working branches:** library: `docs/foxpassport-workspace` (pull request: none);
  `fox-passport-republic-api`: `fix/voucher-code-generation` (`8b34641`, pushed, PR #234 open,
  awaiting review); `fox-passport-republic-app`: `fix/voucher-code-generation` (`44436460`,
  pushed, PR #217 open, awaiting review).
- **Issues:** `fox-passport-republic-app#134`
  (https://github.com/FORHU/fox-passport-republic-app/issues/134), board status `In progress`;
  `fox-passport-republic-api#160` (https://github.com/FORHU/fox-passport-republic-api/issues/160),
  board status `To-Do` (assigned to eyyannnn; move once they know As3l is taking it); parent
  `fox-passport-republic-api#159` (BUG-17).
- **Blockers and open questions:** waiting on As3l to confirm eyyannnn knows about #160.
- **Last verified:** 2026-12-10

## Objective

Make voucher code generation findable for authorized users, and make the API the only place
that decides which codes are shown, how many there are, and whether more can be generated.
Rule from As3l: the frontend and middleware don't manipulate data.

## Affected repositories

- `fox-passport-republic-api`: visible codes, count, eligibility rule, refusal (#160).
- `fox-passport-republic-app`: display only, plus findable controls (#134).

## Requirements

- **In scope:** the approved plan, Parts A-C
  (`C:\Users\Admin\.claude\plans\pasted-content-id-5832-bug-gentle-whale.md` on As3l's machine;
  summary here).
  - API: hide `AUTO-` vouchers from list and detail responses; `voucherCount`,
    `canGenerateCodes`, `codeGenerationBlockedReason`; refuse generate and import for auto-apply,
    deactivated or expired promotions; `findAutoApplyVoucher` matches `AUTO-` only; audit
    snapshots unchanged.
  - App: no client-side filtering or eligibility decisions; Manage codes button
    (`aria-expanded`); "No codes yet" hint; Edit and Deactivate visible on touch.
- **Out of scope:** merging the two near-identical promotion screens; the promotion form's input
  parsing.

## Acceptance criteria

- New promotion: "0 codes" and the hint → Manage codes → Generate → the count from the API
  updates.
- Deactivated, expired or auto-apply: the API refuses with a reason, and the app shows that
  reason with no controls.
- No `AUTO-` code reaches the app.

## Testing requirements

API: `pnpm validate`, `pnpm validate:rbac`, `pnpm lint`, `pnpm test`, `pnpm build`.
App: `pnpm validate`, `pnpm lint`, `pnpm type-check`, `pnpm test`; `next build` in CI.
Browser check as a Venue Foxer and as an Admin.

## Dependencies and open questions

The app PR depends on the API PR's new fields.

## Implementation notes

Pending.

## QA outcomes

Pending.

## Known limitations

Pending.

## Permanent documentation updated

None yet.
