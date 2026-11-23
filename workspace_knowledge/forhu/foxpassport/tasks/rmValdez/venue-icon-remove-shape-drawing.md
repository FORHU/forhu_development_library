---
title: Replace Venue Creation Icon & Remove Shape-Drawing Function
status: done
created_by: rmValdez
created_at: 2026-11-23
completed_at: 2026-11-23
issues:
  - FORHU/fox-passport-republic-app#402
  - FORHU/fox-passport-republic-api#438
pull_requests:
  - https://github.com/FORHU/fox-passport-republic-api/pull/445
  - https://github.com/FORHU/fox-passport-republic-app/pull/409
---

# Status and resume point
Verified done.
- Replaced 'polyline' icon and 'Draw & Add Venue' with 'domain_add' and 'Add Venue' in HostVenuesClient (app#402).
- Replaced PenTool with Building2 icon in RepublicShortcutsCard (app#402).
- Replaced VenuePolygonMapPicker with clean LocationMap pin preview in VenueDetailsForm (api#438).
- Removed mandatory boundary requirement from useVenueBuilder and useHostVenueEdit (api#438).
- Relaxed backend boundary requirement in venue.controller.ts and venue.service.ts with direct lat/lng persistence (api#438).
- API PR: https://github.com/FORHU/fox-passport-republic-api/pull/445
- App PR: https://github.com/FORHU/fox-passport-republic-app/pull/409
