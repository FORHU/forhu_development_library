# Financial pull request review guide for Eyan and Paul

Updated: 2026-12-28. This guide is for human review of the open financial PR stack. The examples are review arithmetic only; production records and policy remain unchanged. API checks and AI review do not replace a person's approval.

> **Check on 2026-12-29:** start with API #926, #931, #932, #933 and #948. Wait with #958, #960, #961 and #968: they still hold the first version of the #966 fix, and get the corrected one from #957 (`90af8f42`) first. Don't merge API #980, App #640 or Mobile #827: the #980 database update fails once the agreement tables (#951) exist.

## Suggested merge order and release bundles

1. **Foundation:** API #926 → #931 → #932 → #933. Release #926 with #932 because replaced-line refunds and payout deductions must agree about the same line and amount. #931 and #933 can follow in this order before later payout work.
2. **Payout and external refund stack:** #948 → #952 → #957 (includes #966) → #958. Keep #957 with #958 where practical; the latter depends on refund/payout state created by the former.
3. **Refund administration:** #949 before #960. #960 also needs #926/#932 behavior. App #637 follows API #949/#960 and #926/#932.
4. **Refund timing and sponsorship:** #950 may follow #933. #961 needs #950 and #960.
5. **Refund review:** #968 follows #961 and should be released together with #957/#960/#961 so payout deductions, actual refund status and late refund review agree.
6. **Cancellation/payment races:** #962 follows #933/#950; #967 follows #962.
7. **Independent listing correction:** #925 can be reviewed/released independently; it changes replacement ranking, not settlement arithmetic.

All 15 API money PRs need a person to review each PR before merge. Reviewers should verify the latest pushed head and CI, not an earlier snapshot. No PR in this stack is approved for merge by this guide.

## Per-PR review checklist

| PR | Main risk | Worked peso example | What to check |
|---|---|---|---|
| API #926 — replaced Supplier refund | A refund could be attributed to the replacement or wrong Supplier line. | A ₱1,000 line is replaced; only ₱250 is eligible to return. The original line and its payout must reflect ₱250, leaving ₱750. | Replacement lineage, original line identity, amount bounds, idempotency, and that unrelated lines/payout allocations remain intact. Release with #932. |
| API #931 — failed refund reservation | A failed refund can be retried twice or remain counted as money returned. | A ₱500 refund fails at Stripe. Retry once; the ledger must not show ₱1,000 returned, and the ₱500 must remain owed until success. | Reservation/claim behavior, concurrent retries, failed retry recovery, Stripe idempotency and ledger state transitions. |
| API #932 — payout deductions (#928/#929) | A refund can deduct a whole payout or deduct the same amount twice. | A ₱2,000 payout has a successful ₱500 refund. Eligible payout becomes ₱1,500; a second unrelated ₱300 allocation remains untouched. | Partial and full refund cases, sent/unsent payout, line attribution, concurrency and preservation of unrelated allocations. Release with #926. |
| API #933 — cancellation/refund lock | Cancellation and a direct refund can race and send money twice. | Two simultaneous ₱1,000 refund paths for one payment must produce no more than ₱1,000 total. | Lock scope/order, duplicate request behavior, rollback/retry and no deadlock or second Stripe refund. |
| API #948 — send payout once | A retry or concurrent worker can create a duplicate Stripe transfer. | A ₱4,000 payable amount should correspond to one ₱4,000 transfer, even after a timeout and retry. | Stable idempotency key, persisted transfer ID, retry after ambiguous response, and concurrent senders. |
| API #952 — investor net share | Refund burden may be assigned to the wrong party or investor share calculated on gross revenue. | ₱10,000 gross revenue less a ₱2,000 refund leaves ₱8,000 net; at 30%, investor share is ₱2,400. | Net basis, rounding, multiple investors, refund timing, and that supplier/platform amounts remain consistent. |
| API #957 — external/partial refunds (#938/#955; includes #966) | A Stripe Dashboard refund or transfer reversal may be missed, attributed to the wrong line, or counted twice. | A ₱1,000 customer refund and matching ₱1,000 transfer reversal represent one ₱1,000 refund event for allocation purposes, not ₱2,000. | Dashboard refund discovery, webhook replay, Supplier's share, matching reversal, partial amounts, unknown transfers and reconciliation visibility. Keep with #958 and review #966 specifically. |
| API #958 — missing payouts (#954) | A completed booking can lose payout records after a stop/retry, or create duplicate payouts. | A completed ₱3,000 booking stopped during processing should still have exactly its eligible ₱3,000 payout record after recovery. | Recovery after stop, source booking/line links, exact-once creation, payout currency and interaction with refunds. |
| API #949 — retire manual refund endpoints | A database-only refund record could be mistaken for money actually returned. | Recording ₱700 by hand must not make the customer appear refunded when Stripe sent ₱0. | Legacy endpoint behavior, route removal/authorization, client compatibility and Stripe-backed path. Must precede #960. |
| API #960 — admin booking refund (#939) | An admin could refund the wrong booking/line, exceed collected funds, or retry into a duplicate refund. | Of ₱2,500 collected, an authorized ₱600 refund to one named target leaves at most ₱1,900 eligible; retry with the same key returns the same operation. | Amount ceiling, target/line validation, reason and audit record, Stripe idempotency, same-key retry, authorization and payout consequence. Needs #949 and #926/#932. |
| API #950 — refund timing (#935/#936) | A cheaper replacement or interrupted cancellation can overstate the refund. | Original ₱2,000, replacement ₱1,500: the difference is ₱500, not ₱2,000. | Refund computed under the same locks as changes, retry after partial completion, booking state and no over-refund. |
| API #961 — sponsorship cancellation (#956) | Cancellation may refund unpaid money or fail to finish after a partial stop. | Sponsorship total ₱1,000, only ₱750 collected: refund ceiling is ₱750, leaving ₱250 never collected. | Captured amount source, partial and failed payment states, safe retry, cancellation completion and audit history. Needs #950/#960. |
| API #968 — refund review (#965) | Pending/failed requests may be treated as money that reached a client, reducing a later valid refund or payout incorrectly. | ₱2,000 collected; a ₱500 refund failed. Eligible collected balance remains ₱2,000. Once the ₱500 succeeds, it becomes ₱1,500. | Stripe success evidence, failed/pending states, webhook replay, historical rows, payout deductions and no automatic corrections. Needs #961 and should ship with #957/#960/#961. |
| API #962 — payment during cancellation (#953) | A payment arriving during cancellation could be retained with no booking or refunded twice. | A ₱1,200 payment lands as cancellation starts. It must either be refused or produce one ₱1,200 refund, never both paths. | Transaction boundary, late webhook, provider failure/retry, booking state and exactly-once refund. |
| API #967 — late payment (#964) | A charge arriving after cancellation may remain captured or trigger duplicate refunds. | A ₱900 late charge against an already-cancelled booking must be returned once, with replay leaving the total at ₱900. | Late webhook and retry, Stripe refund idempotency, ledger/audit state, race with #962 and no valid unrelated payment changed. |
| API #925 — replacement search ranking (#921) | Search cap can hide a valid better replacement or pick an unintended one. | If the best match is ranked 101st, the result must still consider it instead of silently choosing a worse first-100 option. | Full candidate ranking, stable tie-breaking, pagination/limit, performance and no settlement amount changes. |

