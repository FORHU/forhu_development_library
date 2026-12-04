---
title: Guest invitation page and app screen (app#456, mobile#569)
status: active     # active until State is done, then archived
updated: 2026-12-04
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Guest invitation page and app screen (app#456, mobile#569)

## Status and resume point

- **State:** in progress
- **Done so far:** (eyyannnn, 2026-12-04)
  - Email, web and app screens designed on the [design canvas](https://claude.ai/artifact/4rYuv4gZnyLPfpioiedHVb); app screens (invitation, pass, booker's answers) approved.
  - Web page `/invite/[token]` built: envelope opens and the letter comes out into the ticket; autoplays from the email's buttons and sends the answer only when the page is watched; one stamp (Replay fixed); Creator Studio background; account holders see "Your pass is ready".
  - New guests: "You're going" over the ticket on the left; on the right the three steps in a row and a compact sign-up form on the page, with "I'll do it later". Screenshots checked at 1278×943 and 1366×768 with mocked data.
  - Booker's guest list on web: answer badges and Resend.
  - Checks: invitation + auth tests 178/178 before the last wording change, invitation tests 10/10 after it; tsc and lint clean. All uncommitted.
- **Next steps:**
  1. eyyannnn tries a real sign-up from an invitation (email code, log in, onboarding, return to the invitation; and Google).
  2. Run the web checks (`validate`, lint, type-check, tests) and `/code-reviewer`, commit, push, PR (`Closes #456`, link it to the card).
  3. Build the Flutter screens (mobile#569) from the canvas.
  4. A better opening animation if eyyannnn brings an idea.
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace` (pull request: [library#195](https://github.com/FORHU/forhu_development_library/pull/195), merged into `staging` 2026-12-04); `fox-passport-republic-app`: `feat/invitation-page` (from `origin/staging`, nothing committed); `fox-passport-republic-mobile`: no branch yet
- **PR mode:** `auto` (visibility: `ready`; from the project README)
- **Issues:** `fox-passport-republic-app#456` (https://github.com/FORHU/fox-passport-republic-app/issues/456), board status `In progress`; `fox-passport-republic-mobile#569` (https://github.com/FORHU/fox-passport-republic-mobile/issues/569), board status `In progress`
- **Blockers and open questions:** app links need the production domain, Android signing SHA-256, Apple Team ID and store links (parked); the web QR waits for api#605.
- **Last verified:** 2026-12-04

## Objective

Give a guest one invitation to answer on the web or in the app, and turn new guests into accounts at the moment they say yes.

## Affected repositories

- `fox-passport-republic-app`: invitation page, sign-up on it, booker's guest list answers.
- `fox-passport-republic-mobile`: invitation screen, pass, guest answers.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/eyyannnn/2026-12-04-invitation-screens/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/eyyannnn/2026-12-04-invitation-screens/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/eyyannnn/2026-12-04-invitation-screens/diagrams.md)

## Requirements

- **In scope:** [guest invitation screens](../../requirements/guest-invitation-screens.md).
- **Out of scope:** app links, Google Calendar, personal QR (api#605), stamps (api#571).

## Acceptance criteria

See [app#456](https://github.com/FORHU/fox-passport-republic-app/issues/456) and [mobile#569](https://github.com/FORHU/fox-passport-republic-mobile/issues/569).

## Testing requirements

Web: validate, lint, type-check, tests, a real browser sign-up. Mobile: analyze, tests, phone check.

## Dependencies and open questions

API: api#569 (merged), api#570 (in progress).

## Implementation notes

Run web and API vitest from PowerShell on the uppercase `C:\` path.

## QA outcomes

As in the resume point.

## Known limitations

- On screens 768 px tall the sign-up card's bottom edge is cut off; phones scroll.

## Permanent documentation updated

[Guest invitation screens](../../requirements/guest-invitation-screens.md); project [architecture index](../../architecture.md).
