---
title: RR-8 Admin settings endpoints and audit log Deliverables & Execution Plan
status: active
updated: 2026-11-16
created_by: eyyannnn
updated_by: []
---

# RR-8: deliverables and plan

Built in slices, one PR each, in this order.

- [x] **Slice A: foundation.** (built 2026-11-16, uncommitted; redemption rules and abuse controls not added: nothing reads them yet) `rewards:manage` permission; `RewardSetting` table and typed registry; GET and PUT settings endpoints with audit; move the Paws prior, leaderboard minimum, daily login cap and step to read the setting with the env default as fallback.
- [x] **Slice B: content.** (built 2026-11-16, PR api#373, stacked on #370) Admin CRUD for `RewardRule`, `Milestone` and tiers, `Challenge`, `CoinReward`, each audited, with a history route.
- [ ] **Slice C: admin actions.** Freeze and unfreeze (schema, earn and redeem enforcement), mark booking or referral as fraud with reversal, both audited. Confirm there is still no endpoint that edits a balance.
- [ ] **Slice D: reports.** The four reports in the issue.
- [ ] **Slice E: referral settings.** Referral amounts and cap, once api#352 is merged.
- [ ] **Delivery.** Each slice: `pnpm validate`, `validate:rbac`, `lint`, `test`, `build`; PR to `staging`; ask the owner before merge.

## Acceptance (from the issue)

- [ ] Every setting in spec section 8 can be changed through the API by an admin, and by no one else.
- [ ] Each change appears in the audit log with before and after values.
- [ ] There is no way to add or edit a balance directly.
- [ ] `pnpm validate`, `validate:rbac`, `lint`, `test` and `build` pass.
