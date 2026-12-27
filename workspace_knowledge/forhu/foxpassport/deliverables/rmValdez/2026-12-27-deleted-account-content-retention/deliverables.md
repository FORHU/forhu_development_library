---
title: Deleted account content retention: steps
status: proposed
created_by: rmValdez
updated_by: [rmValdez]
updated: 2026-12-27
---

# Steps (only after the owner decides)

Design: [architecture.md](architecture.md). The detailed plan, audit and delivery slices (2026-12-27) are in [implementation-plan.md](implementation-plan.md); it supersedes these steps where they differ.

1. **Owner decision** on the five questions in architecture.md. Counsel confirms the statutory periods.
2. **API, schema:** add `removedAt` to `Post`, `PostComment`, `Message` (attachments and voice only) and `Review` photos; add `legalHoldUntil` to `User`. Write a migration.
3. **API, at deletion (`anonymize`):** set `removedAt` on the person's posts, comments and voice content; delete media tags, likes, saves, hides and views; null the voice audio and attachment keys from public reads. Write audit metadata counts.
4. **API, reads:** every feed, comment, chat, search and profile read filters `removedAt`, and returns placeholders where a thread needs a slot.
5. **API, purge job:** after 30 days and no legal hold, delete the stored objects (both buckets) and blank the text, idempotently. Log each run to `AuditLog`.
6. **API, admin:** set and clear a legal hold (permission-guarded and audited).
7. **Tests:** removal is visible at once; others' replies survive; a held account isn't purged; purge is idempotent; financial rows are untouched; DEC-005 still refuses.
8. **Web and Mobile:** the three placeholders; no profile links for `isDeleted` authors.
9. **Docs:** privacy policy text (owner or counsel) and the retention table in project docs.
