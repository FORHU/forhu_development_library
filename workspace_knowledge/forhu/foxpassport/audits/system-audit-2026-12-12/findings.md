---
title: FoxPassport full-system audit — findings register
status: in progress
updated: 2026-12-12
created_by: rmValdez
updated_by: [rmValdez]
---

# Findings register

Confirmed defects (reproduced, root cause known, filed), then improvements, open business decisions, and verified-correct security controls. Severity weighs impact, likelihood and how far the workflow reaches. Findings from the earlier audit are re-checked here, not copied.

## Confirmed defects

| ID | Severity | Area | Finding | Evidence | Issue / PR | Status |
|---|---|---|---|---|---|---|
| SYS-001 | HIGH | Payments / admission / payouts | Cancelling a **paid** event (`POST /events/:id/cancel`) leaves its Booking `confirmed`. Door check-in (`assertDoorOpen`) checks only the booking's status, never the event's, so on the event date the ticket can still be admitted and `checkInAndSettle` releases the payout for a cancelled event. | **E2E on dev** (Stripe test mode, seed accounts): booking `4d0b2c70…` confirmed by webhook, event cancelled (200), booking still `confirmed` with a ticket code. The admission and payout part is **Code** (event date 2027). | api#704 → PR #717 | PR open (full suite 4,360 passed); e2e cancel → Stripe refund ₱12,960, booking cancelled, ticket 409 |
| SYS-002 | LOW | Finance records | A ₱0 policy refund (no cancellation policy) sets the invoice to `partially_refunded` with no Stripe refund. | E2E on dev (same run) | api#704 (same PR) | Fix ready for review |
| SEC-003 (re-check) | HIGH; CRITICAL if public exposure is confirmed | Private documents | Identity documents fell back to public media when `AWS_S3_PRIVATE_BUCKET` was unset; a signed-in user could request a link for any key; applicant responses exposed proof-of-funds keys. | Source/config inventory; new synthetic LocalStack upload/review confirmed the API path. Admin signed-link issuance and AuditLog passed; ACL/policy had no public grants. The emulator allowed unsigned GET, so actual denial and expiry remain unverified. Deployed bucket and existing object state were not accessed. | api#679, [api#700](https://github.com/FORHU/fox-passport-republic-api/pull/700) | PR #700 (other agent); deployed bucket unverified, see infra checklist |
| QA-003 (re-check) | LOW | Web dashboard | Foxer Score requests `/api/v1/v1/…` (404). | Earlier audit | web#550, web#551 | Fix in review (held by owner) |
| SYS-003 | LOW–MEDIUM | Web discovery | `/categories` requests `GET /venues/category/<slug>`, which the API has never had: 404 and a console error on every visit, and venues don't change with the chosen category (falls back to server-rendered list). | **E2E** browser, all 12 accounts incl. guest | web#553 | Open |
| SYS-004 | MEDIUM | Web booking / waitlist | `/booking/waitlist` calls `GET /waitlist/user`, `GET /waitlist/notification` and `POST /waitlist/claim`; the API only has `GET /`, `POST /`, `DELETE /:id`. The page always errors; a Citizen can't see or claim a waitlist spot. Web hooks match only MSW mocks. | **E2E** browser (Citizen, Event Foxer, Venue Foxer) + API route check | web#552 | Open |
| SYS-005 | HIGH | Finance records | Paid bookings keep a `pending` invoice on **both** payment paths. Event checkout creates a second invoice and settles only that one; on the PaymentIntent path (web/mobile) nothing settles the booking invoice at all. Reports built on `invoices.status` overstate receivables. | **E2E** genuine Stripe test payments on both paths (hosted Checkout; PaymentIntent confirmed with `pm_card_visa`), real events forwarded to the signed webhook, DB rows checked | api#705 → PR #715 | PR open, CI passed |
| SEC-004 | HIGH (pending exposure assessment) | API error handling | About 68 controller catch blocks in 26 files return `err.message` on 500 in every environment, bypassing the production-safe helper in `utils/errors.ts`. Prisma errors (server path, model, query shape) reach the client. Regression of #139. | **API** local: admin delete of a user with a booking returned the raw `prisma.user.delete()` text | api#706 → PR (fix/safe-error-responses) | Fix ready for review. Production-mode run: 1,079 malformed requests, no internal text returned |
| SEC-005 | MEDIUM | Web hardening | Web pages send no `X-Frame-Options`/`frame-ancestors`, HSTS or `nosniff`; `X-Powered-By: Next.js` is on. The sign-in and payment pages can be framed (clickjacking). The API's own headers are fine. | Read-only header check on dev + local web | web#554 | Open |
| SYS-006 (re-check) | HIGH | Account deletion | Admin delete of a user with any booking fails with 500; user, booking and sessions remain, session keeps working. | **API** local | api#684 → PR (fix/account-deletion-anonymise) | Fix ready for review; live check on combined fixes passed. DEC-005 open (Foxer with future paid bookings) |
| SYS-007 | MEDIUM | Notifications | The "Booking confirmed" notifications (guest + host) and email are sent only when the client calls `POST /bookings/:id/confirm`. Bookings confirmed by the Stripe webhook (hosted Checkout, closed tab/app) produce no notice or email. | **E2E** two genuine Stripe test payments (hosted Checkout + PaymentIntent) on local env; `notifications` table and Mailpit checked | api#707 | Open |
| UX-001 | LOW–MEDIUM | Accessibility | Unnamed icon buttons on Republic posts (17 per load at 390 px), unnamed Settings switch, unlabeled leaderboard filters and Foxer-application document uploads. | **E2E** browser scan, visible elements only | web#555 | Open |
| SYS-008 | HIGH | Finance records | Admin manual bookkeeping refund (`POST /admin/refunds/manual`) had no cap: ₱99,999 recorded on a ₱12,960 payment, and 4 concurrent requests all `succeeded`. Reclassified from DEC-004 by the owner. | **API** local | api#708 → PR #713 | PR open; e2e 4 concurrent refunds → 2 succeeded within the cap |
| SYS-009 | HIGH | Refunds | No cancellation policy meant a 0% refund on every booking method (₱0 back on a ₱12,960 booking cancelled ten months ahead). DEC-001 sets a full refund before the start. | **API** local | api#709 → PR #721; policy snapshot api#710 | PR open (full suite 4,360 passed) |
| SEC-006 | MEDIUM | Passport privacy | `GET /api/v1/passport/:userId` returned `coins` and `purchasedCoins` to anonymous callers and other Citizens, contrary to DEC-002. Impact is privacy disclosure of a user's Token holdings; no mutation or financial action is exposed. | **API** route-level reproduction: anonymous and another-Citizen requests returned 200 with synthetic balance fields; the real `withoutXp` serializer leaves them intact. | Existing api#711; api#712 is a duplicate record from this continuation; PR #714 links both | Fix in PR #714; required CI and Vercel checks passed; review remains outstanding and no merge occurred. Existing #711 work was left untouched. |
| SYS-010 | LOW | API input handling | `GET /payouts/me?page=-1` reaches Prisma with a negative `skip` (500); `GET /follows/:userId/{counts,followers,following}` with an unknown user returns 500 "User not found" instead of 404. Responses are sanitised; nothing internal leaks. | **API** production-mode run (isolated, port 6014) | api#716 | Open |
| SYS-011 | MEDIUM | Package moderation | Admin approval (`PATCH /admin/event-templates/:id/approve`) checks only for a venue/place. A **draft that was never submitted**, with Supplier lines still `pending`, is published and becomes bookable: a Citizen booking was created (₱57,240) against a venue and service whose owners never accepted. Re-approving a published package writes another audit row and notification. | **API** staging, isolated DB | api#718 | Open |
| SYS-012 | MEDIUM | Reviews | A finished booking can review **any** venue or Foxer: a sent `targetId` isn't checked against the booking, and the review shows on the unrelated venue's public list. The main `rating` isn't range-checked (6 accepted). Foxer Score didn't move in the probe. | **API** staging, isolated DB; audit reviews deleted afterwards | api#719 | Open |
| SYS-013 | HIGH | Tokens / vouchers | **Reward redemption race**: 6 simultaneous redeems on a balance covering one all succeeded, issuing 6 ₱20 discount vouchers and leaving the balance at −500. A sequential redeem is refused, so it's a concurrency gap (read-then-decrement without a lock). Perks and the voice shop are safe. | **API** staging, isolated DB; new real-DB test reproduces 6/6 on the old code | api#720 → branch `fix/reward-redeem-race` | Fix committed; full suite pending |

