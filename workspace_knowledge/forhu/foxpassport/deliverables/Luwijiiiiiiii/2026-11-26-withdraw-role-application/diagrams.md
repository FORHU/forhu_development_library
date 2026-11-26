---
title: Applicants can withdraw a pending role application (api#367), diagrams and guide
status: active
updated: 2026-11-26
created_by: Luwijiiiiiiii
updated_by: []
---

# Diagrams and plain-language guide (api#367)

## Plain-English summary

When someone applies to become a Foxer, their application waits for an admin. Until now, only the admin could end it. Someone who applied by mistake, or with the wrong documents, couldn't apply again and had to wait. Now they can press **Withdraw application**. The application is marked "Withdrawn" (kept on record, not deleted), the admin sees it leave the review queue, and the person can apply again.

## What an applicant sees

```mermaid
flowchart TD
  Screen["Application submitted: We're reviewing your application"] --> Btn[Withdraw application]
  Btn --> Confirm{"Withdraw this application?"}
  Confirm -- Cancel --> Screen
  Confirm -- Withdraw --> Ok{Still waiting for review?}
  Ok -- yes --> Done[Card goes back to Learn more & apply]
  Ok -- "no, an admin just decided" --> Msg[Message: it was already decided]
```

## System view

```mermaid
flowchart LR
  App[Web app / phone app] --> Gate[Signed in and it is your own application]
  Gate --> Engine[Mark it Withdrawn]
  Engine --> Shelf[(Applications)]
  Engine --> Admin[Admin review list refreshes]
```

## Privacy and safety

```mermaid
flowchart TD
  Req[Withdraw request for an application id] --> Own{Is it yours?}
  Own -- no --> NF["Not found (we don't confirm it exists)"]
  Own -- yes --> Open{Still waiting or sent back for fixes?}
  Open -- no --> Refuse[Refused: already decided]
  Open -- yes --> W[Withdrawn]
```

## Glossary

| Term | Plain English |
| :--- | :--- |
| Role application | A request to become a Venue Foxer, Event Foxer, Provider, Organizer or Investor |
| Pending | Waiting for an admin to look at it |
| Revision requested | An admin sent it back to fix some documents |
| Withdrawn | The applicant took it back; kept on record, and they can apply again |
