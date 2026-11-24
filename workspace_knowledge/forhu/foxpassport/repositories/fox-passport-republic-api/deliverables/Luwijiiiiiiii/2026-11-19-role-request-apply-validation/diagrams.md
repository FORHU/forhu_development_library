---
title: Role application validation (api#366) — diagrams and plain-language guide
status: active
updated: 2026-11-19
created_by: Luwijiiiiiiii
updated_by: []
---

# Role application validation — plain-language guide

## Summary

When someone applies to become a Venue Foxer, Event Foxer, Organizer or Investor, the server now checks the form like a clerk at a counter before filing it. If a box is empty, it says which one ("Address is required.") and hands the form back, before any ID documents are filed. If the applicant simply picked no specialties, that's treated as "none" instead of crashing. If something genuinely breaks inside the database, the applicant sees a plain "Something went wrong" and the details go to the server log, not to their screen.

## What the applicant experiences

```mermaid
flowchart TD
  A[Applicant submits role form] --> B{Form readable?}
  B -- No --> X[“The application details could not be read.”]
  B -- Yes --> C{Required boxes filled?}
  C -- No --> Y[List of what's missing, nothing uploaded yet]
  C -- Yes --> D[Documents uploaded privately]
  D --> E{Saved?}
  E -- Yes --> F[Application submitted]
  E -- Known reason, e.g. already pending --> G[That reason, in plain words]
  E -- Unexpected database problem --> H[“Something went wrong” + logged for the team]
```

## How the pieces connect

```mermaid
flowchart LR
  App[Web / phone app] --> Gate[Form check at the server]
  Gate --> Docs[Private document storage]
  Gate --> Save[Application records]
  Save -. error .-> Log[Server log, team only]
```

## Privacy and safety

```mermaid
flowchart TD
  E[Error while saving] --> Q{Is it a database error?}
  Q -- Yes, known kind --> M[Fixed, safe message]
  Q -- Yes, unknown kind --> L[Log details privately, show generic message]
  Q -- No, a reason for the applicant --> R[Show that reason]
```

Database messages name internal tables and columns, so they're never shown to the applicant.

## Glossary

| Term | Plain meaning |
|---|---|
| Specializations | The kinds of events or venues an applicant works with. Picking none is allowed for most roles. |
| Validation error | The server pointing at an empty or wrong box on the form. |
| Prisma error | A raw message from the database layer, meant for developers only. |
| 500 | "Something broke on our side," as opposed to "please fix your form" (400). |
