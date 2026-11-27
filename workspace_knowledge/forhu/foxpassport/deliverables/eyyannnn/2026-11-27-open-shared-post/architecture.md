---
title: Open a shared post from a chat (mobile#482), architecture
status: active
updated: 2026-11-27
created_by: eyyannnn
updated_by: []
---

# Open a shared post from a chat: architecture

Task: [open-shared-post](../../../repositories/fox-passport-republic-mobile/tasks/eyyannnn/open-shared-post.md) · Issue: fox-passport-republic-mobile#482 (web: app#385, epic app#384)

## What already exists

Checked on `staging` 2026-11-27. These parts of #482 were already built by mobile#212 and #213:

- Share → **Send in message** (`share_sheets.dart`)
- picking one or more chats, with search and an optional caption
- sending with `sharedPostId`
- "Post sent" or an error toast
- the post as a card in the chat (`_SharedPostCard`)

## The gap

The card in the chat did nothing when tapped, so the person it was sent to couldn't open the post. #482 asks: "Ensure the recipient can access the shared content."

## Change

`_SharedPostCard` (`messages_chat_page.dart`) gets a tap that pushes `RouteNames.republicPost(post.id)` (`/republic/post/<id>`). The id is already in the message (`SharedPost.id`), so there is no API change. A long press still opens the message's own actions. `messages` imports only `routes`, not another feature.
