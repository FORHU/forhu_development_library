---
title: Event place picker, architecture
status: in progress
created_by: eyyannnn
updated_by: []
---

# Architecture

- **Sources:** the person's upcoming venue bookings (`upcomingTicketsProvider`, `lib/shared/tickets`) and saved Places (`myPlacesProvider`, `lib/shared/matches`). Both are shared code, so the booking feature imports no other feature.
- **Choice:** `EventPlace` holds a key (`booking:<id>`, `place:<id>` or `other`) and the text sent as the booking's `location`. A booking sends its venue name and address; a Place sends its name, street and city.
- **Somewhere else:** reuses the gear delivery address boxes (Street, Barangay, City, ZIP, Province, Use my current location) with an optional venue name first. Gear and services never share the screen, so the same controllers serve both.
- **API:** no change. `location` is still one string; the API already uses it for travel days and shows it to the Provider.
