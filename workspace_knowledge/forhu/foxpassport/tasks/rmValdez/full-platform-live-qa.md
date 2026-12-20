---
title: FoxPassport full-platform independent live QA
status: in progress
updated: 2026-12-21
created_by: rmValdez
updated_by: []
owner: rmValdez
agent: Codex (independent QA only; Claude owns implementation)
---

# FoxPassport full-platform independent live QA

## Status and resume point

- **State:** in progress; combined verdict PENDING â€” PARTIALLY VERIFIED.
- **Done so far:** Exact revisions and isolated synthetic runtime established; Private Place and invitation privacy/claim/revocation journeys; package, service and gear pricing discrepancies reproduced and quote fixes retested on local open PR snapshots; unpaid cancellation and availability restoration; Republic post/comment/delete; Citizen Passport, wallet, achievements, badges, leaderboard and Match Status read-only views. (rmValdez, 2026-12-21; Codex execution)
- **Next steps:** 1. Retry notification-center navigation with a stable visible control. 2. Inspect invitation export/download routes for private-address leakage using separate authorized and unauthorized accounts. 3. Continue Mobile invitation, ticket and QR/check-in journeys on the existing emulator. 4. Continue remaining safe booking, provider, investor, administration and community flows. 5. Revisit Stripe, Mapbox and document-storage blockers only with authorized isolated configuration. 6. Consolidate the coverage matrix, findings and final verdict; keep the task open until executable scenarios are covered and blockers recorded.
- **Working branches:** library docs/rmValdez-foxpassport-workspace, current checkpoint branch, no PR. API QA worktree active_workspace/fox-passport-republic-api/active_workspace/_wt-cdx-qa-api-841 at 34f465141482d0cbd0aac30c297778423d03a35d, detached; 7 untracked QA artifacts and no tracked implementation changes. Web QA worktree active_workspace/fox-passport-republic-app/active_workspace/_wt-cdx-qa-web-606 at 33eb0d5dcb54d19821c00a51666b780fb82815d0, detached; 152 untracked QA artifacts and no tracked implementation changes. Mobile QA worktree active_workspace/fox-passport-republic-mobile/active_workspace/_wt-cdx-qa-mobile-737 at 0c9b714418463d75b54c7b4496992abbe4c5ed50, detached; 33 untracked QA artifacts and no tracked implementation changes. Preserve all QA artifacts.
- **PR mode:** manual; independent QA only, no Codex code PR.
- **Issues:** none linked; owner-directed cross-platform QA assignment.
- **Blockers and open questions:** unusable Stripe sandbox and missing Web publishable key/Stripe CLI block payment, webhook and paid-refund tests. Missing Mapbox token blocks Place creation and complete match flow. Missing S3 configuration blocks confidential-document workflow. Notification-center navigation stalled in headless browser; no application defect established. Several full booking and financial journeys remain incomplete.
- **Protocol note:** One git pull --ff-only was run outside the Library lock during the previous resume. It reported already up to date and did not change branch content; this was a process error. Later Library writes used the fail-closed lock. Do not repeat an unlocked sync.
- **Last verified:** 2026-12-21.

## Objective

Independently verify FoxPassport business flows across exact local API, Web and Mobile revisions using synthetic accounts and isolated runtime data. Record UI, API, database and test evidence; distinguish confirmed defects from risks and blockers. Claude owns product implementation and remediation.

## Affected repositories

- fox-passport-republic-api: API #841 security, booking and pricing review.
- fox-passport-republic-app: Web #606 live UI and integration review.
- fox-passport-republic-mobile: Mobile #737 emulator and integration review.

## Deliverables & Architecture Reference

- Architecture: [QA boundaries](../../deliverables/rmValdez/2026-12-21-full-platform-live-qa/architecture.md)
- Execution plan: [Coverage plan](../../deliverables/rmValdez/2026-12-21-full-platform-live-qa/deliverables.md)
- Visual guide: [QA journey](../../deliverables/rmValdez/2026-12-21-full-platform-live-qa/diagrams.md)
- Evidence: [Full-platform QA report](../../audits/full-platform-live-qa-2026-12-21.md)

## Acceptance criteria and limits

Every executable scenario has a status and exact revision evidence. Blocked/not-tested scenarios remain explicit. Confirmed defects include reproducible evidence. No implementation, business-rule change, real transaction, production/shared DB write, merge or deployment is in scope. UI smoke is not a complete journey, and open-PR results are not staging verification.

## QA outcomes

Private Place and invitation authorization have positive/negative live evidence; one documented isolated booking fixture is not checkout evidence. Original Web pricing discrepancies were reproduced and exact API #852/Web #616 quote comparisons passed for tested package/service/gear cases; no booking or payment was submitted on those PR snapshots. Republic post/comment/delete returned 201/201/200 and DB confirmed cleanup. Passport, wallet, achievements, badges, leaderboard and Match Status read-only views passed. Targeted private-place suite was previously recorded 103/103; API quote integration 17 passed; Web quote tests 10 passed. Full API/Web/Mobile suites are not claimed as passed. Payment, paid refund, successful check-in, investor financial, full match quote, document workflow and many booking fulfillment scenarios remain pending or blocked.

## Testing requirements

Use live UI for live-app claims; inspect API and isolated DB state where relevant. Use synthetic accounts and Codex QA runtime only. Do not call payment providers or submit financial mutations without usable approved sandbox credentials.

## Dependencies

Working Stripe sandbox and Web key; QA Mapbox token; isolated S3-compatible storage. Owner pricing decisions B1â€“B9 remain pending; QA approves no business rule.

## Permanent documentation

- [Canonical audit report](../../audits/full-platform-live-qa-2026-12-21.md)
- [QA deliverable package](../../deliverables/rmValdez/2026-12-21-full-platform-live-qa/)
