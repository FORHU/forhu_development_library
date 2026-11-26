---
title: Web parity (small), architecture
status: active
updated: 2026-11-26
created_by: eyyannnn
updated_by: []
---

# Web parity (small): architecture

- **Inbox (api#514):** `GET /conversations` `lastMessage` gains `hasSharedPost` and `hasAttachments`. `Conversation` reads them; the preview is the trimmed text, else "Sent a post", else "Sent an attachment" (web `messagePreview.ts`). Live updates set the same flags from the incoming message.
- **Event cards (api#512):** `GET /event-templates/browse` rows gain the package venue `name`. The card line is "venue · city".
- **Contact number (api#378):** the API's `checkContactNumber` normalises to E.164 and reads a number without "+code" as Philippine. The Venue application's country (`tinCountry`, mobile#530) gives the phone code from `GET /locations/countries` (`phoneCode`); the field shows it as a prefix and the draft sends "+code number" unless the person typed their own "+".

No API change.
