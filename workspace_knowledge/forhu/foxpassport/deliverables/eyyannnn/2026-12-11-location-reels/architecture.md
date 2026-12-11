---
title: Location-based reels (api#646): architecture
created_by: eyyannnn
updated_by: []
---

# Location-based reels (api#646): architecture

A reel is a video post. Its place: the linked event (its Place, else venue, else target city), then the linked venue, then the city the poster picked (new `feed_posts.locationCity/Province/Country`).

`GET /feed/reels?country&city&province` orders by city, province, country, elsewhere; reels the viewer has seen come after all unseen ones. Newest first inside each group. The cursor holds an anchor time so watching doesn't reshuffle pages. Philippine provinces come from the city, because phones report the region.

Every feed post also carries `location`. Only city, province and country are read; never an address or coordinates (user's decision of 2026-12-10 replaces the card's "coordinates, nearest first").

A viewer who shares no location keeps the current feed.
