---
title: FoxPassport QA resume checkpoint
status: active
updated: 2026-12-23
created_by: rmValdez
updated_by: []
owner: rmValdez
agent: Codex (independent QA only)
---

# FoxPassport QA resume checkpoint

Continue the active FoxPassport full-platform QA task. QA is incomplete.

## Mobile PR QA

- #768 head 990ba0987dbebad39d4a6489c5690a9fe51da345; isolated worktree active_workspace/fox-passport-republic-mobile/active_workspace/_wt-cdx-qa-pr-768; focused spaces/navigation tests 684/684 passed. Emulator verification and complete review remain.
- #769 head e9031036a2c52a49ab6deb8e858ce2e5df5d4b34; isolated worktree active_workspace/fox-passport-republic-mobile/active_workspace/_wt-cdx-qa-pr-769; focused booking/location tests 45/45 passed after flutter gen-l10n. Generated getters are absent before generation; CI runs generation. Generated tracked files were restored. Emulator verification and complete review remain.
- #770 head eec2196688aaf40791742d6cfeaebcde831d28e2; isolated worktree active_workspace/fox-passport-republic-mobile/active_workspace/_wt-cdx-qa-pr-770; focused message/place/navigation tests 53/53 passed after flutter gen-l10n. Generated tracked files were restored. Emulator verification and complete review remain.
- These worktrees have ignored .env.dev pointing to http://10.0.2.2:6002/api/v1 and placeholder .env.prod at https://invalid.example/api/v1. Preserve the original pinned Mobile QA worktree. Codex locks for #768/#769/#770 are active; release only after each review is complete.

## Other verification

- API invitation PDF/private-address HTTP tests: 105/105 passed against isolated foxpassportrepublic_codex_test and Redis DB 0.
- API PR #878 event-chat tests: 10 passed, 1 skipped; PR remains open.
- Web suite: 306 files, 2,209 passed, 1 skipped.
- Live QA runtime: API port 6002 uses foxpassportrepublic_codex_qa and Redis DB 2; Web port 6021. Pixel_7_API_36 emulator is emulator-5554.
- Notification menu is deferred as unverified: authenticated discovery found the control, but attempts timed out.

## Library state and next actions

The library branch was docs/rmValdez-foxpassport-workspace at 63789ff; developer remote ccd865d was 16 commits behind and origin/staging was 63789ff. Do not rewrite refs. Fetch previously failed on Windows .git/FETCH_HEAD permission. Existing dirty QA task/report files remain untouched; do not include them without resolving their ownership. This checkpoint is separate.

1. Complete reviews and Android journeys for #768, #769, #770.
2. Continue remaining live API/Web/Mobile privacy, notification, role, booking, pricing, simulated payment/refund, cancellation, QR/check-in, rewards and parity scenarios using synthetic data and isolated services.
3. Review relevant open PRs, retest changed heads, and leave PRs open.
4. Update the canonical audit/coverage and task records under the Library lock when safe.
5. Keep QA in progress; distinguish verified, blocked and untested scenarios.

Existing screenshots/scripts remain in QA worktrees. No product changes, merges, deployments or production/shared DB use.
