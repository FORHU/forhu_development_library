---
title: Legal readiness, Web
status: in progress
updated: 2026-12-29
created_by: rmValdez
updated_by: []
owner: rmValdez
assigned_agent: claude
priority: 1
dependencies: [fox-passport-republic-api#982, fox-passport-republic-api#983]
pr_mode: auto
---

# Legal readiness, Web

## Status and resume point

Ordered by rmValdez, 2026-12-29. Source of truth for what is left: the [checklist](../../../../audits/legal-readiness-checklist.md). No merge to `main`, no deployment, no invented legal text or company details.

| Issue | Work | State |
|---|---|---|
| [app#642](https://github.com/FORHU/fox-passport-republic-app/issues/642) | [Ratings, policy text, checkout box](accurate-claims-checkout-terms.md) | [app#643](https://github.com/FORHU/fox-passport-republic-app/pull/643) merged to `staging` |
| [app#644](https://github.com/FORHU/fox-passport-republic-app/issues/644) | [Success page after gear and service payments](item-checkout-success.md) | [app#645](https://github.com/FORHU/fox-passport-republic-app/pull/645) merged to `staging` |
| [app#646](https://github.com/FORHU/fox-passport-republic-app/issues/646) | Form labels | [app#647](https://github.com/FORHU/fox-passport-republic-app/pull/647) merged to `staging` |
| [app#648](https://github.com/FORHU/fox-passport-republic-app/issues/648) | Cookie page, outside services | [app#649](https://github.com/FORHU/fox-passport-republic-app/pull/649) merged to `staging` |
| [app#650](https://github.com/FORHU/fox-passport-republic-app/issues/650) | Text contrast and three small findings | [app#651](https://github.com/FORHU/fox-passport-republic-app/pull/651) merged to `staging` |
| [app#652](https://github.com/FORHU/fox-passport-republic-app/issues/652) | Payment, perk and deletion claims | [app#653](https://github.com/FORHU/fox-passport-republic-app/pull/653) merged to `staging` |
| [app#654](https://github.com/FORHU/fox-passport-republic-app/issues/654) | Company details, empty until confirmed | [app#655](https://github.com/FORHU/fox-passport-republic-app/pull/655) merged to `staging` |
| [app#656](https://github.com/FORHU/fox-passport-republic-app/issues/656) | Dashboards, calendar, application choices | [app#657](https://github.com/FORHU/fox-passport-republic-app/pull/657) merged to `staging` |
| [app#658](https://github.com/FORHU/fox-passport-republic-app/issues/658) | Unused images deleted | [app#659](https://github.com/FORHU/fox-passport-republic-app/pull/659) merged to `staging` |
| [app#660](https://github.com/FORHU/fox-passport-republic-app/issues/660) | Privacy page and sign-up text list all the data | [app#661](https://github.com/FORHU/fox-passport-republic-app/pull/661) merged to `staging` |
| [app#662](https://github.com/FORHU/fox-passport-republic-app/issues/662) | Review picker, notification list, photo strip | [app#663](https://github.com/FORHU/fox-passport-republic-app/pull/663) merged to `staging` |

| [app#664](https://github.com/FORHU/fox-passport-republic-app/issues/664) | FoxPassport Guarantee removed | [app#665](https://github.com/FORHU/fox-passport-republic-app/pull/665) merged to `staging` |
| [app#666](https://github.com/FORHU/fox-passport-republic-app/issues/666) | Payment dialog focus, unrated dashboard, admin map | [app#667](https://github.com/FORHU/fox-passport-republic-app/pull/667) merged to `staging` |
| [app#668](https://github.com/FORHU/fox-passport-republic-app/issues/668) | Every pop-up is a dialog with keyboard focus | [app#669](https://github.com/FORHU/fox-passport-republic-app/pull/669) open; builds on [app#667](https://github.com/FORHU/fox-passport-republic-app/pull/667), same worktree |
| [app#671](https://github.com/FORHU/fox-passport-republic-app/issues/671) | Keyboard focus in applications and ID uploads | [app#672](https://github.com/FORHU/fox-passport-republic-app/pull/672) open |
| [app#675](https://github.com/FORHU/fox-passport-republic-app/issues/675) | When a Foxer is paid, and why a payout waits | [app#676](https://github.com/FORHU/fox-passport-republic-app/pull/676) open; merge after [api#998](https://github.com/FORHU/fox-passport-republic-api/pull/998) |
| [app#673](https://github.com/FORHU/fox-passport-republic-app/issues/673) | Cookies from Stripe's payment form | [app#674](https://github.com/FORHU/fox-passport-republic-app/pull/674) open |

Merged 2026-12-29 on the owner's order ("Merge verified, non-blocked PRs into staging"). `staging` `17e717fd`: 2,458 tests, types and architecture pass. Locks released; issues stay open at "Merged at staging". Nothing on `main`.

Second merge the same day ("merge everything to staging"): [app#667](https://github.com/FORHU/fox-passport-republic-app/pull/667), [app#669](https://github.com/FORHU/fox-passport-republic-app/pull/669), [app#672](https://github.com/FORHU/fox-passport-republic-app/pull/672), [app#674](https://github.com/FORHU/fox-passport-republic-app/pull/674), [app#676](https://github.com/FORHU/fox-passport-republic-app/pull/676) and [api#998](https://github.com/FORHU/fox-passport-republic-api/pull/998). Web `staging` `9f4b3053`: 2,477 tests, types, lint and architecture pass. Nothing on `main`.

**Next, in order:**
1. Marketing claims beyond the keyword search.
2. Choose a booking by keyboard.
3. Review Ian's PRs: [api#992](https://github.com/FORHU/fox-passport-republic-api/pull/992), [mobile#833](https://github.com/FORHU/fox-passport-republic-mobile/pull/833) to [mobile#836](https://github.com/FORHU/fox-passport-republic-mobile/pull/836).
4. Draft PR for the deletion wording, held for the lawyer. Text to start from: the first version of [app#653](https://github.com/FORHU/fox-passport-republic-app/pull/653) and [app#661](https://github.com/FORHU/fox-passport-republic-app/pull/661).
5. Consent on Web, once Codex has the endpoints ([contract](https://github.com/FORHU/fox-passport-republic-api/issues/982)).

**Needs a person:** a real screen reader (NVDA or VoiceOver) on the main journey; the live site after release.

Done: claims review (app#652) and the [image inventory](../../../../audits/image-sources.md).

## Decisions needed

- Lawyer, Owner: do Mapbox's usage events need consent?
- Owner, Lawyer: [bookings made while the Guarantee was shown](../../../../audits/guarantee-affected-bookings.md).
- Management: the company details, and the five questions in the [refund draft](../../../../audits/refund-page-draft.md).
- Clyde: remove the unused images from the AWS bucket (now merged) ([list](../../../../audits/image-sources.md)).
