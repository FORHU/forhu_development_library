---
title: Applicants can withdraw a pending role application (api#367)
status: archived
updated: 2026-11-26
created_by: Luwijiiiiiiii
updated_by: []
owner: Luwijiiiiiiii
---

# Applicants can withdraw a pending role application (api#367)

## Status and resume point

- **State:** done
- **Done so far:** issue evaluated on `origin/staging` (api `bd51168`). Approach agreed with the user: new `RequestStatus.withdrawn`, `PATCH /role-requests/:id/withdraw`, withdrawable while `pending` or `revision_requested`, 404 for missing or someone else's, 400 for decided; duplicate check widened to both open statuses (extra scope); app and mobile get the Withdraw button. Conflict check: open api#507 edits `common.prisma` far from `RequestStatus` (low risk). Branches created; api#367 moved to `In progress`; deliverables package written (Luwijiiiiiiii, 2026-11-26)
- **Done so far (cont.):** implemented in all three repos with tests; extra scope found while working (same PRs): admin review only decides a still-pending request (withdraw race), app `/kyc` My verification page crashed on an unknown status (status map moved to `requestStatus.ts` with `withdrawn` and a fallback), mobile withdraw controllers check `ref.mounted`, mobile fix-documents screen gets Withdraw. `/code-reviewer` run. CI mirrored (see QA outcomes). Withdraw and "Keep it" checked by the user in the browser. Committed and pushed; PRs to `staging`: api#510 (`Closes #367`), app#442, mobile#531, all mergeable (Luwijiiiiiiii, 2026-11-26)
- **Done so far (cont.):** GitHub CI green on all three PRs; api#367 moved to `Dev - Done` (Luwijiiiiiiii, 2026-11-26)
- **Done so far (cont.):** the owner merged all three PRs into `staging` (api#510 07:02, mobile#531 07:04, app#442 07:11 UTC); api#367 closed (completed) and moved to `Merged at staging` (Luwijiiiiiiii, 2026-11-26)
- **Next steps:** after `staging` reaches `main`, move api#367 to `To QA`.
- **Working branches:** library: `docs/Luwijiiiiiiii-foxpassport-workspace` (pull request: [library#183](https://github.com/FORHU/forhu_development_library/pull/183), CI green, not merged by us); `fox-passport-republic-api`: `fix/367-withdraw-role-application` (from `origin/staging` `bd51168`); `fox-passport-republic-app`: `fix/367-withdraw-role-application` in the normal clone (from `origin/staging` `59181ece`; a temporary worktree was removed on 2026-11-26 and its changes moved back here; app#437's branch `fix/437-service-list-image`, PR #439, is untouched); `fox-passport-republic-mobile`: `fix/367-withdraw-role-application` (from `origin/staging` `da54c8d`). All three pushed (api `1f53957`, app `1d476784`, mobile `9503164`), merged into `staging`; working trees clean.
- **Pull requests:** https://github.com/FORHU/fox-passport-republic-api/pull/510, https://github.com/FORHU/fox-passport-republic-app/pull/442, https://github.com/FORHU/fox-passport-republic-mobile/pull/531
- **PR mode:** `auto` (visibility: `ready`; project README default). Never merge (owner rule).
- **Issues:** `fox-passport-republic-api#367` (https://github.com/FORHU/fox-passport-republic-api/issues/367), closed (merged to staging), board status `Merged at staging`
- **Blockers and open questions:** none
- **Last verified:** 2026-11-26

## Objective

Let an applicant take back their own role application while it is still waiting for an admin, so they can apply again, without the admin having to record a rejection.

## Affected repositories

- `fox-passport-republic-api`: status, endpoint, ownership and state rules, duplicate-application check.
- `fox-passport-republic-app`: Withdraw on the onboarding review card and the resubmit page; admin table "Withdrawn".
- `fox-passport-republic-mobile`: Withdraw on the Become a Foxer sheet and the onboarding review card.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/Luwijiiiiiiii/2026-11-26-withdraw-role-application/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/Luwijiiiiiiii/2026-11-26-withdraw-role-application/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/Luwijiiiiiiii/2026-11-26-withdraw-role-application/diagrams.md)

## Requirements

- **In scope:** see the architecture. Extra scope, same PRs: the duplicate-application check covers `revision_requested`; requests sent back for revision can be withdrawn.
- **Out of scope:** deleting a withdrawn request's uploaded documents; notifying admins individually (the queue refreshes live).

## Acceptance criteria

See [deliverables.md](../../deliverables/Luwijiiiiiiii/2026-11-26-withdraw-role-application/deliverables.md#acceptance-criteria-api367).

## Testing requirements

api: `pnpm validate`, `pnpm validate:rbac`, `pnpm lint`, `pnpm test`, `pnpm build`. app: `pnpm validate`, `pnpm lint`, `pnpm type-check`, `pnpm test`, `pnpm build`. mobile: `flutter gen-l10n`, `dart format`, `flutter analyze`, `flutter test`. Mirror each repo's workflows.

## Dependencies and open questions

- App and mobile depend on the API endpoint reaching `staging`. Their PRs can open together, but the button only works once the API is deployed.

## Implementation notes

See the [architecture](../../deliverables/Luwijiiiiiiii/2026-11-26-withdraw-role-application/architecture.md) and the PR descriptions (api#510, app#442, mobile#531), which list the extra scope for QA.

## QA outcomes

Local CI mirror, 2026-11-26:

- **api:** lint, validate, validate:rbac (173), `tsc --noEmit`: pass. `pnpm build`: pass before the review-race fix; not repeated after it, because it regenerates the Prisma client under the user's running dev server. `pnpm test`: 3256 pass; 4 fail in `better-auth.brute.spec.ts` and `password-policy.spec.ts` under full parallel load (timeouts, rate-limit window). Both files pass alone (36/36), and an earlier full run passed all 239 files. Migration SQL matches `prisma migrate diff` from `staging`.
- **app:** lint, validate, type-check: pass. `pnpm build`: pass before the `/kyc` fix; not repeated, because it would overwrite the running dev server's `.next`. `pnpm test --run`: 1285 pass; 1 local-only failure in `permissions.test.ts` (it compares against the sibling API clone and is skipped in CI).
- **mobile:** gen-l10n, analyze, feature isolation: pass. `dart format`: pass on `lib`, `test` and `tools` (run on `.`, it crashes locally on a long path in the Android `build/` folder). `flutter test`: 1970 pass.
- **Manual (user, web):** withdraw and "Keep it" on the onboarding card both work.
- **GitHub CI:** pass on api#510 (Lint, Build & Test; Vercel), app#442 (Lint, Build & Test) and mobile#531 (build_and_test).

## Known limitations

- A withdrawn application keeps its uploaded documents in private storage, as rejected ones do today.
- App and mobile need the API PR deployed before the Withdraw button works.

## Permanent documentation updated

- Project [`architecture.md`](../../architecture.md) deliverables index.
