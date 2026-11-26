---
title: Send a Republic post from the Share menu (web) — diagrams
status: active
created_by: As3l
updated_by: []
updated: 2026-11-26
---

# Send a Republic post from the Share menu (web) — diagrams

## Plain-language summary

On the Republic feed you could send a post to someone in a private message with a **Send** button next to **Share**. That option now lives inside **Share**, called "Send in message", and so does **Repost**. All the ways to pass a post on are in one place.

The list of people to send to also gets better:
- it now includes everyone you follow;
- you can search for anyone by name, not just people you've chatted with.

If a message can't reach someone, you're told who it didn't reach and can try again. The person who receives it sees "Sent a post" in their inbox instead of a blank line. Tapping the post opens it.

## What the sender sees

```mermaid
flowchart LR
  A[Post on the feed] --> B[Share] --> C[Send in message]
  C --> P[Pick people: recent chats, people you follow, or search by name]
  P --> W[Optional message] --> SEND[Send]
  SEND -- all delivered --> OK["'Post sent' and the window closes"]
  SEND -- some failed --> PART["'Sent to 2 of 3. Couldn't send to Ana.' Ana stays selected to try again"]
  SEND -- none delivered --> ERR[Error message, nothing lost]
```

## What the recipient sees

```mermaid
flowchart LR
  N[New-message pop-up: 'Sent a post'] --> I[Inbox shows 'Sent a post']
  I --> CH[Chat shows the post as a card] --> O[Tap the card: the post opens]
```

## Videos that play by themselves

Videos in the Republic feed now play on their own as you scroll, like Instagram:
- A video starts once at least half of it is on screen, without sound, and repeats.
- When you scroll past, it stops. Only one plays at a time.
- The speaker button at the bottom right turns sound on or off, and later videos keep that choice until you reload the page.
- Tapping the video still opens it full screen.
- Devices set to reduce motion, or browsers saving data, don't autoplay.

```mermaid
flowchart LR
  A[Scroll the feed] --> B[A video is half on screen] --> C[It plays, silent, on repeat]
  C --> D[Tap the speaker: sound on for this and the next videos]
  C --> E[Scroll past: it stops]
  C --> F[Tap the video: opens full screen, the feed video waits]
```

## Glossary

| Term | Meaning |
|---|---|
| Share menu | The list that opens under **Share** on a post: Send in message, Repost, Copy link, and Share to Facebook Page |
| Repost | Puts the post on your own feed with your own comment. Not offered on a post that is itself a repost |
| Send in message | Sends the post into a private chat with the people you pick |
| Recipient | The person or group chat you send the post to |
| Message request | A chat from someone you haven't talked to before. It waits in their requests until they reply |
| Send and repost counts | How many times a post has been sent in messages or reposted. Both are still recorded, but no longer shown on the post |
| Autoplay | A video starting by itself when it's on screen, without a tap |
| Volume button | The speaker icon at a video's bottom right: sound on or off |