## Related application PRs

| PR | Risk and peso example | What to check |
|---|---|---|
| API #976 — read-only reconciliation (#940) | A ₱500 discrepancy must be reported with identifiers and evidence; running the report must change ₱0. | Read-only transaction, expected database guard, no Stripe writes or financial corrections, repeatability and safe IDs/amounts only. |
| App #637 — admin refund screens | UI could invite duplicate or misdirected refunds. For a ₱600 refund, an ambiguous retry must reuse its idempotency key and never send another refund. | API contract, permission boundary, target/line/reason display, confirmation, pending vs failed dispute actions, retry key stability and that dashboard-refund assignment does not issue a refund. |
| App #636 and Mobile #818 — payout display | A UI could add/subtract the wrong amount or present client arithmetic as authoritative. A ₱2,000 payout less a ₱500 reversal displays ₱1,500. | API-provided totals, currency/rounding, empty/error states, role privacy and Web/Mobile parity. |
| App #638 — admin agreement screens | Admin could publish or act on the wrong role/person or sign their own agreement. A ₱10,000 transaction at 10% displays a ₱1,000 commission exactly as API terms say. | Admin/company capacity, role/person labels, template version, permissions, confirmation, history and exact API values. |
| App #639 — Foxer agreement acceptance; API #969 | Foxer could accept content other than the version whose hash is sent. A ₱10,000 booking and 10% example should show the versioned ₱1,000 term and matching content hash. | Role variants for Event, Venue, Provider and Investor; readable labels and percentage signs; stale-hash conflict reload; decline reason; signed PDF route and version. Do not decide unresolved contract terms. |
| Mobile #822 — agreement notification link | Notice could open the wrong/private agreement. | Signed-in ownership, URL handling, mark-as-read, web fallback and failure behavior. |

## Human review status

AI review is only a defect-finding aid. Each of the 15 API money PRs still needs a human reviewer. The API #940 report is read-only and does not apply corrections. App payout verification through real Stripe is blocked because the test account has no peso balance; do not count it as passed.
