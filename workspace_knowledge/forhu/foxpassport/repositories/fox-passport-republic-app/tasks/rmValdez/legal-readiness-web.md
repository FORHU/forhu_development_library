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
| [app#642](https://github.com/FORHU/fox-passport-republic-app/issues/642) | [Ratings, policy text, checkout box](accurate-claims-checkout-terms.md) | [app#643](https://github.com/FORHU/fox-passport-republic-app/pull/643) open; needs a person's review |
| [app#644](https://github.com/FORHU/fox-passport-republic-app/issues/644) | [Success page after gear and service payments](item-checkout-success.md) | [app#645](https://github.com/FORHU/fox-passport-republic-app/pull/645) open; CI passed |
| [app#646](https://github.com/FORHU/fox-passport-republic-app/issues/646) | Form labels | [app#647](https://github.com/FORHU/fox-passport-republic-app/pull/647) open; CI passed |
| [app#648](https://github.com/FORHU/fox-passport-republic-app/issues/648) | Cookie page, outside services | [app#649](https://github.com/FORHU/fox-passport-republic-app/pull/649) open; CI passed |
| [app#650](https://github.com/FORHU/fox-passport-republic-app/issues/650) | Text contrast and three small findings | [app#651](https://github.com/FORHU/fox-passport-republic-app/pull/651) open; CI passed |
| [app#652](https://github.com/FORHU/fox-passport-republic-app/issues/652) | Payment, perk and deletion claims | [app#653](https://github.com/FORHU/fox-passport-republic-app/pull/653) open; CI passed |
| [app#654](https://github.com/FORHU/fox-passport-republic-app/issues/654) | Company details, empty until confirmed | [app#655](https://github.com/FORHU/fox-passport-republic-app/pull/655) open; CI passed |
| [app#656](https://github.com/FORHU/fox-passport-republic-app/issues/656) | Dashboards, calendar, application choices | [app#657](https://github.com/FORHU/fox-passport-republic-app/pull/657) open; CI passed |
| [app#658](https://github.com/FORHU/fox-passport-republic-app/issues/658) | Unused images deleted | [app#659](https://github.com/FORHU/fox-passport-republic-app/pull/659) open; CI passed |
| [app#660](https://github.com/FORHU/fox-passport-republic-app/issues/660) | Privacy page and sign-up text list all the data | [app#661](https://github.com/FORHU/fox-passport-republic-app/pull/661) open |
| [app#662](https://github.com/FORHU/fox-passport-republic-app/issues/662) | Review picker, notification list, photo strip | [app#663](https://github.com/FORHU/fox-passport-republic-app/pull/663) open |

The PRs can merge in any order: a local merge of all eleven branches passed 2,440 tests. Each branch is pushed; locks are held by `claude` until its merge.

**Next, in order:**
1. Consent on Web, once Codex has the endpoints on a branch. Contract and open questions: [api#982](https://github.com/FORHU/fox-passport-republic-api/issues/982#issuecomment-8173283168). Then compare with Mobile.
2. After each merge: tick the checklist with evidence and release the lock.
3. Accessibility: most dialogs, later application steps, and the covered map credit button on `/admin/map`.

Done: claims review (app#652) and the [image inventory](../../../../audits/image-sources.md).

## Decisions needed

- Lawyer, Owner: do Mapbox's usage events need consent?
- Management: the FoxPassport Guarantee, the company details, and the five questions in the [refund draft](../../../../audits/refund-page-draft.md).
- Clyde: remove the unused images from the AWS bucket after [app#659](https://github.com/FORHU/fox-passport-republic-app/pull/659) merges ([list](../../../../audits/image-sources.md)).
