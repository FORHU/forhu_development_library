---
title: HTTP route tests for reviews, chat and the events feed, architecture
status: in progress
created_by: eyyannnn
updated_by: []
---

# Architecture

Tests only. No source file changes.

- `tests/review.item-booking.http.integration.test.ts`: sends real requests to `/api/v1/reviews` for a gear booking and a service booking (82 tests). It covers write, read, reply, helpful vote, edit and delete, with the 400, 401, 403 and 404 answers, the admin override, and that a stranger's booking answers like a missing one (api#899). Rewards, milestones, badges and notifications are replaced, because they run after the response.
- `tests/conversation.requests.http.integration.test.ts`: `can-message`, starting a chat (voice request first for two citizens, at once with a Foxer, blocks), the shared inbox start, the inbox suppliers list, accepting a request, and the pinned message (25 tests).
- `tests/feed.events.http.integration.test.ts`: `GET /feed?categories=events` as a visitor, a follower, a stranger and the author: public, followers-only, only-me and archived posts, a post the viewer hid, newest-first order, paging by cursor, page size limits and unknown categories (11 tests).

The event chat admin routes already had HTTP tests (`event-chat.http.spec.ts`, `event-chat-admins.http.spec.ts`), so none were added for them.

All three use the real test database with the usual `_test` name guard, create their own users and listings with a unique run id, and delete them afterwards.
