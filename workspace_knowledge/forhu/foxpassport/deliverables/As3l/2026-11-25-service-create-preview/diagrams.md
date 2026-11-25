---
title: Preview during service creation — diagrams
status: active
created_by: As3l
updated_by: []
updated: 2026-11-25
---

# Preview during service creation — diagrams

## Plain-language summary

When providers create a service, the "Preview Page" button was always greyed out, so they couldn't see their listing before publishing it. After this change, the button opens a full-screen preview of the listing as customers will see it, with the photo, title, price, description, location and cancellation policy. "Back to editing" closes it, and everything they typed is still there. Changes show the next time they open the preview.

## Flow

```mermaid
flowchart LR
  S[Fill in the Service Studio] --> P[Click Preview Page]
  P --> V[See the listing as customers will]
  V --> B[Back to editing]
  B --> S
  S --> X[Publish when ready]
```

## Glossary

| Term | Meaning |
|---|---|
| Service Studio | The screen where providers create or edit a service |
| Preview | A look at the listing before it is published. Nothing is saved or made public |
| Publish | Making the service live so customers can book it |
