---
title: Independent review findings - payments and private documents
status: open
updated: 2027-01-02
created_by: rmValdez
updated_by: [rmValdez]
---

# Independent review findings: payments and private documents

Written by Claude, 2027-01-02, for the owner and Codex. Added to the library on the owner's decision. The test files it names are in `.agents/resume/` on the first PC, not in Git.

API revision: `fd197635` (`origin/staging`).

## P1. The webhook trusts events from connected accounts (confirmed defect; exploitation needs a setup mistake)

- **Where:** `src/modules/payment/payment.controller.ts` `handleWebhook`, `src/utils/stripe-webhook.ts`.
- **What:** an event signed with the Connect secret is handled like a platform event. Nothing reads `event.account`. So `payment_intent.succeeded` for a payment in a Foxer's own account, with our metadata, settles our purchase or booking.
- **Proof:** test F1 in `claude-review-webhook.integration.test.ts` (first PC). A real database, with Stripe and its signature check faked: an event with `account: "acct_connected"` credited 250 Tokens.
- **By reading only:** event bookings have the same gap (`settleSucceededIntent` uses the event's own amount). Gear and services don't: they read the payment from the platform account.
- **What limits it:** `docs/PAYMENTS.md` says the Connect endpoint sends only `account.updated`, and Foxers get Express recipient accounts that can only receive transfers. The real Stripe dashboard setting is NOT checked. The local `stripe listen` command in the docs forwards both kinds.
- **Severity:** medium. It becomes critical if the Connect endpoint is ever set to send payment events.
- **Fix:** when `event.account` is set, handle only `account.updated` and acknowledge the rest. Better, also tie each secret to its kind of event.
- **Owner:** check in Stripe which events the Connect endpoint sends.

## P2. Identity documents through the CDN (known, still open: api#737, register A2 and A6)

- The API switch `PRIVATE_DOCUMENTS_ACCESS_VERIFIED` isn't set in the `staging` environment (checked by name, 2027-01-02). So on dev, uploading an identity document and opening one for review should answer 503. Not tried on dev.
- The switch does not protect files already stored. The last recorded test (2026-12-15) opened one through the CDN without a signature. Not tested again.
- Documents from before 2026-10-01 are ordinary public media (A6, deferred).
- **New:** the exposure is described in public places: issue api#737, the decision register, `audits/legal-readiness-checklist.md` and the infra checklist. Anyone can read where the files are and that the CDN serves them. Object names are random UUIDs, which makes guessing one impractical.
- **Owner:** put the AWS Deny rule first. Decide whether the library should be private.

## P3. A bank dispute on a venue change payment doesn't hold the payout (confirmed defect)

- **Where:** `src/modules/payout/payout-eligibility.repository.ts`, `byEvent` and `chargedBack`.
- **What:** when a guest pays extra for a change to a venue booking and then disputes that extra payment with their bank, the venue owner's payout is still sent in full. A dispute on the original payment does hold it.
- **Why:** for one line, the hold looks for payments whose invoice names that line. A venue booking's invoice names the booking instead, so the payment isn't found. The original payment is caught only through `stripePaymentId` and the charge.
- **Proof:** tests F4 in `claude-review-dispute-hold.integration.test.ts` (first PC), real database, Stripe faked. Venue change payment: not held. The two controls were held: venue original payment, and gear change payment.
- **By reading only:** paying the difference for an event replacement is recorded the same way. So any second payment on the booking's own invoice that isn't its `stripePaymentId` should have the same gap.
- **Abuse:** someone who controls both the guest and the venue could pay for a change with a stolen card and be paid out. The loss is up to the change payment, plus the dispute fee. The dispute must arrive before the payout goes, 72 hours after the booking at the earliest.
- **Severity:** medium.
- **Fix:** in `byEvent`, also match invoice items that name the booking (`sourceId: id`) when a line is given. Add the F4 cases to `payout.protection-period.integration.test.ts`.

## Checked, no defect found

- Links to private files are made in two places only, the identity and role application review lists. They need `users:manage` and `roles:manage`, and each link is audited.
- Saved cards: another person's card can't be listed or removed.
