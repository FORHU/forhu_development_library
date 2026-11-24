---
title: Studio publish saves a draft without an Initial Status (app#323) — diagrams
status: active
updated: 2026-11-18
created_by: As3l
updated_by: []
---

# Studio publish saves a draft without an Initial Status (app#323) — diagrams

## Plain-language summary

When a Provider published new gear without choosing an **Initial Status**, the page said "Gear created successfully!" but saved the gear as a draft. Customers never saw it. Services had the same problem, even when a status was picked. Now the Studio opens with a status already chosen (Available for gear, Active for services), and publishing saves the status the Provider sees.

## Before and after

```
Before:  Studio opens, no status checked -> Publish -> "created!" -> saved as draft (hidden)
After:   Studio opens, Available checked -> Publish -> "created!" -> saved as available (live)
```

## Which status is saved?

```mermaid
flowchart LR
  A[Provider clicks Publish] --> B{Status is one of the options?}
  B -- no --> C[Refused: Pick an Initial Status]
  B -- yes --> D[Saved with that status]
  E[Provider clicks Save Draft] --> F[Saved as draft, under My Drafts]
```

## Glossary

| Term | Plain meaning |
| :--- | :--- |
| Initial Status | What the listing is when it goes up: Available, Reserved or Unavailable for gear; Active, Paused or Unavailable for services. |
| Draft | A listing saved for later. Only its owner sees it, under My Drafts. |
| Studio | The page where a Provider builds a Gear or Service listing. |
