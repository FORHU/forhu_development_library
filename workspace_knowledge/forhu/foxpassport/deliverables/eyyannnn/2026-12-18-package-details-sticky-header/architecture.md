---
title: Package details sticky header Architecture
status: active
updated: 2026-12-18
created_by: eyyannnn
updated_by: []
---

# Package details sticky header and map: architecture

`fox-passport-republic-mobile` (mobile#713, PR #714).

- `lib/features/event/presentation/pages/event_detail_page.dart`: `ListView` with a `Stack` photo header becomes a `CustomScrollView`; `_Header` is a pinned `SliverAppBar` (expanded to the 300 photo height, 64 bar). Back, share and save are its leading and actions, so they stay on screen; the package name fades into the bar in the last quarter of the collapse.
- `lib/shared/widgets/location_card.dart` (also used by venue and scheduled event pages): the preview keeps `interactive: false` for page scrolling; a tap pushes `_MapPage` (`MaterialPageRoute`, full screen) with an interactive `FoxMap`, the pin, a close button and the "after booking" note.
- New l10n keys: `locationOpenMap`, `locationCloseMap`.
