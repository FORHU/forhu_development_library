---
title: Inbox line for sent posts and files, venue on event cards, Venue contact number country code (mobile#537)
status: done
updated: 2026-11-26
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Inbox line, venue on event cards, Venue contact country code (mobile#537)

## Status and resume point

- **State:** done (code and automated checks; waiting for review and merge)
- **Done so far:**
  - Issue mobile#537; branch `fix/web-parity-small` from `staging` in a worktree at `active_workspace/fox-passport-republic-mobile-parity` (eyyannnn, 2026-11-26)
  - Inbox: `Conversation` reads `hasSharedPost`/`hasAttachments`; `preview` gives text, else "Sent a post", else "Sent an attachment" (eyyannnn, 2026-11-26)
  - Venue contact: `TaxCountry.phoneCode`, `internationalPhone`; Country field moved above the contact number with the web's hint; "+code" prefix; draft sends `+<code><number>` without the local 0 (eyyannnn, 2026-11-26)
  - Venue on event cards: already on `staging` (7b0fb5f); noted on the issue (eyyannnn, 2026-11-26)
  - PR [mobile#538](https://github.com/FORHU/fox-passport-republic-mobile/pull/538) → `staging` (`Closes #537`), card in Dev - Done (eyyannnn, 2026-11-26)
- **Next steps:**
  1. Review of mobile#538; on merge, move #537 to To QA; remove the worktree.
  2. Next from the web comparison: service listing preview (web#434), then post counters and Share menu, comment reactions, propose a new event date.
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; `fox-passport-republic-mobile`: `fix/web-parity-small` (pushed, worktree), clean
- **PR mode:** `auto` (visibility: `ready`), from the project README
- **Issues:** `fox-passport-republic-mobile#537` (https://github.com/FORHU/fox-passport-republic-mobile/issues/537), board status `Dev - Done`
- **Blockers and open questions:** none.
- **Last verified:** 2026-11-26

## Objective

Three web features from recent API changes that mobile lacked: api#514 (inbox "Sent a post" / "Sent an attachment"), api#512 (venue name on event cards), api#378 / web#330 (contact number follows the country).

## Affected repositories

- `fox-passport-republic-mobile`: messages, home/event cards, roles (Venue application).

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/eyyannnn/2026-11-26-web-parity-small/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../../../deliverables/eyyannnn/2026-11-26-web-parity-small/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../../../deliverables/eyyannnn/2026-11-26-web-parity-small/diagrams.md)

## Acceptance criteria

- An inbox row whose last message is a post or file without text reads "Sent a post" / "Sent an attachment".
- Browse event cards show "venue · city" when the API sends the venue.
- The Venue contact number is sent with the chosen country's phone code.

## QA outcomes

- gen-l10n, format, `flutter analyze`: no issues; feature isolation: clean.
- `flutter test`: 2016 passed (new inbox preview and contact number tests).
- Not checked on a phone or against the real API.
