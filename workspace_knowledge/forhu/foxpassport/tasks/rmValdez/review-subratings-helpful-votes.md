---
title: Gamification — Review Sub-Ratings, Helpful Votes & Reviewer XP (§9.3)
status: done
updated: 2026-11-06
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
---

# Gamification — Review Sub-Ratings, Helpful Votes & Reviewer XP (§9.3)

Saved in: `workspace_knowledge/forhu/foxpassport/tasks/rmValdez/review-subratings-helpful-votes.md`

## Status and resume point

- **State:** done
- **Done so far:**
  - Verified pre-edit baseline checks on `fox-passport-republic-api` and `fox-passport-republic-app`. (rmValdez, 2026-11-06)
  - Created GitHub Issue [#263](https://github.com/FORHU/fox-passport-republic-api/issues/263) and moved to `In progress` on Board #29 ("FoxPassport"). (rmValdez, 2026-11-06)
  - Added `quality`, `communication`, `value`, `punctuality`, and `helpfulCount` fields to `Review` plus `ReviewHelpfulVote` model and migration `20261106160000_add_review_subratings_and_helpful_votes` in `fox-passport-republic-api`. (rmValdez, 2026-11-06)
  - Implemented `ReviewSvc.toggleHelpfulVote` (`POST /api/v1/reviews/:id/helpful`) with self-vote guard, +2 XP grant via `RewardService.grant` (`action: "review_helpful"`, daily cap 5 votes / 10 XP, idempotent per `${reviewId}:${voterId}`), sub-rating averages (`subRatingAverages`), and sorting (`most_helpful`, `recent`, `highest`, `lowest`). (rmValdez, 2026-11-06)
  - Added API unit tests `tests/review-helpful-subratings.spec.ts` (8/8 passing; 34/34 total review tests passing) and opened API PR [#265](https://github.com/FORHU/fox-passport-republic-api/pull/265) targeting `staging`. (rmValdez, 2026-11-06)
  - Implemented optional 1–5 sub-rating star inputs in `WriteReviewClient.tsx`, category averages breakdown, per-review sub-rating pills, `Helpful (N)` upvote button, and sort selector in `VenueExtras.tsx` in `fox-passport-republic-app`. (rmValdez, 2026-11-06)
  - Added Web App unit tests `src/__tests__/gamification/review-subratings-helpful.test.tsx` (2/2 passing) and opened Web App PR [#245](https://github.com/FORHU/fox-passport-republic-app/pull/245) targeting `staging`. (rmValdez, 2026-11-06)
- **Next steps:**
  1. Review and merge API PR [#265](https://github.com/FORHU/fox-passport-republic-api/pull/265) and Web App PR [#245](https://github.com/FORHU/fox-passport-republic-app/pull/245) into `staging`.
- **Working branches:**
  - Library: `docs/rmValdez-foxpassport-workspace`
  - API: `feat/review-subratings-helpful-votes` -> PR [#265](https://github.com/FORHU/fox-passport-republic-api/pull/265)
  - Web App: `feat/review-subratings-helpful-votes` -> PR [#245](https://github.com/FORHU/fox-passport-republic-app/pull/245)
- **Issues:** `fox-passport-republic-api#263` (https://github.com/FORHU/fox-passport-republic-api/issues/263), board status `In progress` (closes on merge to `staging`)
- **Blockers and open questions:** None
- **Last verified:** 2026-11-06

## Objective

Deliver the review trustworthiness improvements specified in `requirements/xp-and-coins.md` §9.3:
- Optional 1–5 sub-ratings for Quality, Communication, Value, and Punctuality.
- Authenticated citizens can vote reviews as "Helpful".
- Reviewers earn 2 XP per helpful vote (capped at 10 XP/day).
- Review sorting by Most helpful, Recent, Highest, and Lowest.

## Affected repositories

- `fox-passport-republic-api`: `src/modules/review/`, `prisma/schema/passport.prisma`.
- `fox-passport-republic-app`: `src/features/review/`, `src/features/venue/`, `src/shared/api/`.

## Requirements

- **In scope:**
  - Sub-rating fields on review creation and retrieval.
  - Helpful voting endpoint `POST /api/v1/reviews/:id/helpful` (toggle).
  - XP reward grant through `RewardService.grant` with daily cap.
  - Sorting parameters for review listings.
- **Out of scope:**
  - Image file uploads for review photos (existing S3 pipeline handles attachments).

## Acceptance criteria

- Citizens can optionally provide 1-5 ratings for quality, communication, value, and punctuality when reviewing attended bookings.
- Sub-rating averages are computed and exposed in review summaries.
- Helpful votes toggle smoothly, preventing self-voting and duplicate votes.
- Reviewers receive 2 XP per helpful vote, respecting the 10 XP/day cap.
- Unit tests verify voting, XP grant, daily cap, and sorting.

