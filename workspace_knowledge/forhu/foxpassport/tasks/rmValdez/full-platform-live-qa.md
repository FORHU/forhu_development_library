---
title: FoxPassport full-platform independent live QA
status: in progress
updated: 2026-12-21
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
agent: Codex (independent QA only; Claude owns implementation)
---

# FoxPassport full-platform independent live QA

## Status and resume point

- **State:** in progress; combined verdict PENDING â€” PARTIALLY VERIFIED.
- **Done so far:** Exact revisions and isolated synthetic runtime established; Private Place and invitation privacy/claim/revocation journeys; package, service and gear pricing discrepancies reproduced and quote fixes retested on local open PR snapshots; unpaid cancellation and availability restoration; Republic post/comment/delete; Citizen Passport, wallet, achievements, badges, leaderboard and Match Status read-only views. (rmValdez, 2026-12-21; Codex execution)
- **Next steps:** 1. On the original development PC, restore/check the three pinned QA worktrees and isolated runtime listed in the machine-transfer section of the audit. 2. Retry notification-center navigation with a stable visible browser control. 3. Inspect invitation export/download routes for private-address leakage with separate authorized and unauthorized accounts. 4. Continue Mobile invitation, ticket and QR/check-in journeys. 5. Continue safe cross-role booking/provider/investor/admin/community flows, preserving blockers. 6. Update the coverage matrix; keep QA in progress.
- **Working branches:** Library `docs/rmValdez-foxpassport-workspace`, HEAD `c472010`, one commit ahead of origin after sync; no QA PR. On this transfer machine, the recorded API/Web/Mobile QA worktrees are absent; repository clones are on unrelated branches `fix/draft-no-price` (`089cff1`), `fix/clear-location-filter` (`dbf4d1f`), and `fix/place-delete-removes-unused` (`859adf7`). Preserve and do not repurpose those clones. Exact QA worktree paths and SHAs are in the audit machine-transfer checkpoint.
- **PR mode:** manual; independent QA only, no Codex code PR.
- **Issues:** none linked; owner-directed cross-platform QA assignment.
- **Blockers and open questions:** On this machine, local QA Web/API ports 6021/6002 are not listening and `adb` has no connected device; the Dev homepage and `/api/health` responded 200 but their deployed revision is unverified and they are not a substitute for isolated authenticated QA. Stripe test configuration blocks payment, webhook and paid-refund tests. Mapbox blocks Place creation/full match flow. Isolated object storage blocks confidential-document tests. Notification-center navigation stalled in the recorded headless browser; no application defect established. Several full booking/financial journeys remain incomplete.
- **Protocol note:** One git pull --ff-only was run outside the Library lock during the previous resume. It reported already up to date and did not change branch content; this was a process error. Later Library writes used the fail-closed lock. Do not repeat an unlocked sync.
- **Last verified:** 2026-12-21 (existing live QA evidence); machine-transfer environment checks 2026-12-21.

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
