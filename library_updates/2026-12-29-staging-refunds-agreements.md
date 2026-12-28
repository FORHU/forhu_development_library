---
title: Pull the 2026-12-29 staging updates (refunds, payouts, agreements, voice, booking)
status: active
updated: 2026-12-29
created_by: rmValdez
updated_by: []
applied_by: [rmValdez]
---

# Pull the 2026-12-29 staging updates (refunds, payouts, agreements, voice, booking)

Saved as `library_updates/2026-12-29-staging-refunds-agreements.md`.

**Project:** FoxPassport. **For:** Eyan (eyyannnn) and Paul Justin (Justieean) first, then everyone who works on the API, Web or Mobile.

## What changed

46 pull requests were merged to `staging` on 2026-12-29, yours included. Nothing went to `main` and nothing was deployed.

**Your pull requests that are in:**

- **Eyan:** API [#972](https://github.com/FORHU/fox-passport-republic-api/pull/972), [#974](https://github.com/FORHU/fox-passport-republic-api/pull/974), [#978](https://github.com/FORHU/fox-passport-republic-api/pull/978), [#979](https://github.com/FORHU/fox-passport-republic-api/pull/979); Mobile [#813](https://github.com/FORHU/fox-passport-republic-mobile/pull/813), [#814](https://github.com/FORHU/fox-passport-republic-mobile/pull/814), [#815](https://github.com/FORHU/fox-passport-republic-mobile/pull/815), [#816](https://github.com/FORHU/fox-passport-republic-mobile/pull/816), [#825](https://github.com/FORHU/fox-passport-republic-mobile/pull/825).
- **Paul Justin:** API [#959](https://github.com/FORHU/fox-passport-republic-api/pull/959), [#970](https://github.com/FORHU/fox-passport-republic-api/pull/970), [#975](https://github.com/FORHU/fox-passport-republic-api/pull/975); Mobile [#817](https://github.com/FORHU/fox-passport-republic-mobile/pull/817), [#819](https://github.com/FORHU/fox-passport-republic-mobile/pull/819), [#820](https://github.com/FORHU/fox-passport-republic-mobile/pull/820), [#821](https://github.com/FORHU/fox-passport-republic-mobile/pull/821), [#823](https://github.com/FORHU/fox-passport-republic-mobile/pull/823).

**New from rmValdez:**

| What | In plain words | Pull requests |
|---|---|---|
| Refunds | A refund is sent once, even after a retry. A payment that arrives after a cancellation goes back to the customer. | API [#926](https://github.com/FORHU/fox-passport-republic-api/pull/926), [#931](https://github.com/FORHU/fox-passport-republic-api/pull/931), [#933](https://github.com/FORHU/fox-passport-republic-api/pull/933), [#950](https://github.com/FORHU/fox-passport-republic-api/pull/950), [#961](https://github.com/FORHU/fox-passport-republic-api/pull/961), [#962](https://github.com/FORHU/fox-passport-republic-api/pull/962), [#967](https://github.com/FORHU/fox-passport-republic-api/pull/967) |
| Payouts | A partial refund takes only its own part off a payout. Investors share it with the owner. A payout is sent once. | API [#932](https://github.com/FORHU/fox-passport-republic-api/pull/932), [#948](https://github.com/FORHU/fox-passport-republic-api/pull/948), [#952](https://github.com/FORHU/fox-passport-republic-api/pull/952), [#957](https://github.com/FORHU/fox-passport-republic-api/pull/957), [#958](https://github.com/FORHU/fox-passport-republic-api/pull/958), [#968](https://github.com/FORHU/fox-passport-republic-api/pull/968); Web [#636](https://github.com/FORHU/fox-passport-republic-app/pull/636); Mobile [#818](https://github.com/FORHU/fox-passport-republic-mobile/pull/818) |
| Admin refunds | Admins refund through Stripe only. The endpoints that recorded a refund by hand are gone. | API [#949](https://github.com/FORHU/fox-passport-republic-api/pull/949), [#960](https://github.com/FORHU/fox-passport-republic-api/pull/960); Web [#637](https://github.com/FORHU/fox-passport-republic-app/pull/637) |
| Foxer agreements | Admins prepare an agreement; a Foxer reads, accepts or declines it and downloads the PDF. | API [#951](https://github.com/FORHU/fox-passport-republic-api/pull/951), [#963](https://github.com/FORHU/fox-passport-republic-api/pull/963), [#969](https://github.com/FORHU/fox-passport-republic-api/pull/969); Web [#638](https://github.com/FORHU/fox-passport-republic-app/pull/638), [#639](https://github.com/FORHU/fox-passport-republic-app/pull/639); Mobile [#822](https://github.com/FORHU/fox-passport-republic-mobile/pull/822) |
| Money check report | A report that lists refund and payout records that look wrong. It changes nothing. | API [#976](https://github.com/FORHU/fox-passport-republic-api/pull/976) |
| Replacement list | It now ranks every listing, not only the cheapest 100. | API [#925](https://github.com/FORHU/fox-passport-republic-api/pull/925) |

## Words to know

- **Payout deduction:** the part of a refund taken off one person's payout.
- **Agreement:** the terms a Foxer and the company both sign. The texts are drafts. `[TO BE DECIDED]` parts wait for the owner and a lawyer.

## Steps for each developer

1. In each code repository, get the latest `staging` and merge it into your open branches.
2. **API:** run `pnpm install`, then `pnpm db:setup` on your local database. There are ten new migrations, `20261228100000_refund_clawback` to `20261229010000_retire_organizer_role_type`.
3. **Web and Mobile:** run them against an API on the new `staging`.
4. **Eyan:**
   - Check `updateAssetBookingStatus` and `updateServiceBookingStatus` in `src/modules/admin/admin.repository.ts`. Your #978 and our #958 changed the same lines, and both changes were kept.
   - Issues API #815, #971, #973, #977 and Mobile #824 are still open. Close the ones your merged work finishes.
5. **Paul Justin:** one test from Mobile #823, `voice_note_cache_test.dart`, fails on Windows. `dropOtherAccounts` compares paths as text, and Windows uses `\` instead of `/`. Phones and CI aren't affected.
6. **Please review the money changes.** No person has reviewed them, only automated tests and an AI review. Comment on the pull request, even though it is merged. The [review guide](../workspace_knowledge/forhu/foxpassport/audits/financial-pr-review-guide-2026-12-28.md) says what to look at.
7. Add your login to `applied_by` at the top of this file.

## Organizer role removed

API [#980](https://github.com/FORHU/fox-passport-republic-api/pull/980), Web [#640](https://github.com/FORHU/fox-passport-republic-app/pull/640) and Mobile [#827](https://github.com/FORHU/fox-passport-republic-mobile/pull/827) are also merged. `organizer` is no longer an account role: use `providerFoxer` with the `event_coordinators` specialty. Applications use `eventCoordinator`.

## Release to `main`

API [#981](https://github.com/FORHU/fox-passport-republic-api/pull/981), Web [#641](https://github.com/FORHU/fox-passport-republic-app/pull/641), Mobile [#828](https://github.com/FORHU/fox-passport-republic-mobile/pull/828) are open. **Don't merge them:** rmValdez does, after the checks listed in each.

## Still open

- **Before `main`:** a person's review of the money changes, the money check report on a copy of production, and the Stripe webhook must listen to `transfer.reversed`.
- **Not tested:** iOS, real Stripe payouts, and the page layout of the agreement PDF.

## Done when

Your local `staging` is current in the repositories you use, the API migrations are applied, and your login is in `applied_by`.
