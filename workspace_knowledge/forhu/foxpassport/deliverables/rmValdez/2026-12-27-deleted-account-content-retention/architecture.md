---
title: What happens to a deleted account's content (proposal for api#794 part 3)
status: proposed
created_by: rmValdez
updated_by: [rmValdez]
updated: 2026-12-27
---

# What happens to a deleted account's content

**Status: direction approved 2026-12-27 (privacy-first); legal periods Pending counsel.** The detailed audit and build plan is [implementation-plan.md](implementation-plan.md). Original proposal below: Written by Claude on 2026-12-27, from the code on API `staging` `5b1331c5`. Nothing here is built. The steps are in [deliverables.md](deliverables.md), and a plain explanation is in [diagrams.md](diagrams.md).

This is not legal advice. The retention periods below are proposals; counsel should confirm the statutory ones (Philippine Data Privacy Act RA 10173, tax and payment record keeping) before they become policy.

## What deletion does today

From `account-deletion.service.ts` (api#684, decision 2b; D3, 2026-12-15):

- **Removed:** sign-ins; name, username, phone, address, photo, bio and links; the email (replaced by an undeliverable placeholder); the QR and referral codes; private ID documents (objects and keys); follows, blocks, favourites, notifications and unsent email.
- **Archived:** the person's listings.
- **Kept under "Deleted User":** bookings, invoices, payments, refunds, payouts, reviews, conversations, ledger rows. Posts, comments, media tags, voice comments and chat messages are also kept unchanged.
- **Refused:** deletion while business or financial obligations are open (DEC-005).

**The gap (api#794 part 3):** a post's text, photo, video or voice can identify the person even under "Deleted User". A voice recording is biometric-like personal data.

## Proposed rule

> The person's own public expression goes. Records other people rely on stay, without anything that identifies the person.

| Content (model) | Proposal | Why |
|---|---|---|
| Feed posts (`Post`), with their media (`File`) and resurfacing | **Remove** from all reads at deletion; purge the objects after the grace period | Pure self-expression; nobody else's record depends on it |
| Reposts and shares *of* their posts by others | The other person's repost shows "This post was removed" | The reposter keeps their own row |
| Comments (`PostComment`), voice comments included | **Remove** text and audio. Replies from others stay under a "Comment removed" placeholder | A thread stays readable without the deleted person's words |
| Media tags of them in others' posts (`PostMediaTag`) | **Delete the tag** | The photo belongs to the poster; the link to the person goes |
| Likes, views, saves, hides | **Delete** | No value without the person; counts recalculate |
| Chat messages (`Message`) | **Keep text** for the other participants, under "Deleted User". **Remove voice messages and attachments** (placeholder "Voice message removed") | The other side's conversation stays whole; audio and images are the most identifying |
| Voice requests and hellos (`VoiceRequest`) | **Remove audio**; keep the row for the voice-token ledger | Ledger integrity (`VoiceEntry`) |
| Reviews they wrote (`Review`, replies) | **Keep rating and text** under "Deleted User"; **remove attached photos** | Marketplace integrity: suppliers' ratings shouldn't change when a reviewer leaves |
| Reviews about their listings | Keep (the listing is archived) | Other people's words |
| Reports they filed or that name them (`Report`), `AuditLog` | **Keep**, minimised to ids | Abuse handling and accountability |
| Bookings, invoices, payments, refunds, payouts, ledgers | **Keep** for the statutory period (Pending counsel), then minimise | Legal and financial records |

### Timing

1. **At deletion (immediate):** everything marked *Remove* disappears from every read, Web and Mobile alike, the same moment the identity is scrubbed.
2. **Grace period: 30 days.** Stored objects (photos, video, audio) and removed text are kept hidden and recoverable only for abuse or legal investigation, never shown.
3. **After 30 days:** a purge job deletes the objects from storage and blanks the removed rows' text.
4. **Legal hold:** an admin can set a hold on an account during an open report or legal request. The purge skips held accounts until the hold is lifted, and both steps are audited.
5. **Backups:** purged data leaves backups when they age out. The backup retention period is **Pending** (not found in the repos; ask whoever runs AWS).

### What this doesn't change

- DEC-005: an account with open obligations still can't be deleted.
- Referral rules from api#794 part 1 and the author flags from part 2.

## Decisions needed from the owner

1. Agree with the rule above, or keep everything (today's behaviour).
2. Chat text: keep it for the other participants (proposed), or remove it too.
3. Reviews: keep rating and text (proposed), or remove the text and keep only the rating.
4. Grace period length (30 days proposed).
5. Who reviews the statutory retention periods (counsel).
6. Mentions: other people's posts can still show the deleted person's old `@handle` as text (it now leads to a "not found" page). Leave the text as written (proposed: it's the other person's words), or blank the handle.

## Collisions

- api#794 parts 1 and 2 are on `staging` (D3). This would extend `anonymize` and add a purge job; no open PR touches `account-deletion.service.ts` (checked 2026-12-27).
- Mobile and Web need placeholders ("Comment removed", "Voice message removed", "This post was removed") and must stop linking `isDeleted` authors (api#794 part 2).
