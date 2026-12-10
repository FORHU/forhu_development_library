---
title: Only Foxers can post on Republic - architecture
status: in progress
created_by: eyyannnn
updated: 2026-12-10
---

# Architecture

Posting means creating a post or reposting. Venue, provider and event Foxers, Partners (`investor`) and admins may. A Citizen, an account that is only an Event Coordinator (`organizer`) and an admin secretary may not.

- **API (the rule that holds):** `feed.service.ts` checks the roles first in `createPost` and `repost` and answers 403 `FOXERS_ONLY`, "Only Foxers can post on Republic." Reading, reacting, commenting, saving and sharing are unchanged. Old Citizen posts stay visible and their owners can still edit or delete them.
- **Web:** `republic/hooks/useCanPost` hides the compose box, the mobile Post button and Repost.
- **Mobile:** `UserEntity.canPostOnRepublic` hides the composer row, the post button on Reels and Repost.
- **Signed out:** both clients still offer to post, which asks them to sign in.
- **Seeder:** `pnpm seed:republic` (local database only) makes a Citizen with old posts and one account of each posting role.
- **Order:** the API can merge first; clients without the change get the API's message when a Citizen tries.
- **Collisions:** app#517 and mobile#595 do not edit these files' posting paths.
