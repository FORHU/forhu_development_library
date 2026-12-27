---
title: Deleted account content retention: implementation plan (api#794 part 3)
status: proposed
created_by: rmValdez
updated_by: [rmValdez]
updated: 2026-12-27
---

# Implementation plan: privacy-first account deletion

**Status: plan only.** The owner approved the direction on 2026-12-27: delete what is personal, keep what the marketplace, money and the law need. Nothing here is built. No irreversible deletion ships, and no legal retention period is final, until (a) the owner approves this design and (b) counsel confirms the periods marked **Pending counsel**.

Written by Claude on 2026-12-27 from API `staging` `23349da6` (fetched from `origin` the same day). Web and Mobile references are from `staging` `99e06ef1` and `59474390`. Design and decisions: [architecture.md](architecture.md). Plain explanation: [diagrams.md](diagrams.md). This is not legal advice.

## 1. What deletion already does (baseline)

`AccountDeletionService.anonymize` (api#684, D3), in one database transaction:

- Revokes every session and sign-in account; deletes verification tokens.
- Scrubs the user row (name → "Deleted User", email → undeliverable placeholder, username, phone, address, photo, bio, links, codes, roles) and the profile row's photo, phone and address. Sets `deletedAt`.
- Deletes follows, blocks, favourites, the person's own notifications and their unsent mail; rewrites the address on sent mail.
- Archives their venues, gear, services, packages and places. Voids unearned referrals.
- Marks private ID files deleted. After the transaction, deletes those objects from the media bucket and clears the user, passport and leaderboard caches.
- Refuses while obligations are open (DEC-005): live bookings either side, disputes, active appointments, pending refunds and payouts, active investments.

Public reads already 404 for deleted profiles and passports, and authors carry `isDeleted` so Web and Mobile stop linking them (api#794 parts 1–2, D3).

## 2. Audit: where personal data is left after today's deletion

### 2.1 Database rows that point at the user (rows stay, user row is kept)

| Area | Models | Left behind today | Plan |
|---|---|---|---|
| Feed | `Post` (content, `mediaUrls`, location city/province), `PostComment` (content, `voiceUrl`), `PostMediaTag`, `PostLike`, `PostShare`, `PostView`, `SavedPost`, `HiddenPost`, `CommentLike`, `PollVote` | Everything, unchanged | Remove (§3.3) |
| Reels and video | Posts whose `mediaUrls` point at the video bucket; `FacebookShare` (permalink, page name) | Everything | Remove media; keep share rows minimised (§3.3) |
| Voice | `VoiceRequest` (`helloUrl`, waveform), `PostComment.voiceUrl`, `Message` voice (`type`, waveform, URL in `content`/`attachmentUrls`) | Audio stays reachable | Remove audio, keep ledger rows (§3.4) |
| Chat | `Message` (content, `attachmentUrls`), `MessageReaction`, `ConversationParticipant`, `ConversationRead`, `ConversationSettings`, `Conversation.guest/userA/userB` | Everything | Keep text under "Deleted User"; remove attachments (§3.4) |
| Reviews | `Review` (comment, sub-ratings), `ReviewReply`, `ReviewHelpfulVote` | Everything | Keep rating and text anonymised; remove photos (§3.5) |
| Passport and rewards | `Passport` (coins, purchased coins, perks), `PassportStamp`, `UserBadge`, `RewardEvent`, `RewardLifecycle`, `CoinRedemption`, `PerkRedemption`, `OrganizerEventXp`, `UserOnboarding` | Everything (profile and passport reads 404) | Remove associations, keep money-bearing ledger rows (§3.6) |
| Voice tokens | `VoiceBalance`, `VoiceEntry`, `WalletPurchase` | Everything | Keep: payment records (§3.7) |
| Marketplace | `Booking`, `AssetBooking`, `ServiceBooking`, `BookingAttendee`, `BookingEditRequest`, `Event`, bids and transactions, `MatchRequest`/`MatchQuote`, `PackageApplication`, `Waitlist`, `InvitationClaim`, `PublicEventAgreement`, `PublicEventDeparture` | Kept under "Deleted User" | Keep (§3.7) |
| Money | `Invoice`, `Payment`, `Refund`, `Payout`, `PayoutHold`, `PaymentAccount` (Stripe ids), `Voucher`, `VoucherRedemption`, `Promotion` | Kept | Keep for the statutory period (§3.7) |
| Accountability | `Report`, `AuditLog` (`actorEmail`, `targetEmail`, metadata), `IdentityVerification` (files already removed) | Kept with real email in `AuditLog` | Keep, minimise (§3.8) |
| Third-party grants | `FacebookConnection` (encrypted user and page tokens, Facebook name) | **Kept; grant stays active at Meta** | Revoke and delete at deletion: api#901, see §6 |
| Other profile data | `PartnerProfile` (business name, location), `FoxerSpecialization`, `FoxerUnavailability`, `UserActivity`, `UserSettings`, `RoleRequest`, `ProviderSpecialtySuggestion`, `Appointment`, `VenueEventFoxerAffiliation`, `FundingRequest`, `PartnershipProposal` | Kept | Delete personal rows; keep ones tied to money or another person's record (§3.2) |
| Mail | `EmailOutbox.payload` (names, event details) for sent mail | Address rewritten, payload kept | Blank payload after the grace period (§3.8) |

### 2.2 Notifications sent to other people

Stored notifications freeze the actor's name and a text preview, for example "&lt;name&gt; commented on your post: &lt;preview&gt;", "&lt;name&gt; mentioned you", "&lt;name&gt; sent you a message request", "&lt;name&gt; sent you a match request". Deletion removes only notifications *to* the person.

Only some notification types record who acted (`metadata.authorId` on comments; follow and message notifications use other keys; mentions and tags don't record it consistently). **Plan:** every new notification records `metadata.actorId`; at deletion, notifications whose `actorId` (or the legacy keys) is the person are rewritten to "Deleted User" and lose the preview. Older rows without an actor key cannot be found reliably: they age out under the notification retention rule (Pending decision 7).

### 2.3 Stored objects

- All user uploads, including converted voice messages, live under `users/<userId>/uploads/` (`S3Svc.uploadPrefix`), in the media bucket (`AWS_S3_BUCKET`) and the video bucket (`AWS_S3_VIDEO_BUCKET`). A purge can list and delete by prefix in both buckets.
- Deletion today removes only private ID documents, and only from the media bucket.
- URLs already copied into other people's rows (a repost's `mediaUrls`, a forwarded message's `attachmentUrls`, `FacebookShare.permalinkUrl`) keep pointing at the object: deleting the object makes them dead links, which the clients must render as removed media.
- Media served through CloudFront: purge must also invalidate cached copies, or they stay reachable until the CDN TTL ends. Whether media URLs are signed or public is **Pending** (the CloudFront signed-link check is still open in the security audit).
- Videos already posted to Facebook stay on Facebook; FoxPassport cannot delete them after the grant is revoked. Privacy policy text must say so.

### 2.4 Caches

Redis caches with versioned namespaces (`src/utils/cache-namespaces.ts`). Deletion clears `user`, `passport` and `leaderboard`. Not cleared: `asset`, `service`, `venue` (5 min), `event-template` and `review` (2 min), `follow` (60 s), `admin` (30 s). For up to 5 minutes, archived listings and reviews can still show the person's old name. **Plan:** clear those namespaces too (low-risk change, see §6).

### 2.5 Search indexes

No external search engine (no Meilisearch, Algolia, Elasticsearch or OpenSearch in `package.json`; no Postgres full-text columns). Search runs as database queries, so removal from rows is removal from search. Mobile keeps recent searches on the device only (`SharedPreferences` key `search_recent_v1`, Mobile `lib/features/search/data/search_suggestions.dart`). The key is the same for every account and nothing clears it at sign-out or deletion, so the next person signed in on that phone sees them: defect, see §6.

### 2.6 API responses and clients

- Author objects already carry `isDeleted`; Web and Mobile drop the profile link (api#794 part 2).
- New placeholders the API must return and both clients must render: "This post was removed", "Comment removed", "Voice message removed", "Attachment removed", removed media in reposts and forwarded messages.
- Mobile caches: images and audio in the device cache stay until evicted; the app must not resurrect removed content from offline state (feed and chat caches refresh on open).

### 2.7 Indirect identification that survives anonymisation

- **Review text and chat text** can name the person ("I'm Juan, the drummer"). Kept by decision (marketplace integrity, the other side's record). Mitigation: the reported-content flow can still remove a specific text on request; no automatic text scanning.
- **Historical usernames**: other people's posts and comments contain `@handle` as plain text (no structured mention table; `MENTION_PATTERN` in `feed.service.ts` only notifies at write time). Decision 6 recommends leaving the text. Because `username` is set to null, the handle becomes free: someone else could register it and inherit old mentions. **Plan:** keep a hashed tombstone of released handles and refuse to reissue them for the grace period plus a cooling-off period (Pending decision 8).
- **URLs** with the user id in the path (`users/<userId>/uploads/...`) persist in other people's copied rows. After purge they are dead links; the id itself is an internal UUID with no other data behind it.
- **Location on posts** (`locationCity`, `locationProvince`) goes with the post.
- **Audit log emails** (`AuditLog.actorEmail`, `targetEmail`) keep the real address; see §3.8.

## 3. Design by requirement

### 3.1 Immediate deactivation and session revocation (exists)

Keep today's behaviour. Add: clear the remaining caches (§2.4) and revoke the Facebook grant (§6). The account is unusable the moment the transaction commits.

### 3.2 Public profile and personal information (mostly exists)

Already scrubbed: user and profile rows. Add, in the deletion transaction: delete `PartnerProfile`, `FoxerSpecialization`, `FoxerUnavailability`, `UserActivity`, `UserSettings`, `UserOnboarding`, pending `RoleRequest` and pending `ProviderSpecialtySuggestion`. Keep rows another person or the ledger relies on (`Appointment` history, affiliations, funding and partnership records) with the user shown as "Deleted User".

### 3.3 Posts, comments, reels, media and photo tags (new)

- New nullable column `removedAt` on `Post` and `PostComment`.
- At deletion: set `removedAt` on the person's posts and comments; delete their `PostMediaTag` rows *and tags of them on other people's posts*, likes, saves, hides, views, shares, poll votes and comment likes; recount counters on affected posts.
- Every feed, profile, post, comment, reel and search read filters `removedAt: null`. A comment with replies from others returns a "Comment removed" slot; a repost of a removed post returns "This post was removed".
- Stored media are not deleted at once; they wait for the purge (§3.10).

### 3.4 Chat (new)

- Keep `Message.content` text for the other participants; the sender shows as "Deleted User" with no profile link.
- New nullable `Message.removedAt` for voice messages and messages with attachments: the read returns "Voice message removed" / "Attachment removed" and no URL from the moment of deletion. `VoiceRequest.helloUrl` is hidden the same way; the row stays for the voice-token ledger.
- Reactions by the person are deleted; read markers and settings rows are deleted.
- **Exception:** attachments in a conversation linked to an open report, dispute or legal hold are kept until it closes (§3.11).

### 3.5 Reviews (new, small)

Keep rating, sub-ratings and text under "Deleted User" (no link). Delete the person's helpful votes. Review photos, if any are stored with the review or its post, follow §3.3. Ratings and supplier averages do not change.

### 3.6 Passport, stamps, rewards and achievements (new)

- Delete `PassportStamp`, `UserBadge`, `OrganizerEventXp`, `UserOnboarding`, `RewardLifecycle` and unearned `RewardEvent` rows.
- Keep `Passport` coin balances only as far as they carry money: **purchased coins and voice-token balances are paid value.** Today deletion silently forfeits them and DEC-005 does not block it. Pending decision 9: refund, block deletion until spent or refunded, or forfeit with explicit consent in the deletion confirmation.
- Keep `CoinRedemption`, `PerkRedemption`, `VoiceEntry`, `WalletPurchase` as ledger rows under "Deleted User".

### 3.7 Marketplace and financial records (exists, keep)

Bookings, attendees, edit requests, events, bids and transactions, invoices, payments, refunds, payouts, holds, vouchers and Stripe ids stay under "Deleted User". After the statutory period (**Pending counsel**; Philippine tax records are commonly cited at 10 years, NIRC section 235, to be confirmed), a later minimisation job can drop free-text fields (special requests, notes) while keeping amounts, dates and ids.

### 3.8 Accountability records (exists, minimise)

- `Report`, `AuditLog` and `IdentityVerification` rows stay. `AuditLog.actorEmail`/`targetEmail` for the deleted person are replaced with the placeholder after the grace period (the user id stays for accountability).
- `EmailOutbox.payload` of sent mail is blanked after the grace period; `kind`, status and timestamps stay.

### 3.9 Mentions (new, small)

There is no structured mention table. Decision 6: other people's text stays as written. At deletion, notifications that mention or were sent by the person are rewritten (§2.2). Released handles are tombstoned (§2.7). If structured mentions are added later, they render as "Deleted User" with no link.

### 3.10 Grace period and permanent deletion

- **30 days (proposed)** from `deletedAt`. During it, removed rows and objects are hidden from every read and reachable only by a support/legal role through an audited admin path.
- **Purge job** (daily, idempotent, batched): for accounts past the grace period with no legal hold:
  1. delete objects under `users/<userId>/uploads/` in both buckets (and listed object keys outside the prefix, if any), then invalidate CDN paths;
  2. blank `content`, `mediaUrls`, `voiceUrl`, waveforms and URLs on removed posts, comments, voice messages and hellos (rows can be hard-deleted where no other row references them);
  3. minimise audit and outbox rows (§3.8);
  4. write one `AuditLog` entry per account with counts, and set `User.purgedAt`.
- A failed object deletion is retried next run and alerts after three failures (like `[ACCOUNT-DELETION-ATTENTION]`), never skipped silently.
- Backups: purged data leaves backups when they age out. Backup retention is **Pending** (owner of AWS).

### 3.11 Legal holds and exceptions

- `User.legalHoldUntil` (or a `LegalHold` table with reason, set by, set at, cleared at). Admin-only endpoints to set and clear, behind a new permission, both audited.
- Purge skips held accounts. Reads stay hidden during a hold.
- Exceptions documented in the retention table: open report, open dispute, chargeback, legal request, statutory financial retention.

## 4. Schema changes (one migration)

- `Post.removedAt`, `PostComment.removedAt`, `Message.removedAt`: nullable timestamps, indexed with the author or sender.
- `User.purgedAt`, `User.legalHoldUntil` (or `LegalHold` model).
- `ReleasedHandle` (hash, releasedAt), if decision 8 is accepted.
- No column is dropped; all changes are additive and reversible.

## 5. Delivery slices

Each slice is a separate PR with tests; slices 1–3 are reversible (nothing is destroyed) and can ship before counsel confirms periods.

1. **Hide, don't destroy (API):** migration; `removedAt` set at deletion; reads filter; placeholders; associations removed (§3.2, 3.3, 3.4 hide, 3.5, 3.6 except balances); notifications rewritten; caches cleared. Tests listed in §7.
2. **Clients (Web, Mobile):** placeholders, removed media in reposts and forwards, no links for deleted authors, offline caches refresh.
3. **Legal hold (API, admin Web):** model, permission, endpoints, audit.
4. **Purge job (API):** irreversible. **Ships only after owner and counsel approval.** Dry-run mode first, logging what it would delete, run on staging data.
5. **Docs:** privacy policy and retention table (owner and counsel).

## 6. Defects found by this audit (fix independently of the policy)

- **Facebook grant survives deletion:** `anonymize` never calls the disconnect path, so the encrypted user and page tokens stay stored and the grant stays active at Meta. Filed as api#901; the fix revokes best effort and deletes the row.
- **Pending gear and service refunds don't block deletion:** the DEC-005 check counts only package refunds (`refund.booking.userId`). Filed as api#902.
- **Listing, review and follow caches not cleared at deletion:** bounded (≤ 5 minutes); low.
- **Mobile recent searches outlive the account on the device:** shared key, never cleared at sign-out or deletion. Filed as mobile#804.

## 7. Tests the slices must add

- Removal is visible at once in feed, profile, post, comments, reels, search, chat, notifications; on Web and Mobile.
- Others' replies, chat text and reviews survive under "Deleted User" without links.
- Tags of the person on others' posts are gone; counters recount.
- Financial rows and supplier ratings are unchanged before and after.
- DEC-005 still refuses with any open obligation, including item refunds.
- Held accounts are never purged; purge is idempotent; a failed object delete is retried and alerted.
- Purged objects return 404 from storage (LocalStack in CI) and CDN paths are invalidated.

## 8. Decisions still open

Decisions 1–4 and 6 in [architecture.md](architecture.md) are settled by the approved direction (privacy-first; chat text kept; reviews kept; 30 days proposed; mentions left as written). Still open:

5. Counsel: statutory periods for financial and tax records, and whether chat attachments must be kept for any reason.
7. How long ordinary notifications are kept (proposed 12 months), which also ages out old notifications without an actor key.
8. Whether released usernames are blocked from reuse, and for how long (proposed 1 year).
9. Paid balances at deletion: refund, block, or forfeit with consent.
10. Backup retention period (AWS owner).
