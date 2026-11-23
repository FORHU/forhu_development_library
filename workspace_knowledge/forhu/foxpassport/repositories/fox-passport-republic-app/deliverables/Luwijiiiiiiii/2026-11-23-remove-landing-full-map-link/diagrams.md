---
title: Remove "Open the full map" from the landing page (app#378), diagrams
status: active
updated: 2026-11-23
created_by: Luwijiiiiiiii
updated_by: []
---

# Diagrams and plain-language guide (app#378)

## Plain-English summary

At the end of the scrolling tour on the home page, a card says "Your night is next." and offers a main button plus a small "Open the full map" link. That link is no longer wanted in this spot, so it is being taken out. The card keeps just one clear next step.

**User impact:** visitors see one button at the end of the tour instead of two choices. The Map page itself is unchanged and is still reachable from the menu, the page footer and the "Venue map" card in the tour.

## What a visitor sees at the end of the tour

```mermaid
flowchart TD
  A[Visitor scrolls to the end of the tour] --> B[Card: Your night is next.]
  B --> C{Signed in?}
  C -- No --> D[Create a free account]
  C -- Yes --> E[Find an event]
```

## System view

```mermaid
flowchart LR
  Home[Home page tour] --> Card[End card]
  Card --> Signup[Sign-up or event search]
  Menu[Menu / footer / tour card] --> Map[Map page, unchanged]
```

## Security

Nothing about accounts, permissions or data changes. Only a link is removed from the page.

## Glossary

| Term | Plain meaning |
| :--- | :--- |
| Landing page | The home page people see first |
| Outro card | The box shown at the end of the scrolling tour |
| CTA | The main button asking the visitor to take a next step |
