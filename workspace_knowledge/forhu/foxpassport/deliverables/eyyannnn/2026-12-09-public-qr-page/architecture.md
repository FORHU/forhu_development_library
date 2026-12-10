---
title: Public page for a personal QR link - architecture
status: in progress
created_by: eyyannnn
updated: 2026-12-09
---

# Architecture

`<site>/u/<code>` (a server page) asks `GET /personal-code/:code` (api#605) with no caching and the viewer's session, and shows name and photo.

- 404 from the API (wrong, malformed, replaced, blocked) is one "isn't valid" page; a malformed code is refused without calling the API.
- Any other failure is "can't check right now", never "isn't valid".
- Never cached, never logged, noindex, `no-referrer`, disallowed in robots: the code in the link is the secret.
- Collisions: `/u/` is outside the signed-in route list in `proxy.ts`, so it is public; `/user/<id>` (the profile) is separate.
