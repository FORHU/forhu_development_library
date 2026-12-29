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
| [app#652](https://github.com/FORHU/fox-passport-republic-app/issues/652) | Payment, perk and deletion claims | [app#653](https://github.com/FORHU/fox-passport-republic-app/pull/653) open; CI running at this checkpoint |

The PRs don't conflict with each other and can merge in any order. Each branch is pushed; locks are held by `claude` until its merge.

**Next, in order:**
1. Company details: one place in the code for the address and registration number, showing nothing until management confirms them.
2. Consent on Web, once Codex publishes the contract on [api#982](https://github.com/FORHU/fox-passport-republic-api/issues/982). Then compare with Mobile.
3. Accessibility scan of checkout, admin, creator dashboard and application forms.
4. After each merge: tick the checklist with evidence and release the lock.

Done: claims review (app#652) and the [image inventory](../../../../audits/image-sources.md).

## Decisions needed

- Lawyer, Owner: do Mapbox's usage events need consent?
- Management: the FoxPassport Guarantee, and the company details.
- Owner: when is a gear or service provider paid ([api#984](https://github.com/FORHU/fox-passport-republic-api/issues/984))?
- Owner: may the unused images be deleted ([list](../../../../audits/image-sources.md))?
