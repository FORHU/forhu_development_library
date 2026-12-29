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
| [app#668](https://github.com/FORHU/fox-passport-republic-app/issues/668) | Every pop-up is a dialog with keyboard focus | [app#669](https://github.com/FORHU/fox-passport-republic-app/pull/669) merged to `staging` |
| [app#671](https://github.com/FORHU/fox-passport-republic-app/issues/671) | Keyboard focus in applications and ID uploads | [app#672](https://github.com/FORHU/fox-passport-republic-app/pull/672) merged to `staging` |
| [app#675](https://github.com/FORHU/fox-passport-republic-app/issues/675) | When a Foxer is paid, and why a payout waits | [app#676](https://github.com/FORHU/fox-passport-republic-app/pull/676) merged to `staging` |
| [app#673](https://github.com/FORHU/fox-passport-republic-app/issues/673) | Cookies from Stripe's payment form | [app#674](https://github.com/FORHU/fox-passport-republic-app/pull/674) merged to `staging` |

Merged 2026-12-29 on the owner's order ("Merge verified, non-blocked PRs into staging"). `staging` `17e717fd`: 2,458 tests, types and architecture pass. Locks released; issues stay open at "Merged at staging". Nothing on `main`.

Second merge the same day ("merge everything to staging"): [app#667](https://github.com/FORHU/fox-passport-republic-app/pull/667), [app#669](https://github.com/FORHU/fox-passport-republic-app/pull/669), [app#672](https://github.com/FORHU/fox-passport-republic-app/pull/672), [app#674](https://github.com/FORHU/fox-passport-republic-app/pull/674), [app#676](https://github.com/FORHU/fox-passport-republic-app/pull/676) and [api#998](https://github.com/FORHU/fox-passport-republic-api/pull/998). Web `staging` `9f4b3053`: 2,477 tests, types, lint and architecture pass. Nothing on `main`.

Also merged to `staging` on 2026-12-29: [app#681](https://github.com/FORHU/fox-passport-republic-app/pull/681) (saved consent at checkout), [app#683](https://github.com/FORHU/fox-passport-republic-app/pull/683) (choosing dates by keyboard) and [app#685](https://github.com/FORHU/fox-passport-republic-app/pull/685) (price, payout and availability wording). Working branches: none open.

**Next, in order:**
1. Finish the access review for every role. The working notes are kept locally (rmValdez).
2. Booking to payout with made-up data and Stripe test mode, disputes included.
3. The release readiness report.
4. Review [mobile#843](https://github.com/FORHU/fox-passport-republic-mobile/pull/843) once Codex fixes the sign-up message.
5. Deletion wording, held for the lawyer. Text to start from: the first version of [app#653](https://github.com/FORHU/fox-passport-republic-app/pull/653) and [app#661](https://github.com/FORHU/fox-passport-republic-app/pull/661).

### Continue on another computer

1. Switch the library to `docs/rmValdez-foxpassport-workspace` and pull, or run `/resume`.
2. Update the three code clones from `origin/staging`. Last seen: API `87b95fd7`, Mobile `7e20149c`; Web is `staging` with app#685 merged. No finished Claude work is waiting to be pushed.
3. Copy rmValdez's private notes by hand (three files and a read-me). They are not in Git while this library is public. Start with item 1 above from those notes.
4. Create a new worktree from `origin/staging` for each task. Old worktrees were removed; the branches are kept.
5. Task locks don't travel between computers. Before coding, check open pull requests and with Codex.

**Only on the first computer, never pushed:** Codex's `feat/945-agreement-financial-terms` (API) and `test/944-local-pr-integration` (API, Web, Mobile). They are mostly merges of work already on `staging`; the API branches add two small commits. Codex decides whether to push them. Local test settings and databases also have to be set up again.

**Needs a person:** a real screen reader (NVDA or VoiceOver) on the main journey; the live site after release.

Done: claims review (app#652) and the [image inventory](../../../../audits/image-sources.md).

## Decisions needed

- Lawyer, Owner: do Mapbox's usage events need consent?
- Owner, Lawyer: [bookings made while the Guarantee was shown](../../../../audits/guarantee-affected-bookings.md).
- Management: the company details, and the five questions in the [refund draft](../../../../audits/refund-page-draft.md).
- Clyde: remove the unused images from the AWS bucket (now merged) ([list](../../../../audits/image-sources.md)).
