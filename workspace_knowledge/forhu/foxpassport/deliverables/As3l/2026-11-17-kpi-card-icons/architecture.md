---
title: KPI card icons — architecture
created_by: As3l
updated_by: []
updated: 2026-11-17
---

# KPI card icons — architecture

Task: [kpi-card-icons](../../../tasks/As3l/kpi-card-icons.md) · Issue: fox-passport-republic-app#301

## Design

| Piece | Before | After |
|---|---|---|
| Icon wrapper (`KPICards.tsx`) | `absolute` corner, `opacity-20 group-hover:opacity-30` | `absolute` corner, `h-9/h-10 rounded-xl` badge, `kpi.iconBg` tint, `aria-hidden` |
| Icon size | `text-3xl sm:text-4xl lg:text-5xl` | `text-[20px] sm:text-[22px]` (smaller than the value text) |
| Label | none | `pr-12` so it clears the badge |
| `KPI_DATA` | no `iconBg`; earnings `video_camera_front`; rating `text-yellow-400` | `iconBg` per card; earnings `payments`; rating `text-yellow-500` |

## Collision analysis

- Only `HostDashboardClient.tsx` renders `KPICards`, and only `KPICards` reads `KPI_DATA`. No tests reference either.
- No change to the global `.light` overrides in `globals.css`.
- The branch is stacked on `fix/tin-country-format` (role application files), which doesn't touch the dashboard, so there's no file overlap.
- No server, caching or auth impact.
