---
title: Legal readiness checklist
status: active
updated: 2026-12-31
created_by: rmValdez
updated_by: [rmValdez]
---

# Legal readiness checklist

What FoxPassport needs in place to lower its legal risk, what we already have, and the proof. It covers the 20 points of a general website checklist, plus five that matter for a marketplace with IDs, payments and investors.

This is a working list, not legal advice. A Philippine lawyer has to approve the final texts.

## How to use it

- **Tick a box only with evidence:** a link to the code, PR, test run, screenshot or signed document, and the date. "It should be there" is not evidence.
- **An item in the summary is ticked only when all its boxes are ticked.**
- **Who:** *Dev* changes the app. *Owner* decides. *Lawyer* approves wording and the law. *AWS* is whoever has AWS access (Clyde).
- **If a page or feature changes later,** check its item again and untick what is no longer true.

**First check, 2026-12-29:** made by reading the code on `staging` (Web `c5ffb56b`, API `08e47513`, Mobile `f7d0a792`). The live site was not opened, and the law was not researched. CI passed on that Web commit, including lint and tests ([run](https://github.com/FORHU/fox-passport-republic-app/actions/runs/52349227899)).

## Fix first

1. **Private ID documents could be opened without a signed link** through the CDN, when last tested on dev (2026-12-15). See [item 21](#21-id-documents).
2. ~~Checkout promises a full refund that the Terms don't.~~ Removed on `staging` 2026-12-29; live until the next release. See [item 5](#5-refund-policy).
3. **The privacy policy now lists IDs, selfies and NBI clearances on `staging`,** but not why or how long we keep them. See [item 1](#1-privacy-policy).
4. **No record is saved of who accepted the Terms.** See [item 6](#6-form-consent).
5. ~~Foxer cards show a "5.0" rating that isn't real.~~ Removed on `staging`, also on the dashboard. See [item 15](#15-no-fake-reviews).
6. **Investor revenue shares may need SEC registration.** See [item 22](#22-investors).
7. **The payout rule is on `staging`, not live.** [api#998](https://github.com/FORHU/fox-passport-republic-api/pull/998) makes every booking type wait 72 hours. Before release, count the old gear and service bookings it would pay at once ([D14](../owner-decisions-and-actions.md#decisions)). Event customers still can't report a problem in the apps. See [item 16](#16-unsupported-claims).

## Launch blockers

Unresolved. Do not launch to the public until each one is closed with evidence. Only the person named can close it.

| # | Blocker | Who closes it | Status, 2026-12-29 |
|---|---|---|---|
| L1 | Private ID documents can be opened without a signed link ([item 21](#21-id-documents), [api#737](https://github.com/FORHU/fox-passport-republic-api/issues/737)) | AWS (Clyde), then a retest | Open; CDN last tested 2026-12-15; API gate in progress 2026-12-29 |
| L2 | Investor revenue shares: is SEC registration needed? ([item 22](#22-investors)) | Lawyer, Owner | Open; no written answer |
| L3 | "FoxPassport Guarantee" ([item 5](#5-refund-policy)) | Owner (release, earlier bookings), Lawyer | Removal approved and on `staging` 2026-12-29. Still live until the release. Open: [earlier bookings](guarantee-affected-bookings.md) |
| L4 | Final legal approval of the policies and Foxer agreements (items 1 to 3, 5, [23](#23-foxer-agreements)) | Lawyer | Open; all texts are drafts |
| L5 | Privacy and operations duties: Data Protection Officer, breach plan, how long data is kept, company details (items 1, 7, [17](#17-business-details), [24](#24-data-breach-plan), 25) | Management, Lawyer | Open; nobody named |
| L6 | Suppliers outside Stripe Connect's countries, the Philippines among them, can't be paid. The payout provider and the licence it needs are not settled ([comparison](../deliverables/rmValdez/2026-12-31-supplier-local-currency-payouts/architecture.md)) | Owner, Lawyer, provider in writing | Open, added 2026-12-31; real payouts abroad stay blocked |
| L7 | The event page adds a separate "processing fee" of 3%. In the Philippines a fee for paying by card may not be allowed ([question 8](../deliverables/rmValdez/2026-12-31-supplier-local-currency-payouts/lawyer-questions.md)) | Lawyer, then Owner ([D23](processing-fee-audit-2026-12-31.md)) | Open, added 2026-12-31. One service fee without it is built and switched off, waiting for the rate |
| L8 | Payments are verified only by the agent that wrote them. Missing: an [independent check](../tasks/rmValdez/independent-payment-verification.md) and a test on a real phone | Codex, then Owner | Open, added 2026-12-31 |

## Progress of fixes

Stages, in order: **Implemented** (in a PR), **Merged to staging**, **Technically verified** (tested on the merged code), **Production verified**, **Complete**. Waiting states: **awaiting owner decision**, **awaiting legal approval**, **awaiting infrastructure**. A technical box is ticked from "Technically verified" on. A merged PR or a passing CI run never completes a legal requirement. **Nothing below is on `main` or checked live.**

Merged Web code: `staging` `17e717fd`. On that commit, 2,458 tests, types and the architecture check pass; CI passed on every PR before its merge.

| Fix | Items | Stage | Next |
|---|---|---|---|
| Ratings, refund text, Terms and privacy names, map credit, checkout agreement box ([app#643](https://github.com/FORHU/fox-passport-republic-app/pull/643)) | 1, 2, 5, 6, 9, 15 | Technically verified; Stripe test payments on all four checkouts | Release |
| Gear and service checkout confirms a payment; unfinished payments are not shown as paid ([app#645](https://github.com/FORHU/fox-passport-republic-app/pull/645)) | Found while testing item 6 | Technically verified; Stripe test payments | Release |
| FoxPassport Guarantee removed ([app#665](https://github.com/FORHU/fox-passport-republic-app/pull/665)) | 5, 16 | Technically verified | Release; awaiting owner decision on [earlier bookings](guarantee-affected-bookings.md) |
| Labels on all forms, with a test ([app#647](https://github.com/FORHU/fox-passport-republic-app/pull/647)) | 10, 14 | Technically verified | Release |
| Complete cookie page; names no longer sent to an avatar service ([app#649](https://github.com/FORHU/fox-passport-republic-app/pull/649)) | 3, 8, 9 | Technically verified | Awaiting legal approval |
| Text contrast ([app#651](https://github.com/FORHU/fox-passport-republic-app/pull/651)) | 10, 12 | Technically verified | Release |
| Payment and perk claims match the system ([app#653](https://github.com/FORHU/fox-passport-republic-app/pull/653)) | 16 | Technically verified | Release |
| Dashboards, calendar and application choices by keyboard ([app#657](https://github.com/FORHU/fox-passport-republic-app/pull/657)) | 10, 12, 13 | Technically verified | Release |
| Place for the address and registration number ([app#655](https://github.com/FORHU/fox-passport-republic-app/pull/655)) | 17 | Technically verified; empty | Awaiting owner decision (the details) |
| Unused images deleted ([app#659](https://github.com/FORHU/fox-passport-republic-app/pull/659)) | 18 | Merged to staging | Awaiting infrastructure: copies in the AWS bucket (Clyde) |
| Privacy page and sign-up text share one full data list ([app#661](https://github.com/FORHU/fox-passport-republic-app/pull/661)) | 1, 9 | Technically verified | Awaiting legal approval |
| False "visited recently" page retired; lists by keyboard ([app#663](https://github.com/FORHU/fox-passport-republic-app/pull/663)) | 10, 15 | Technically verified | Release |
| Payment dialog focus, unrated dashboard, admin map ([app#667](https://github.com/FORHU/fox-passport-republic-app/pull/667)) | 10, 13, 15 | Merged to staging; paid by keyboard on event and service | Release |
| Every pop-up is a dialog with keyboard focus ([app#669](https://github.com/FORHU/fox-passport-republic-app/pull/669)) | 10, 13 | Merged to staging; three cancellations by keyboard in test mode | Release |
| Application and ID upload keep the keyboard focus ([app#672](https://github.com/FORHU/fox-passport-republic-app/pull/672)) | 10, 13 | Merged to staging; a Provider application sent by keyboard on a local copy | Release |
| Two cookies from Stripe's payment form added to the Cookie Policy ([app#674](https://github.com/FORHU/fox-passport-republic-app/pull/674)) | 3, 4 | Merged to staging; cookies read at checkout in a browser | Release; lawyer reviews the policy |
| Real ratings only ([api#992](https://github.com/FORHU/fox-passport-republic-api/pull/992), [api#985](https://github.com/FORHU/fox-passport-republic-api/pull/985)) | 15 | Merged to staging | Release Web first or together |
| Mobile refund text ([mobile#830](https://github.com/FORHU/fox-passport-republic-mobile/pull/830), Codex) | 5 | Implemented; one problem found in review | Event packages must not promise a full refund |
| Private document gate ([api#986](https://github.com/FORHU/fox-passport-republic-api/pull/986), Codex) | 21 | Implemented | Awaiting infrastructure (Clyde) |
| Saved proof of consent ([api#982](https://github.com/FORHU/fox-passport-republic-api/issues/982), Codex) | 6 | In progress | Codex: endpoints. Then Web |
| Payout rule for every booking type ([api#998](https://github.com/FORHU/fox-passport-republic-api/pull/998), [app#676](https://github.com/FORHU/fox-passport-republic-app/pull/676)) | 16 | Merged to staging; 5,860 tests pass, 1 skipped; no real Stripe transfer tried | D14 count before release; D11 to D13 |

## Summary

| Done | # | Item | What is left | Who |
|---|---|---|---|---|
| ☐ | 1 | [Privacy policy](#1-privacy-policy) | Reasons and how long we keep data; privacy officer; legal review | Owner, Lawyer |
| ☐ | 2 | [Terms and conditions](#2-terms-and-conditions) | Add missing clauses; legal review | Owner, Lawyer |
| ☐ | 3 | [Cookie policy](#3-cookie-policy) | Legal review, then remove the draft label | Lawyer, Dev |
| ☐ | 4 | [Cookie consent](#4-cookie-consent) | Confirm in a real browser that no banner is needed | Dev, Lawyer |
| ☐ | 5 | [Refund policy](#5-refund-policy) | Mobile text; write a full policy; earlier Guarantee bookings | Codex, Owner, Lawyer |
| ☐ | 6 | [Form consent](#6-form-consent) | Save a record; cover Google and Facebook; ID documents | Codex, Dev, Lawyer |
| ☐ | 7 | [Only necessary data](#7-only-necessary-data) | Review each ID field; set how long to keep it | Owner, Dev, Lawyer |
| ☐ | 8 | [Analytics tracking](#8-analytics-tracking) | Decide if Mapbox's usage events need consent | Lawyer, Owner |
| ☑ | 9 | [Third-party embeds](#9-third-party-embeds) | Nothing now; check live after release |  |
| ☐ | 10 | [Accessibility](#10-accessibility) | A full check of the main pages | Dev |
| ☑ | 11 | [Alt text](#11-alt-text) | Nothing now | |
| ☐ | 12 | [Color contrast](#12-color-contrast) | Test the rest of the site | Dev |
| ☐ | 13 | [Keyboard-friendly forms](#13-keyboard-friendly-forms) | Test a booking, an application and a cancellation | Dev |
| ☑ | 14 | [Clear button labels](#14-clear-button-labels) | Nothing now; check live after release |  |
| ☐ | 15 | [No fake reviews](#15-no-fake-reviews) | No sample reviews public | Dev, Owner |
| ☐ | 16 | [Unsupported claims](#16-unsupported-claims) | Prove or reword the claims left; payout rule | Owner, Codex |
| ☐ | 17 | [Business details](#17-business-details) | Address, registration, one company name | Owner, Dev |
| ☐ | 18 | [Image copyright](#18-image-copyright) | Record the source of the other images | Dev, Owner |
| ☐ | 19 | [Applicable local laws](#19-applicable-local-laws) | Lawyer confirms the list | Lawyer, Owner |
| ☐ | 20 | [Other legal risks](#20-other-legal-risks) | Minors, taxes, event liability, user content | Owner, Lawyer |
| ☐ | 21 | [ID documents](#21-id-documents) | Close the CDN gap; move old files | AWS, Owner |
| ☐ | 22 | [Investors](#22-investors) | SEC question; risk notice | Owner, Lawyer |
| ☐ | 23 | [Foxer agreements](#23-foxer-agreements) | Open terms; legal review | Owner, Lawyer |
| ☐ | 24 | [Data breach plan](#24-data-breach-plan) | Write it | Owner, Lawyer |
| ☐ | 25 | [Account deletion](#25-account-deletion) | Set how long content is kept; match the public page | Owner, Lawyer, Dev |

---

## Details and evidence

### 1. Privacy policy

Tells people what we collect, why, who gets it, and how to have it removed.

- [x] A privacy page is public and linked in the footer. Evidence: [page][privacy], [footer][footer].
- [x] It names the Data Privacy Act and lists people's rights. Evidence: [page][privacy], sections 6 and 8.
- [ ] **Lists all the data we collect.** Missing: government IDs, selfies, NBI clearances, tax and permit files, messages, voice notes and investment details. The files are stored by the API ([`identity.prisma`][identity]). *Dev, Lawyer* *On `staging` ([app#661](https://github.com/FORHU/fox-passport-republic-app/pull/661)): both texts list it. Awaiting legal approval, and why we keep each kind and for how long.*
- [x] **Names every company that receives data.** Missing: Mapbox, CARTO (backup maps) and Resend. *Dev* **Done on `staging`, 2026-12-29:** [app#643](https://github.com/FORHU/fox-passport-republic-app/pull/643), [app#649](https://github.com/FORHU/fox-passport-republic-app/pull/649), [app#661](https://github.com/FORHU/fox-passport-republic-app/pull/661).
- [ ] **The full page and the shorter text shown at sign-up say the same thing.** They are written separately ([page][privacy], [sign-up text][modal]). *Dev* *On `staging` ([app#661](https://github.com/FORHU/fox-passport-republic-app/pull/661)): one shared list of data. Other sections are still written twice, and the deletion wording waits for the lawyer.*
- [ ] Names a Data Protection Officer and how to reach them. It gives only a shared support email today. *Owner*
- [ ] Approved by a lawyer. *Lawyer*

### 2. Terms and conditions

The contract between FoxPassport and its users.

- [x] A Terms page is public and linked in the footer. Evidence: [page][terms], [footer][footer].
- [x] It covers bookings, payments, refunds, conduct and changes to the Terms. Evidence: [page][terms], clauses 3 to 8.
- [x] **Remove "Organizer" from the roles.** The role was retired on 2026-12-29 but is still in the [page][terms-organizer] and the [sign-up text][modal-organizer]. *Dev* **Done on `staging`, 2026-12-29:** [app#643](https://github.com/FORHU/fox-passport-republic-app/pull/643).
- [ ] Add what is missing: minimum age, limits on our liability, who is responsible at an event, ending an account, governing law, and how disputes are settled. *Owner, Lawyer*
- [ ] Decide how users get the 14 days' notice that clause 8 promises before the Terms change. *Owner, Dev*
- [ ] Approved by a lawyer. *Lawyer*

### 3. Cookie policy

- [x] A cookie page lists each cookie, who sets it, why and for how long. Evidence: [page][cookies], [app#246](https://github.com/FORHU/fox-passport-republic-app/pull/246).
- [ ] Approved by a lawyer. *Lawyer*
- [ ] Then remove the "Draft, pending legal review" label ([line 130][cookies-draft]). *Dev*

### 4. Cookie consent

A consent banner is normally for cookies the site doesn't strictly need. Ours lists only sign-in and Stripe fraud-prevention cookies.

- [x] The policy states that only necessary cookies are used. Evidence: [page][cookies], section 2.
- [ ] Confirm it in a real browser on the home, map, event and checkout pages: save the list of cookies and storage as evidence. *Dev* *Partly done 2026-12-29: 25 pages checked, the only cookie was the sign-in one; the map also stores an ID (item 8). Checkout done the same day: sign-in, `__stripe_mid`, `__stripe_sid`, Stripe's `m` and hCaptcha's `__cf_bm`; the last two were added to the policy, on `staging`, in [app#674](https://github.com/FORHU/fox-passport-republic-app/pull/674). Left: the live site.*
- [ ] Lawyer confirms that no banner is needed, including for visitors from other countries. *Lawyer* *Ask also: Stripe's `m` cookie is on its own domain and lasts over a year. Is it strictly necessary, and does "no cross-site tracking cookies" still hold?*
- [ ] If analytics or ads are ever added, add a consent choice first. *Dev*

### 5. Refund policy

- [x] The Terms say that refunds follow the listing's cancellation policy. Evidence: [Terms][terms-refund], clause 6.
- [x] A citizen sees a refund estimate before cancelling. Evidence: [`CancelBookingModal.tsx`][cancel].
- [x] **Settle the "FoxPassport Guarantee".** Checkout says: "If the vibe isn't as described, we've got your back with a full refund within 24 hours of the event." The Terms don't include this, and "vibe" is hard to judge. Keep it with clear rules, or remove it. It is in two places: [`CheckoutClient.tsx`][guarantee] and [`VenueCheckoutClient.tsx`][guarantee-venue]. *Owner, then Dev* **Done on `staging`, 2026-12-29:** the owner approved removing it; [app#665](https://github.com/FORHU/fox-passport-republic-app/pull/665), with a test that keeps it out. [Earlier bookings](guarantee-affected-bookings.md) are a separate decision.
- [ ] **Correct the default refund text.** Checked 2026-12-29: when a listing has no policy, the API refunds in full any time before the start. Web says "within 48 hours of booking" ([event page][free48]) and Mobile says "Free cancellation for 48 hours"; both are wrong. *Dev* *Web is on `staging` ([app#643](https://github.com/FORHU/fox-passport-republic-app/pull/643)). Mobile: [mobile#830](https://github.com/FORHU/fox-passport-republic-mobile/pull/830) is right for venues but wrong for event packages; Codex told.*
- [ ] Publish one refund page: who can get one, how much, how long it takes, how to complain, and what happens to fees. *Owner, Lawyer* *[Draft facts](refund-page-draft.md) ready 2026-12-29, with five decisions to make.*
- [x] Show the listing's cancellation policy on the web payment page, before paying. It wasn't found there. *Dev* **Done on `staging`, 2026-12-29:** [app#643](https://github.com/FORHU/fox-passport-republic-app/pull/643); seen on all four checkouts.

### 6. Form consent

- [x] Email sign-up on the web needs the Terms and Privacy box ticked, after scrolling through both. Evidence: [`SignupForm.tsx`][signup], [`schema.ts`][schema].
- [x] Mobile sign-up needs the same box ticked, and Mobile payment has its own box for the Terms and cancellation policy. Evidence: [`register_form.dart`][mob-register], [`pay_dialogs.dart`][mob-pay].
- [ ] **Save proof of acceptance:** who, when, and which version. The box is only checked on the screen; no field for it was found in the API or database. A ticked box alone is not proof. *Dev* *In progress in [api#982](https://github.com/FORHU/fox-passport-republic-api/issues/982).*
- [ ] Google and Facebook sign-ups accept the Terms too. Their buttons come before the step with the box, and no other acceptance step was found. *Dev*
- [x] Web checkout asks for agreement before paying, as Mobile does. Only footer links were found. *Dev* **Done on `staging`, 2026-12-29:** [app#643](https://github.com/FORHU/fox-passport-republic-app/pull/643). Payment is blocked until the box is ticked. Not proof of consent: that is api#982.
- [ ] Applicants agree separately to the use of their ID documents. *Dev, Lawyer* *Checked 2026-12-29: they don't. By submitting, they agree only to the role's policies; the identity check page has no such step either.*

### 7. Only necessary data

Collect only what each feature needs, and delete it when it is no longer needed.

- [x] Card numbers aren't stored by us; Stripe handles them. Evidence: this is how checkout is built (Stripe's payment form); also stated in the [policy][privacy], section 1.
- [ ] List every ID field per Foxer role with the reason we need it, and drop those without one. *Owner, Dev*
- [ ] Set how long ID documents are kept after approval, rejection and account deletion. *Owner, Lawyer*

### 8. Analytics tracking

- [x] We added no analytics or advertising trackers to Web or Mobile. Evidence: a search on 2026-12-29 for Google Analytics and Tag Manager, PostHog, Mixpanel, Hotjar, Vercel Analytics and Sentry (Web), and Firebase Analytics, Crashlytics and Sentry (Mobile) found none.

- [ ] **Decide whether Mapbox's usage events need consent.** Corrected 2026-12-29: the code search missed this. In a real browser, our maps, also on the home page, send usage events to Mapbox (`events.mapbox.com`) and keep a lasting random ID in the browser. The cookie page on `staging` says so ([app#649](https://github.com/FORHU/fox-passport-republic-app/pull/649)). *Lawyer, Owner*

If another tracker is added, review items 1, 3 and 4 too.

### 9. Third-party embeds

- [x] The policy names Google, Facebook, Stripe and AWS. Evidence: [page][privacy], sections 1, 2 and 4.
- [x] Name the other companies a page contacts: CARTO, NASA, Google Fonts and Unsplash. *Dev* **Done on `staging`, 2026-12-29:** [app#649](https://github.com/FORHU/fox-passport-republic-app/pull/649), [app#661](https://github.com/FORHU/fox-passport-republic-app/pull/661).
- [x] Add Mapbox, which draws our maps and looks up addresses. *Dev* **Done on `staging`, 2026-12-29:** [app#643](https://github.com/FORHU/fox-passport-republic-app/pull/643).
- [x] **Check Mapbox's credit rules.** Four maps switch off its credit line (`attributionControl: false`, for example [`MapBoxViewImpl.tsx`][mapbox]). Confirm that the credit appears some other way, or turn it back on. *Dev* **Done on `staging`, 2026-12-29:** [app#643](https://github.com/FORHU/fox-passport-republic-app/pull/643) turned the credit back on. [app#667](https://github.com/FORHU/fox-passport-republic-app/pull/667) stops a button covering it on some maps.

### 10. Accessibility

People with disabilities can use the site. The usual target is WCAG 2.2 level AA.

- [x] Automatic checks run on every pull request. Evidence: [lint rules][eslint] and the CI run above.
- [x] The sign-up and log-in window is tested for labels, focus and error messages. Evidence: [`authModalA11y.test.tsx`][a11y-test].
- [ ] Run an accessibility scan on the home, search, event, checkout and application pages, and save the reports. *Dev* *Partly done 2026-12-29: 25 pages, both themes, WCAG 2.2 A and AA. Labels, names and roles are clean; low contrast and three small findings are fixed in [app#651](https://github.com/FORHU/fox-passport-republic-app/pull/651), now on `staging` (107 elements before, 15 after, each with a reason in the PR). A second scan covered 26 admin, creator dashboard and application pages: no violations with [app#651](https://github.com/FORHU/fox-passport-republic-app/pull/651) and [app#657](https://github.com/FORHU/fox-passport-republic-app/pull/657) together. A third scan covered all four checkouts with the payment panel open, all 20 admin sections, booking, listing and account pages, and some open menus and dialogs: no violations left once [app#651](https://github.com/FORHU/fox-passport-republic-app/pull/651) and [app#663](https://github.com/FORHU/fox-passport-republic-app/pull/663) are in, except a partly covered map credit button on `/admin/map`. Left: most dialogs, later application steps, Stripe's own card frame, and the live site.*
- [ ] Try the main journey with a screen reader, on Web and Mobile. *Dev*

### 11. Alt text

- [x] An image without alt text fails CI on the web. Evidence: `jsx-a11y/alt-text` is an error in the [lint rules][eslint]; CI passed.

The rule proves that the text exists, not that it is good. Check the wording during item 10.

### 12. Color contrast

- [x] Listing badges meet 4.5:1 in light and dark mode, and the light payment form is tested. Evidence: [`lightThemeContrast.test.ts`][contrast].
- [ ] Check the other pages in both themes; include the results in the item 10 reports. *Dev* *About 100 pages scanned, fixes on `staging`: [app#651](https://github.com/FORHU/fox-passport-republic-app/pull/651) and [app#657](https://github.com/FORHU/fox-passport-republic-app/pull/657). Left: the same as item 10.*

### 13. Keyboard-friendly forms

- [x] The sign-up and log-in window works by keyboard: focus moves in, Esc closes it, and focus returns. Evidence: [`authModalA11y.test.tsx`][a11y-test].
- [ ] Complete a booking, a payment, a Foxer application and a cancellation using only the keyboard. Record each result. *Dev* *Payment done 2026-12-29 in a browser: event, venue, gear and service were each paid with the keyboard only (test mode).* *Cancellation done 2026-12-29 on [app#669](https://github.com/FORHU/fox-passport-republic-app/pull/669)'s build (now on `staging`): a venue and an event from the bookings list, and gear from its pass, keyboard only, each refunded in test mode.* *Foxer application done 2026-12-29 on [app#672](https://github.com/FORHU/fox-passport-republic-app/pull/672)'s build (now on `staging`): a Provider application with five documents, keyboard only, accepted by the API; the file upload itself was a local stand-in. Left: choosing a booking.* *Booking done 2026-12-29: dates chosen and a booking taken to payment with the keyboard only ([app#683](https://github.com/FORHU/fox-passport-republic-app/pull/683)).*

### 14. Clear button labels

- [x] Unnamed buttons and unlabelled fields fail CI in sign-in, booking, checkout, search, landing and shared components. Evidence: [lint rules][eslint].
- [x] Fix the admin and dashboard forms, where the same rule is only a warning, then make it an error there too. *Dev* **Done on `staging`, 2026-12-29:** [app#647](https://github.com/FORHU/fox-passport-republic-app/pull/647); the rule is now an error everywhere, and a test finds labels the rule misses.

### 15. No fake reviews

- [x] Only someone whose booking was completed, checked in or has ended can review it. Evidence: [`review.service.ts`][review].
- [x] The sample-data tool is limited to local databases. Evidence: [`seed.ts`][seed].
- [x] **Remove the made-up rating.** The Foxer cards showed "5.0" for every Foxer, and the dashboard did for a Foxer with no reviews. *Merged to `staging`, not live: [app#643](https://github.com/FORHU/fox-passport-republic-app/pull/643) (cards), [app#667](https://github.com/FORHU/fox-passport-republic-app/pull/667) (dashboard).*
- [x] Show real ratings in the Foxer list, and none until there are reviews. Evidence: [api#992](https://github.com/FORHU/fox-passport-republic-api/pull/992) and [api#985](https://github.com/FORHU/fox-passport-republic-api/pull/985), merged to `staging`; tests pass.
- [x] Delete two unused pieces of code before someone uses them: "95% of recent guests gave the location a 5-star rating" ([`VenueSections.tsx`][dead95]) and a "4.9" shown when a venue has no rating ([`MobileVenueDetail.tsx`][dead49]). Users don't see them today. *Dev* **Done on `staging`, 2026-12-29:** [app#643](https://github.com/FORHU/fox-passport-republic-app/pull/643).
- [x] **Remove the false "visited recently" list.** `/reviews/select` showed everyone the same first four venues as places they had visited. Nothing linked to it. *Dev* **Done on `staging`, 2026-12-29:** [app#663](https://github.com/FORHU/fox-passport-republic-app/pull/663).
- [ ] Confirm that no sample accounts, listings or reviews are on the public site at launch. The dev server has 149 sample logins ([register, D10](../owner-decisions-and-actions.md)). *Dev, Owner*

### 16. Unsupported claims

Anything we promise must be true, and we must be able to prove it.

- [ ] "Every Foxer is verified by our team before a listing goes live" ([page][verified]). Confirm that this is always so, or reword it. *Owner, Dev* *Checked 2026-12-29: today's application form requires an ID, selfie, NBI clearance, TIN and BIR papers, and an admin approves it. Not known: Foxers approved before that rule, and roles an admin gives directly.*
- [x] "FoxPassport Guarantee" at checkout. See item 5. *Owner* **Done on `staging`, 2026-12-29:** removed, [app#665](https://github.com/FORHU/fox-passport-republic-app/pull/665).
- [ ] Investor text: "you're paid automatically… whenever it earns" ([wizard][invest]). Add that earnings aren't guaranteed. *Owner, Lawyer*
- [x] **Payment, perk and deletion wording.** "100% safe in our vault", "held until you confirm", "3–5 business days", "24/7 dedicated event manager" and similar weren't true. **Done on `staging`, 2026-12-29:** [app#653](https://github.com/FORHU/fox-passport-republic-app/pull/653), with a test that blocks the old phrases. The public deletion page is not part of this: item 25.
- [ ] **Pay every provider by the Owner's rule** ([api#984](https://github.com/FORHU/fox-passport-republic-api/issues/984)): 72 hours after the booking ends or the customer confirms it, whichever is later, unless something stops it (Owner, 2026-12-29). *[api#998](https://github.com/FORHU/fox-passport-republic-api/pull/998) and [app#676](https://github.com/FORHU/fox-passport-republic-app/pull/676) are on `staging`. Left: a real transfer in Stripe test mode, and the D14 count. Dev, Owner*
- [ ] Let event, venue and package customers report a problem in the apps, and decide when an event nobody was checked in to completes ([D11 and D12](../owner-decisions-and-actions.md#decisions)). *Owner, Dev*
- [ ] Privacy policy, section 7: "TLS 1.3" and "strict database firewalls". Confirm for production, or reword. *AWS, Lawyer*
- [ ] Custom venue requests say creators "confirm within 24 hours". Confirm or reword. *Owner*
- [ ] Passport perks: "Provider Verified" and "Provider Featured" were found in no API code besides the perk list, and "5% lower commission" is really no platform fee. Decide what each one gives. *Owner, Dev*
- [ ] Read all marketing pages, store listings and social pages for other claims. *Owner* *2026-12-29: every public marketing page on the website was read in full and compared with the code. Price and payout lines corrected in [app#685](https://github.com/FORHU/fox-passport-republic-app/pull/685). Left for the owner: "anywhere in the world", "launching worldwide" and "the ultimate platform". Store listings and social pages not read.* *Later 2026-12-29: the owner chose the wording for those lines, and app#685 is merged to `staging`. Mobile has none of the old claims. Still to read: store listings and social pages (not in the code).*

### 17. Business details

- [x] A company name and contact email are shown. Evidence: [privacy page][privacy], section 9.
- [ ] Use one exact registered name. We show "Fox Passport Republic, Inc.", "FoxPassport Inc." ([footer][footer]) and "FoxPassport, Inc." *Owner, then Dev* *20 places on Web to change once the name is confirmed: search for `Passport Republic, Inc` and `FoxPassport,? Inc`.*
- [ ] Show the business address and registration number. Neither was found on the legal pages or in the footer. *Owner, then Dev*
- [ ] File the registration, tax and permit papers where the owner and lawyer can find them. Don't put copies in this library. *Owner*

### 18. Image copyright

- [x] The landing page's Unsplash photos have their author, licence and link recorded. Evidence: [`data.ts`][photos].
- [x] The licences of the fonts used for share images are stored with them. Evidence: `public/fonts/og/OFL-*.txt`.
- [ ] Record the source and licence of the other images: the hero photos (`herosec1` to `herosec7`, `herobackground`), `public/destinations`, badges and logos. Replace any without proof. *Dev, Owner* *Web listed 2026-12-29 in the [image inventory](image-sources.md). Unused ones deleted in [app#659](https://github.com/FORHU/fox-passport-republic-app/pull/659), now on `staging`. Mobile listed too. Left: copies in the AWS bucket and the open questions there.*
- [ ] Say in the Terms that users must own what they upload, and how to report a copyright problem. *Lawyer, Dev*

### 19. Applicable local laws

A starting list for the lawyer, from general knowledge and not verified:

- [ ] **Data Privacy Act (RA 10173):** Data Protection Officer, registration with the National Privacy Commission, breach reporting. *Lawyer, Owner*
- [ ] **Internet Transactions Act (RA 11967):** duties of online marketplaces and sellers. *Lawyer*
- [ ] **Consumer Act (RA 7394):** refunds and advertising. *Lawyer*
- [ ] **Securities Regulation Code (RA 8799):** see item 22. *Lawyer*
- [ ] **Tax:** receipts, VAT and withholding on Foxer payouts. *Owner, accountant*
- [ ] **Other countries:** the privacy page says that we operate "globally". Decide where we really launch, then check those laws. *Owner, Lawyer*

### 20. Other legal risks

- [ ] **Minors:** set a minimum age. No birth date or age check was found in the API's data. *Owner, Lawyer*
- [ ] **Injury or damage at an event:** decide who is responsible and whether insurance is needed. *Owner, Lawyer*
- [ ] **Alcohol, permits and safety:** decide what a Foxer must have for each kind of event. *Owner, Lawyer*
- [ ] **User posts:** write down how reports are handled and how fast. *Owner*

### 21. ID documents

The most sensitive data we hold.

- [x] Documents open through ownership and role checks, with links that end after 5 minutes. Evidence: [register, A2 and D10](../owner-decisions-and-actions.md); tests on dev passed 12 of 12 on 2026-12-15.
- [ ] **Block public access through the CDN.** On 2026-12-15, a dev test opened a file in the private folder without a signed link. Steps: [infra checklist](system-audit-2026-12-12/infra-checklist-private-storage.md), [api#737](https://github.com/FORHU/fox-passport-republic-api/issues/737). Evidence needed: the same test now refused. *AWS* *API stopgap is in [api#986](https://github.com/FORHU/fox-passport-republic-api/pull/986): uploads and signed reads return 503 unless `PRIVATE_DOCUMENTS_ACCESS_VERIFIED=true`; focused tests, local full suite, and CI passed; PR open and implementation lock released. This does not block CDN access or remediate existing objects.*
- [ ] Move ID files uploaded before 2026-10-01 out of public storage. The owner deferred this on 2026-12-14 ([register, A6](../owner-decisions-and-actions.md)). *Owner, AWS*

**Don't accept real IDs until the CDN box is ticked.**

### 22. Investors

People put money into a venue and receive a share of what it earns. That may count as selling securities.

- [x] The venue's owner must accept an investment before its share is paid. Evidence: [`investment.service.ts`][investment].
- [ ] A lawyer answers in writing whether Philippine SEC registration is needed. *Lawyer*
- [ ] Decide whether investing is open at launch or switched off until that answer. *Owner*
- [ ] Show a risk notice before anyone invests. *Lawyer, Dev*

### 23. Foxer agreements

- [x] Admins can prepare agreements, and Foxers can accept or decline them and download a PDF. Evidence: [task record](../tasks/rmValdez/financial-integrity-and-agreements.md). On `staging`, not yet on `main`.
- [ ] Decide every `[TO BE DECIDED]` term in the [four forms](../deliverables/rmValdez/2026-12-28-foxer-agreements/deliverables.md). *Owner*
- [ ] Decide what existing Foxers can do before they sign. *Owner*
- [ ] The application says that applicants agree to "FoxPassport's provider policies and quality standards", with no link to them. Say which documents these are, or change the line. *Owner, Lawyer*
- [ ] Fix names that print wrong in the PDF (some Vietnamese letters; Chinese, Arabic and Cyrillic). *Dev*
- [ ] Approved by a lawyer. *Lawyer*

### 24. Data breach plan

No plan was found in this library.

- [ ] Write one page: who is in charge, who to call, how to stop the leak, and who to tell and by when. The lawyer confirms the legal deadline. *Owner, Lawyer*
- [ ] Practise it once and record the date. *Owner*

### 25. Account deletion

- [x] A user can delete their account, and it is made anonymous. Evidence: [`account-deletion.service.ts`][deletion].
- [x] A public page explains how to ask for deletion. Evidence: [page][data-deletion].
- [ ] **Make the page match what happens.** It says that data is "permanently purged" within 30 days, but accounts are made anonymous and some records are kept. *Lawyer, Dev* *Awaiting legal approval, not merged. The delete dialog in Settings is corrected ([app#653](https://github.com/FORHU/fox-passport-republic-app/pull/653)); Mobile is [mobile#832](https://github.com/FORHU/fox-passport-republic-mobile/issues/832). Role applications keep a TIN, NBI number and address after deletion: [api#990](https://github.com/FORHU/fox-passport-republic-api/issues/990).*
- [ ] Settle how long posts, messages and payment records are kept ([proposal](../deliverables/rmValdez/2026-12-27-deleted-account-content-retention/architecture.md)). *Owner, Lawyer* *2026-12-29: the questions for the lawyer and accountant are prepared (kept locally). Preparation only.*
- [ ] People who signed up with Google or Facebook and have no password must email support to delete. Decide whether to let them do it in the app. *Owner, Dev*

## Evidence log

Add a row each time a box is ticked or unticked.

| Date | Item | Change | Evidence | By |
|---|---|---|---|---|
| 2026-12-31 | L7, L8 | Blockers added; no box ticked | [Fee audit](processing-fee-audit-2026-12-31.md): Stripe test mode, cards from the US, the Philippines and Japan | rmValdez |
| 2026-12-31 | L6 | Blocker added; no box ticked | Stripe test mode: a peso transfer is refused from our US account. [api#1014](https://github.com/FORHU/fox-passport-republic-api/pull/1014) and [api#1016](https://github.com/FORHU/fox-passport-republic-api/pull/1016) record losses and costs | rmValdez |
| 2026-12-29 | 3, 4, 10, 13, 15, 16 | Six PRs merged to `staging` on the owner's order; the made-up rating box ticked | [app#667](https://github.com/FORHU/fox-passport-republic-app/pull/667), [app#669](https://github.com/FORHU/fox-passport-republic-app/pull/669), [app#672](https://github.com/FORHU/fox-passport-republic-app/pull/672), [app#674](https://github.com/FORHU/fox-passport-republic-app/pull/674), [app#676](https://github.com/FORHU/fox-passport-republic-app/pull/676): Web `9f4b3053`, 2,477 tests pass. [api#998](https://github.com/FORHU/fox-passport-republic-api/pull/998): API `7b675121`, 5,860 pass, 1 skipped | rmValdez |
| 2026-12-29 | 16 | Owner set one payout rule for every booking type; implemented, not merged, no box ticked | [api#998](https://github.com/FORHU/fox-passport-republic-api/pull/998): 5,860 tests pass, 1 skipped; no real Stripe transfer tried. [app#676](https://github.com/FORHU/fox-passport-republic-app/pull/676): 2,467 tests pass; not tried in a browser yet | rmValdez |
| 2026-12-29 | 1, 2, 5, 6, 9, 14, 15, 16 | **13 boxes ticked; items 9 and 14 done on `staging`.** The eleven Web PRs were reviewed, corrected and merged, plus the Guarantee removal | `staging` `17e717fd`: 2,458 tests, types and architecture pass. Stripe test payments on event, venue, gear and service, one with a declined card first. [app#643](https://github.com/FORHU/fox-passport-republic-app/pull/643) to [app#665](https://github.com/FORHU/fox-passport-republic-app/pull/665) | rmValdez |
| 2026-12-29 | 1, 5, 6, 10, 12, 15, 18 | Data list, third accessibility scan, refund draft, Mobile images. A local merge of all eleven Web branches passes 2,440 tests; no box ticked, nothing merged | [app#651](https://github.com/FORHU/fox-passport-republic-app/pull/651), [app#661](https://github.com/FORHU/fox-passport-republic-app/pull/661), [app#663](https://github.com/FORHU/fox-passport-republic-app/pull/663), [draft](refund-page-draft.md) | rmValdez |
| 2026-12-29 | 16, 18 | Owner decided the payout rule and approved deleting the unused images | [api#984](https://github.com/FORHU/fox-passport-republic-api/issues/984), [app#659](https://github.com/FORHU/fox-passport-republic-app/pull/659) | rmValdez |
| 2026-12-29 | 10, 12, 13 | 26 dashboard, admin and application pages scanned; fixes opened. A local merge of all eight Web PRs passes 2,434 tests | [app#657](https://github.com/FORHU/fox-passport-republic-app/pull/657) | rmValdez |
| 2026-12-29 | 17 | One place in the code for the company details; values still missing | [app#655](https://github.com/FORHU/fox-passport-republic-app/pull/655) | rmValdez |
| 2026-12-29 | 18 | Web images listed; no box ticked | [inventory](image-sources.md) | rmValdez |
| 2026-12-29 | 16, 25 | Claims compared with API `08e47513`; fixes opened, payout gap filed | [app#653](https://github.com/FORHU/fox-passport-republic-app/pull/653), [api#984](https://github.com/FORHU/fox-passport-republic-api/issues/984) | rmValdez |
| 2026-12-29 | 10, 12 | Contrast fix opened after a scan of 25 pages | [app#651](https://github.com/FORHU/fox-passport-republic-app/pull/651) | rmValdez |
| 2026-12-29 | 8 | **Reopened:** maps send usage events to Mapbox, which the first check missed | [app#648](https://github.com/FORHU/fox-passport-republic-app/issues/648) | rmValdez |
| 2026-12-29 | 5, 6 | Checkout policy and agreement box verified on event, venue, gear and service with Stripe test payments; boxes stay open until merged | [test record](https://github.com/FORHU/fox-passport-republic-app/pull/643#issuecomment-8171680490) | rmValdez |
| 2026-12-29 | 1, 2, 5, 6, 9, 15 | Fixes opened; boxes stay open until merged | [app#643](https://github.com/FORHU/fox-passport-republic-app/pull/643) | rmValdez |
| 2026-12-29 | All | First check; boxes ticked where the code or a record proves them | Commits and CI run named at the top | rmValdez |

[privacy]: https://github.com/FORHU/fox-passport-republic-app/blob/c5ffb56b/src/app/privacy/page.tsx
[terms]: https://github.com/FORHU/fox-passport-republic-app/blob/c5ffb56b/src/app/terms/page.tsx
[terms-organizer]: https://github.com/FORHU/fox-passport-republic-app/blob/c5ffb56b/src/app/terms/page.tsx#L127
[terms-refund]: https://github.com/FORHU/fox-passport-republic-app/blob/c5ffb56b/src/app/terms/page.tsx#L192
[modal]: https://github.com/FORHU/fox-passport-republic-app/blob/c5ffb56b/src/features/auth/components/TermsPrivacyModal.tsx
[modal-organizer]: https://github.com/FORHU/fox-passport-republic-app/blob/c5ffb56b/src/features/auth/components/TermsPrivacyModal.tsx#L299
[cookies]: https://github.com/FORHU/fox-passport-republic-app/blob/c5ffb56b/src/app/cookies/page.tsx
[cookies-draft]: https://github.com/FORHU/fox-passport-republic-app/blob/c5ffb56b/src/app/cookies/page.tsx#L130
[data-deletion]: https://github.com/FORHU/fox-passport-republic-app/blob/c5ffb56b/src/app/data-deletion/page.tsx
[footer]: https://github.com/FORHU/fox-passport-republic-app/blob/c5ffb56b/src/features/landing/components/sections/LandingFooter.tsx#L55
[cancel]: https://github.com/FORHU/fox-passport-republic-app/blob/c5ffb56b/src/features/booking/components/CancelBookingModal.tsx#L177
[guarantee]: https://github.com/FORHU/fox-passport-republic-app/blob/c5ffb56b/src/features/booking/components/CheckoutClient.tsx#L362
[guarantee-venue]: https://github.com/FORHU/fox-passport-republic-app/blob/c5ffb56b/src/features/booking/components/VenueCheckoutClient.tsx#L563
[free48]: https://github.com/FORHU/fox-passport-republic-app/blob/c5ffb56b/src/app/event/%5BeventId%5D/_components/EventVenueOverview.tsx#L158
[signup]: https://github.com/FORHU/fox-passport-republic-app/blob/c5ffb56b/src/features/auth/components/SignupForm.tsx#L482
[schema]: https://github.com/FORHU/fox-passport-republic-app/blob/c5ffb56b/src/shared/lib/schema.ts#L102
[mapbox]: https://github.com/FORHU/fox-passport-republic-app/blob/c5ffb56b/src/shared/components/ui/MapBoxViewImpl.tsx#L160
[eslint]: https://github.com/FORHU/fox-passport-republic-app/blob/c5ffb56b/eslint.config.mjs#L89
[a11y-test]: https://github.com/FORHU/fox-passport-republic-app/blob/c5ffb56b/src/__tests__/auth/authModalA11y.test.tsx
[contrast]: https://github.com/FORHU/fox-passport-republic-app/blob/c5ffb56b/src/__tests__/ui/lightThemeContrast.test.ts#L125
[verified]: https://github.com/FORHU/fox-passport-republic-app/blob/c5ffb56b/src/features/landing/how/HowItWorksLanding.tsx#L224
[invest]: https://github.com/FORHU/fox-passport-republic-app/blob/c5ffb56b/src/features/investment/components/CreateInvestmentWizard.tsx#L641
[photos]: https://github.com/FORHU/fox-passport-republic-app/blob/c5ffb56b/src/features/landing/journey/data.ts#L395
[identity]: https://github.com/FORHU/fox-passport-republic-api/blob/08e47513/prisma/schema/identity.prisma#L310
[review]: https://github.com/FORHU/fox-passport-republic-api/blob/08e47513/src/modules/review/review.service.ts#L154
[seed]: https://github.com/FORHU/fox-passport-republic-api/blob/08e47513/prisma/seed.ts#L46
[investment]: https://github.com/FORHU/fox-passport-republic-api/blob/08e47513/src/modules/investment/investment.service.ts#L34
[deletion]: https://github.com/FORHU/fox-passport-republic-api/blob/08e47513/src/modules/account-deletion/account-deletion.service.ts
[mob-register]: https://github.com/FORHU/fox-passport-republic-mobile/blob/f7d0a792/lib/features/auth/presentation/widgets/register_form.dart#L334
[mob-pay]: https://github.com/FORHU/fox-passport-republic-mobile/blob/f7d0a792/lib/features/booking/presentation/widgets/pay_dialogs.dart#L9
[fixed5]: https://github.com/FORHU/fox-passport-republic-app/blob/c5ffb56b/src/features/search/components/EventFoxersSection.tsx#L217
[dead95]: https://github.com/FORHU/fox-passport-republic-app/blob/c5ffb56b/src/features/venue/components/detail/VenueSections.tsx#L78
[dead49]: https://github.com/FORHU/fox-passport-republic-app/blob/c5ffb56b/src/features/venue/components/MobileVenueDetail.tsx#L35
