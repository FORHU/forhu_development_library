---
title: Event page lists exactly the saved package lines (app#527) - diagrams
created_by: rmValdez
updated_by: []
updated: 2026-12-10
---

# Diagrams: saved package lines with their status

## In plain words

The package an Event Foxer saves is the one truth. The Event Foxer's Preview
and the Citizen's event page show that same saved package, so what the Event
Foxer checks is exactly what the Citizen sees and can book.

Each part of the package says honestly where it stands:

| Package line | Citizen sees |
|---|---|
| Provider agreed | The provider and what they bring |
| Provider still deciding | The provider, "Awaiting confirmation" |
| No provider yet | What's needed, "Provider to be confirmed" |
| Provider declined or didn't answer | The provider is hidden; what's needed stays, "Provider to be confirmed" |

A declined provider never removes the package: the spot stays open for a
replacement, who then shows with their own answer.

```mermaid
flowchart TD
  B[Package Builder] --> S[Save draft]
  S --> P[(Saved package)]
  P --> PV[Builder Preview]
  P --> EP[Citizen event page]
  PV --> R[Same data, same rendering, same status rule]
  EP --> R
```
