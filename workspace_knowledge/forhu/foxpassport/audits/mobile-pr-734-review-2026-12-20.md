---
title: Independent review of Mobile PR #734 (Citizen cancels a gear or service booking)
status: active
updated: 2026-12-20
created_by: rmValdez
updated_by: [rmValdez]
---

# Independent review: Mobile PR #734

**Verdict: changes requested. Not ready to merge.** Seven findings to fix (one fails CI), then a second review of the new commit. Reviewed by Claude, read-only; Codex owns the fixes.

## Update after the review (2026-12-20)

- The owner merged #734 into `staging` by accident at `cf2d815b` (merge `8a929f9f`), before the fixes. `staging` CI then failed on F5.
- **F5 is fixed:** [PR #735](https://github.com/FORHU/fox-passport-republic-mobile/pull/735) (`6bd3d887`, Codex's commit) passed every CI step, including feature isolation and the full tests, and was merged with owner approval (`ac02e1b6`).
- **F1 to F4, F6 and F7 are fixed in [PR #736](https://github.com/FORHU/fox-passport-republic-mobile/pull/736)** (`685d12e3`), written by Claude after taking over from Codex. Merged with owner approval (`51ccb90e`); every `staging` CI step passed and #732 is closed.
- [PR #709](https://github.com/FORHU/fox-passport-republic-mobile/pull/709) (`staging` to `main`) stays on hold by owner instruction; a merge to `main` starts the Android release.

The rest of this page describes `cf2d815b` as reviewed.

## What was inspected

```text
Source:  FORHU/fox-passport-republic-mobile feat/item-booking-citizen-cancel @ cf2d815b16c4f0366a8199fe15aab69557790c8c
Base:    FORHU/fox-passport-republic-mobile staging @ 71ec3d92b5432d239fc3cabea7f4398197ea983b
Source:  FORHU/fox-passport-republic-api staging @ fd2b5b73ba6802eb27713ff9c07e5830e63ebc0e
Fetched: 2026-12-20, both remotes reachable
Local-only differences: none used
```

Checks ran in a separate export of `cf2d815b`, not in Codex's worktree, on local Flutter 3.44.9 (CI pins 3.47.7).

## Findings

F1 to F4 were each reproduced. F2 to F4 are widget or request tests that assert the correct behaviour and fail on `cf2d815b`.

| # | Severity | Finding | Where |
|---|---|---|---|
| F1 | Medium | **An existing test was deleted.** "The citizen says the gear arrived, or reports a problem" is gone, so nothing tests `confirmArrival`, `reportProblem` or their buttons any more. Restore it. | `test/features/tickets/item_booking_pass_test.dart:99` (on `staging`: lines 85-106) |
| F2 | Medium | **The cancel request is resent automatically.** The shared retry sends a `DELETE` again after a timeout (10 seconds; the API calls Stripe before answering). If the first request worked, the second gets 400, so the person sees "Booking cannot be cancelled at this stage" for a booking that was cancelled, and the refund result is lost. Reproduced: 2 sends. No double refund: the API changes the status atomically. Turn retry off for this call, and after a lost answer use the reloaded booking. | `lib/shared/item_bookings/item_bookings_repository.dart:98`; `lib/core/services/api_service.dart:58` |
| F3 | Medium | **Cancel is offered again after success.** `_cancelling` is reset before the reloaded booking arrives, so the page shows "Confirmed" with an active Cancel button until then. Breaks requirement 9 ("never offers Cancel again"). Keep it off once the API says `cancelled`. | `lib/features/tickets/presentation/pages/item_booking_detail_page.dart:167,190` |
| F4 | Medium | **A failed refund is easy to miss.** It appears only in a 3-second message, and not at all if the page was closed. The API sends no notification for a failed refund, so the person may never know. Capture the overlay before the request and use `showTopToastIn`; also show the refund state on the cancelled booking (`GET` already returns `refunds`). The text also says "Contact support", where #732 asks to say it will be followed up. | Same file `:168-181`; `lib/l10n/app_en.arb:4088` |
| F5 | Low, **blocks CI** | `unnecessary_unawaited`. Feature isolation and tests were skipped on CI because of it. Local 3.44.9 asks for the opposite (`unawaited_futures`) once it is removed, so check with 3.47.7 or rely on CI. | `test/features/tickets/item_booking_pass_test.dart:373` |
| F6 | Low | **Unrelated formatting** (requirement 11): `_Note`, `_ReasonDialog`, the `fromJson` signature, and re-wrapped existing tests. | `item_booking_detail_page.dart:410,530`; `lib/shared/item_bookings/item_booking_record.dart:25`; `item_booking_pass_test.dart` |
| F7 | Low | **Wording when there is no refund record.** "Refund details are not available yet" suggests one is coming. The API returns `null` when no card payment was taken, such as an unpaid booking, and nothing follows. Drop "yet" or say only that the booking is cancelled. | `lib/l10n/app_en.arb:4090` |

## Recommendations (not defects)

- Sort the rules by hours, longest first. The API does not order them, so they can be listed out of order.
- Disable "arrived" and "report a problem" while a cancellation is being sent.
- Add tests for: the saved-terms-missing case with listing rules in the dialog, the event ticket providers refreshing, a service booking in the dialog, and a real second tap (the current test only checks that the button is disabled).
- Upgrade Codex's local Flutter to 3.47.7. The version gap explains 24 local lints against 1 on CI; all 24 are in files this PR does not touch.

## The twelve requirements

The PR description lists a different set of twelve; this table uses the owner's.

| # | Requirement | Result |
|---|---|---|
| 1 | In sync with `staging` | Met (based on `71ec3d92`, the current head) |
| 2 | Localizations regenerated | Met (regenerated output is identical) |
| 3 | Dialog text and tests match | Met |
| 4 | Booking-time policy, listing only when absent | Met; same rule as the API's `agreedPolicy` |
| 5 | Absent and explicit no-policy told apart | Met; both match the API's `computeRefund` |
| 6 | Neutral wording for a null refund | Partly (F7) |
| 7 | Refresh after the page closes | Met for the item list; event ticket refresh is in the code but untested |
| 8 | No duplicate submissions | Partly: second tap blocked, automatic resend not (F2) |
| 9 | Cancellation and refund independent, failure shown, no second Cancel | Partly (F3, F4) |
| 10 | Required tests | Present, with gaps (F2, F3); an existing test was removed (F1) |
| 11 | No unrelated formatting | Not met (F6) |
| 12 | All checks pass | Not met: CI fails (F5) |

Security: no problem found. The API lets only the person who booked cancel, whatever the app shows, and the app never calculates a refund.

## Check results

| Check | Result |
|---|---|
| Formatting, feature isolation | Pass (local) |
| Full test suite | 2,692 passed (local, 3.44.9); **not yet run on CI** |
| Analysis | 24 informational lints locally, none in changed files; **1 on CI (F5)** |
| CI run [50524206519](https://github.com/FORHU/fox-passport-republic-mobile/actions/runs/50524206519) | Failed at analysis |

## Next

1. Codex fixes F1 to F7 on the PR branch and reports the new commit.
2. Claude reviews the new commit; CI must pass in full.
3. The owner decides on the merge. api#840 stays queued until then.