## Security controls verified (no defect)

| Control | Method | Result |
|---|---|---|
| Route authentication on the 493 endpoints that require sign-in (of 571; 78 are public by design) | **API** sweep: every `auth`/`perm:*` endpoint called with no session | **PASS**: all 493 returned 401. Authentication only; resource ownership was runtime-tested on 43 read and 19 write endpoints (see endpoints.md) (webhook excluded; tested separately) |
| Route permissions | **API** sweep: every `perm:*` endpoint (166) called as a plain Citizen | **PASS**: all 403 |
| Admin vs Admin Secretary boundary | **API** sweep: endpoints needing only admin permissions called as the Admin Secretary | **PASS**: all 403 |
| Cross-account reads of private records | **API**: Citizen requesting other users' bookings (7 endpoints), asset/service bookings, payments and events (6 endpoints), using real IDs from the database | **PASS**: all denied. Profiles return public fields only (name, username, city). |
| Login sends credentials by POST after hydration | **E2E** browser sign-in on the baseline | **PASS**: `POST …/sign-in/email` 200 (SEC-001 fix holds) |
| Stripe webhook signature | **API**: real `checkout.session.completed` posted with no signature, a forged `v1`, a wrong secret, and a 1-hour-old timestamp | **PASS**: all 400; booking unchanged (`pending`) |
| Webhook replay / idempotency | **API**: the same real event forwarded once, then 3× concurrently | **PASS**: one `payment_provider_events` row, booking/invoice/payment counts unchanged; log shows "already processed. Skipping." |
| Booking confirmation by webhook only | **E2E**: hosted Checkout paid in Chromium with test card (livemode false), event forwarded | **PASS**: booking `confirmed`, checkout invoice `paid`, payment `pi_…` paid (see SYS-005 for the second invoice) |
| Venue double-booking under concurrency | **API**: 6 Citizens book the same package and slot at once | **PASS**: 1 × 201, 5 × 409 "already booked"; one booking, one event |
| Slot release after cancel | **API**: owner cancels the pending booking; another Citizen books the slot | **PASS**: cancel 200 → `cancelled`; new booking 201 (then cancelled) |
| Cancel someone else's booking | **API**: another Citizen calls `POST /bookings/:id/cancel` | **PASS** (denied, 400, booking unchanged). Nit: 403 would be clearer |
| Web route guards per role | **E2E** browser: 12 accounts × 73 static pages | **PASS**: guests sent home from private pages; Citizens sent away from `/admin`, `/creator-dashboard`; Secretary kept out of `/admin/refunds`; Foxer create pages show an "apply first" gate to non-Foxers |
| Registration and email verification | **E2E** API + Mailpit | **PASS**: 12-char minimum enforced; sign-up returns no session; duplicate 422; unverified sign-in 403; OTP email delivered; wrong OTP 400; correct OTP verifies; sign-in 200 |
| OTP brute force | **API**: 5 wrong codes, then the right one | **PASS**: 403 `TOO_MANY_ATTEMPTS` |
| Password reset | **E2E** API + Mailpit | **PASS**: reset OTP emailed; reset revokes existing sessions; old password 401, new 200. Unknown email gets 404 (account existence is revealed by design, per a code comment; OBS-010) |
| Session cookie flags | Read-only sign-in on dev | **PASS**: `__Secure-` prefix, `HttpOnly`, `Secure`, `SameSite=Lax`, 7 days |
| CSRF / CORS | **API**: cookie-authenticated POSTs with a foreign Origin, no Origin, and the app Origin | **PASS**: foreign Origin 403 (also on dev); Better Auth refuses a missing Origin; non-auth routes accept a missing Origin, but browsers always send one on cross-site POSTs and SameSite=Lax withholds the cookie |
| Upload validation | **API**: real PNG, HTML disguised as PNG, SVG with script, HTML, EXE bytes as PDF, on public and private upload routes | **PASS**: only the real image accepted on both |
| Cross-account writes on listings | **API**: Gear, Service, Event and Venue Foxers edit/delete another Foxer's asset, service, package, package place, venue and blocked dates | **PASS**: all denied, victims' rows byte-identical (md5). Nit: asset update answers 400 "Unauthorized" instead of 403 |
| Door check-in authorization | **API** local, simulated event day | **PASS**: only the event organizer can check in; wrong ticket 404; repeat scans idempotent |
| Item payment confirmation can't be forged | **API** local, real Stripe test PI | **PASS**: unknown PI refused; a real succeeded PI for another booking 403 "not made for this booking"; unsupported method 400 |
| Listing moderation can't be bypassed | **API** local | **PASS**: create forces `pending`; owner update can't publish |
| Quotation integrity | **API** local | **PASS**: only own listings; only the addressed Foxer quotes; only the requester accepts/pays; Foxer double-booking refused |
| Refund permissions | **API** local | **PASS**: Citizen and Admin Secretary get 403 on manual refunds |
| Payment amount set by the server | **API** local | **PASS**: client-sent ₱1 refused (409 "The amount to pay is 21000 PHP"); the PaymentIntent charges the booking total |
| Policy refund through Stripe | **E2E** genuine Stripe test payment and refund | **PASS**: 100% refund issued once; repeat cancel refused |
| Responsive layout | **E2E** 73 static pages × (Citizen 390 px, Citizen 820 px, Event Foxer 390 px, guest 390 px) | **PASS**: no horizontal overflow on any page; all images have `alt`; `lang="en"` set |
| Keyboard-only sign-in | **E2E** Tab/Enter only on `/auth` | **PASS**: logical order (header → sign-in/up → Google/Facebook → email → password), visible focus style on every stop, Enter submits, lands on `/search` |
| Investment ownership | **API** local | **PASS**: only Investors create offers; others can't cancel/archive/delete (403) or accept; public detail shows public partner fields only |
| Production hardening | **API** production mode, isolated (NODE_ENV=production, port 6014) | **PASS**: CSP, HSTS, X-Frame-Options, nosniff, no-referrer, COOP/CORP; no X-Powered-By. Foreign, unlisted loopback, LAN and `null` origins 403. Session cookie HttpOnly + SameSite=Lax (Secure needs an https base URL, not checked on deployed). Foreign-origin cookie PUT and sign-in 403. Sign-in 429 after 3 wrong passwords per account. Weak/short auth secret and malformed or empty Stripe key refuse to start. |
| Check-in door window on real dates | **API** staging, no fixture edits | **PASS**: booking ended 2026-07-30 → 409 "This event is over."; booking on 2026-12-18 → 409 "too early"; non-host 403; nothing checked in. |
| Package supplier consent | **API** staging | **PASS**: never-used listings start `pending`; a decline needs a reason; submit refused until required Suppliers accept; another Foxer can't edit a package (403) or answer someone else's request (404); a second answer 409. Standing consent from an earlier accepted request auto-accepts (by design, api#459). |
| Package pricing | **API** staging | **PASS**: price = Supplier listing prices (×quantity) + 5% platform fee + 3% processing fee (₱53,000 → ₱57,240; ₱104,000 → ₱112,320). |
| Supplier withdrawal | **API** staging | **PASS**: reason required; a non-Supplier gets 404; the package returns to draft and leaves the public site; new bookings refused. |
| Event Coordinator appointments | **API** staging | **PASS**: only approved Coordinators invited; owner-only appointing, settings and approvals (Mayor 403); past event refused; duplicate invite 409; only the invitee accepts; access scoped to the one event; leaving or removal ends access; join requests (off by default, Citizens 403, duplicate 409, withdraw and re-request) and notifications. |
| Review guards | **API** staging | **PASS**: another user's booking, duplicate review, edits and deletes by others, self helpful vote, unrelated replies all refused. (Target and rating gaps: SYS-012.) |
| Investor revenue share (ADR 0014) | **API** staging | **PASS**: Citizens can't invest; share 0–100%; only the target's owner accepts, declines or withdraws; share can't change after acceptance; withdrawal sets `shareEndsAt` exactly 30 days later; a second withdrawal 409; investor notified. Payout split caps combined shares at 100% (source). |
| Admin role changes | **API** staging | **PASS**: no self-change; unknown role 400; Secretary can't promote itself or list role applications; promotion audited; **demotion ends the user's sessions immediately**; Coordinator only by application; Investor needs Provider Foxer. |

## Business decisions (approved by the owner, 2026-12-12)

| ID | Decision | Where it is enforced |
|---|---|---|
| DEC-001 | Foxer cancels: full refund. Citizen cancels: the policy accepted at booking. **No policy: full refund before the booking starts.** Completed or fulfilled bookings go through refund and dispute. The policy is shown before payment and kept with the booking; later policy changes are not retroactive. | No-policy default: api#709. Snapshot and pre-payment display: api#710 (design needed). Foxer-side cancellations already refund in full (host decline; ADR 0010 supplier replacement). |
| DEC-002 | Token and coin balances are private: owner, plus authorised admin or system operations, only. Public passports may show achievements, badges and stamps. | api#711 |
| DEC-003 | Favourites are private by default; only the owner can read or manage them. | **Verified**: route-level regression confirmed anonymous 401 and that a cross-account path returns the signed-in caller's own list. No list data for another account is returned. Runtime on staging (12-12 night): another user's read of `/favorites/user/<A>` returned only their own empty list; anonymous 401; no favourites on `/users`, `/profile` or `/passport`. |
| DEC-004 | Every refund, manual bookkeeping ones included, is capped at the remaining refundable amount, enforced server-side; reclassified by the owner as a HIGH defect (SYS-008). | api#708 |

## Improvements / observations

| ID | Observation |
|---|---|
| OBS-001 | 20 endpoints are mounted outside `/api/v1` (`/api/perks`, `/api/rewards`, `/api/achievements`, `/api/onboarding`, `/api/leaderboard`). The inconsistent versioning invites client path bugs like QA-003; check each client call in Phase 2. |
| OBS-002 | The global rate limiter is off whenever `NODE_ENV` is development. Dev runs `production`, so it's on there. Local tests can't exercise it; it needs a separate check. |
| OBS-003 | The web socket URL (`NEXT_PUBLIC_SOCKET_URL`) defaults to `localhost:6002` instead of following `NEXT_PUBLIC_API_URL`. Not a production issue, but local setups on other ports silently connect to the wrong API. |
| OBS-004 | The hosted-Checkout payment path leaves `booking.stripePaymentId` null (the PaymentIntent path sets it). Refunds use the invoice Payment, so nothing broke; worth aligning. |
| OBS-005 | The seeded `admin@example.com` also holds venue, event and provider Foxer roles. Admin-only behaviour should be tested with a pure admin account. |
| OBS-006 | `/scanner` and `/creator-dashboard/check-in` open for every signed-in account, Citizens included. Likely intended (Event Coordinators can be Citizens, ADR 0005) and the API checks the appointment, but a Citizen with no appointment sees a working scanner with no explanation. |
| OBS-007 | A Citizen on `/creator-dashboard/check-in` sees the Creator Studio frame labelled "Regular User Creator". |
| OBS-008 | For guests, `/republic/saved` calls `GET /feed/saved` (401) before redirecting home; the call should wait for the session. |
| OBS-009 | The e2e environment's Stripe key was a placeholder, so Stripe Connect onboarding pages returned 400 ("malformed API key") for Foxers until the real test key was set. Environment only, not a defect. |
| OBS-010 | Sign-up (422) and password reset (404) both reveal whether an email has an account. A code comment says this is accepted; it should be an explicit product decision, since it enables account enumeration (rate limiting is the only brake). |
| OBS-011 | An Event Foxer application with no data at all (no specializations, documents or bio) is accepted (201); the code treats a missing list as "none" by design and an admin reviews it. Decision 2a (identity documents for every Foxer, api#680) will tighten this. |
| OBS-012 | `POST /bookings/:id/attendees` validates `userId` as a UUID, but accounts created through sign-up get 32-character random ids (only seed accounts have UUIDs), so a real account can't be added by `userId`. Latent: neither web nor mobile sends `userId` today. |

## Dependency advisory triage (partial; not cleared)

Read-only `pnpm audit --prod` runs on the pinned API and web staging worktrees reported:

| Repository | Reported entries | Severity counts |
|---|---:|---|
| API | 85 | 5 low, 40 moderate, 36 high, 4 critical |
| Web | 116 | 12 low, 61 moderate, 39 high, 4 critical |

Critical-alert reachability review so far:

- API `proxy-addr@2.0.7` is used by Express. The app sets `trust proxy` to numeric hop count `1`; the reviewed advisory's mapped-IPv6 trust-subnet precondition is not present in that configuration ([GHSA-jqcg-44mw-7w3h](https://github.com/advisories/GHSA-jqcg-44mw-7w3h)).
- API `handlebars@4.7.9` is declared directly but has no source references. The reviewed code-injection advisories require an attacker-controlled parsed AST or the vulnerable prototype-method configuration; no application use path was found ([GHSA-8r5x-fm3f-whwj](https://github.com/advisories/GHSA-8r5x-fm3f-whwj), [GHSA-p8wg-vrv2-v86f](https://github.com/advisories/GHSA-p8wg-vrv2-v86f)).
- API `cross-spawn@7.0.6` appears through Prisma developer tooling in the dependency graph. No application runtime call path was found; the Windows command-injection advisory requires executing a batch file with attacker-controlled arguments ([GHSA-ghv9-86vm-4v8m](https://github.com/advisories/GHSA-ghv9-86vm-4v8m)).
- Web `protobufjs@7.5.4` is transitive through Cesium. The app imports Cesium widget CSS; the project spatial plan says the engine is unused, and no app path loading attacker-controlled protobuf definitions was found. The advisory requires a malicious definition to be loaded ([GHSA-xq3m-2v4x-88gg](https://github.com/advisories/GHSA-xq3m-2v4x-88gg)).
- Web `vitest@3.2.4` and `tinypool@1.1.1` are test tooling; Vitest is a dev dependency and an optional Better Auth peer. The configuration uses `jsdom` and does not enable Browser Mode. These remain build/CI and developer-environment risks, not confirmed production request paths; the Tinypool issue requires a prior prototype-pollution condition ([GHSA-p63j-vcc4-9vmv](https://github.com/advisories/GHSA-p63j-vcc4-9vmv), [GHSA-g8mr-85jm-7xhm](https://github.com/advisories/GHSA-g8mr-85jm-7xhm), [GHSA-5gmw-xhrv-c9v3](https://github.com/advisories/GHSA-5gmw-xhrv-c9v3)).

No dependency manifests or lockfiles were changed. This review covers only the listed critical alerts; the remaining critical/high/moderate/low entries and any CI exposure still need assessment. Keep dependency status open and do not count these results as a clean scan.
| OBS-013 | The public CI/test fallback auth secret (43 characters, in `ci.yml` and `tests/env.setup.ts`) passes the production strength check. Adding it to the placeholder list in `require-secret.ts` would stop a copied value from booting in production. |
| OBS-014 | Better Auth logs "could not determine a client IP" for requests without a forwarded header and falls back to one shared per-path sign-in bucket. Behind the deployed proxy the header is set; confirm on the deployed stack that sign-in limits are per client. |
| OBS-015 | A Supplier's earlier acceptance of one of an Event Foxer's packages auto-accepts that listing on every later package, for any date (api#459, by design). Worth confirming that standing consent should cover new dates and quantities. |
| OBS-016 | When a Supplier leaves a published package, a **pending** booking made just before stays pending at the full price, still including the departed Supplier. **Decision needed (DEC-006):** cancel, re-price, or let the Event Foxer replace the Supplier. |
| OBS-017 | An owner can accept several revenue shares on one venue totalling over 100% (120% in the probe). Payouts cap the total at 100%, but the query has no ordering, so which investor is shorted is arbitrary. **Decision needed (DEC-007):** refuse acceptance past 100%, or define the priority. |
| OBS-018 | An Investor can cancel an accepted revenue share at once, while the owner must give 30 days' notice (ADR 0014). It only costs the investor, but confirm it's intended. |
| OBS-019 | Event Foxer applications with no identity documents are accepted (201), contrary to owner decision 2a (ID for every Foxer application). Already tracked in api#680; Provider runtime check PARTIAL (the audit payload was refused on specialty format). |
