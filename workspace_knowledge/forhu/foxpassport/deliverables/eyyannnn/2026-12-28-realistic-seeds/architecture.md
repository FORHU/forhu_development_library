---
title: Realistic seed data, architecture
status: in progress
created_by: eyyannnn
updated_by: []
---

# Architecture

- `prisma/seeder/realistic-data.ts` holds the pools (venue styles by kind of place, event titles, companies, surnames, streets, provinces) and three pure functions: `bulkVenue(i, city, used)`, `bulkEventText(i, city, guests)` and `bulkEventTimes(i, now, hours)`. The same index gives the same row, so a reseed updates rows instead of adding.
- `venue.seeder.ts` and `event.seeder.ts` call them in place of the "Bulk Test Venue N" and "Bulk Test Event N" loops. Volumes stay (50 venues, 100 events). A venue's id comes from its name, so names are made unique (`used`).
- Venues suit their place: coastal cities get beach decks and seaside halls, Baguio, Tagaytay and Antipolo get lodges and hillside pavilions, the rest get halls, lofts, rooftops and gardens.
- Events: about a third are over, one in ten is on now, the rest start in the next six weeks, in the afternoon or evening in Manila time.
- `public-events-scenario.seeder.ts`: the "(Public Test)" tags are gone from the venue, package and nine event names (it finds its rows by name, so the names changed together), and each event starts at an hour people go out (`START_HOUR`).
- `feed.seeder.ts`: the two shouting posts are rewritten in plain words.
- `demo-citizen-data.ts` (`seedDemoCitizen`) and the runner `demo-citizen.seeder.ts` (`pnpm seed:demo`, `SEED_DEMO_EMAIL`): follows, favorites (venues and Foxers), two saved places, three chats and six reviews from other people on venues. Fixed ids (`seed-demo-*`), so it can be run again. It never touches the account's own bookings.
- Safety is unchanged: `assertNotProductionSeed`, `assertLocalSeedTarget`, `assertSeedDatabaseTarget` and the seed marker on every written row.
- Not changed: the "Local test:" gear, services and events in the dev database. They are not made by any seeder in the repository.
