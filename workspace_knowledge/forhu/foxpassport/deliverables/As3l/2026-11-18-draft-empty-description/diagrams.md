---
title: Gear & Service draft saves with an empty description (app#322) — diagrams
status: active
updated: 2026-11-18
created_by: As3l
updated_by: []
---

# Gear & Service draft saves with an empty description (app#322) — diagrams

## Plain-language summary

A Provider should be able to start a Gear or Service listing, type only its name, and save it as a draft to finish later. Instead, the server refused the draft because the description was blank. Now a draft saves with just its name. The description is asked for only when the Provider publishes, the same way the photo is.

## Before and after

```
Before:  name only -> Save Draft -> server: "description is not allowed to be empty"
After:   name only -> Save Draft -> "Draft saved. Find it under My Drafts."
         draft, no description -> Publish -> "A description is required to publish."
```

## When is a description needed?

```mermaid
flowchart LR
  A[Provider saves a listing] --> B{Draft?}
  B -- yes --> C[Saved, description optional]
  B -- no, publishing --> D{Has a description?}
  D -- yes --> E[Published for review]
  D -- no --> F[Refused: add a description]
```

## Glossary

| Term | Plain meaning |
| :--- | :--- |
| Draft | A listing saved for later. Only its owner sees it, under My Drafts. |
| Publish | Sending the listing for review so customers can find it. |
| Studio | The page where a Provider builds a Gear or Service listing. |
