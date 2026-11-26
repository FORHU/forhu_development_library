---
title: Service image not displaying in the Services list (app#437), diagrams and guide
status: active
updated: 2026-11-26
created_by: Luwijiiiiiiii
updated_by: []
---

# Diagrams and plain-language guide (app#437)

## Plain-English summary

A creator's services appear in two places: a short list on the dashboard Overview, and the full list on the Services tab. The Overview showed each service's picture, but the Services tab showed an empty space. Both lists use the same row design. The Services tab was handed the service details in the server's raw form, so the row couldn't find the picture, the placeholder icon or the price unit ("daily", "hourly"). The fix translates the details first on the Services and Performers tabs, the same way the Overview does.

## What a creator sees

```mermaid
flowchart TD
  Open[Creator opens Services tab] --> Has{Service has a picture?}
  Has -- yes --> Pic[Picture shows, same as Overview]
  Has -- no --> Icon[Category icon tile shows]
  Pic --> Broken{Picture fails to load?}
  Broken -- yes --> Icon
```

## System view

```mermaid
flowchart LR
  Server[(Service records)] --> Page[Services / Performers page]
  Page --> Translate[Translate to list format]
  Translate --> List[Service list rows]
```

## Security

No change: only the signed-in creator's own services are loaded, behind the same permission checks as before.

## Glossary

| Term | Plain meaning |
|---|---|
| Services tab | The full list of a creator's services at `/creator-dashboard/services` |
| Overview | The dashboard home with a short list of each kind of listing |
| Mapping | Translating the server's service details into the shape the list rows read |
| Placeholder tile | The coloured icon shown when a service has no picture |
