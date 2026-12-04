---
title: Notification tap redirect Diagrams & Plain-Language Guide
status: active
updated: 2026-12-03
created_by: Luwijiiiiiiii
updated_by: []
---

# Notification tap redirect: Diagrams & Plain-Language Guide

## 1. In Plain English

A notification is like a note left on your desk. Some notes say "see the booking in drawer 3"; others just say "something happened" with no hint of where to look. This work writes the "where to look" on every note that has a place to go, so tapping it takes you straight there. Notes with nowhere to go stay plain, and they no longer look tappable.

## 2. What the User Experiences

```mermaid
flowchart TD
  A["User opens notifications (bell on web, Notifications on the phone)"] --> B["Taps a notification"]
  B --> C{"Does it point to a page?"}
  C -->|"Yes"| D["Marked as read, then the page opens: a booking, an event, a package, an application..."]
  C -->|"No page exists"| E["Marked as read, user stays on the list"]
  D --> F{"Allowed to see it?"}
  F -->|"Yes"| G["Sees the page"]
  F -->|"No / it is gone"| H["The page explains, like any other visit"]
```

## 3. How the Pieces Connect

```mermaid
flowchart LR
  Event["Something happens<br/>(booking, package, application...)"] --> API["API writes the notification<br/>with where it leads"]
  API --> Store[("Notifications")]
  Store --> Web["Website bell and list"]
  Store --> Phone["Phone app list"]
  Web --> Page["The right page"]
  Phone --> Screen["The matching screen"]
```

## 4. Privacy & Safety

```mermaid
flowchart TD
  T["User taps a notification"] --> P["The page loads"]
  P --> S{"Signed in, and has the right role?"}
  S -->|"Yes"| OK["Shows the content"]
  S -->|"No"| NO["Shows the page's normal sign-in or denied message"]
```

A notification only says *where* to go. It never lets anyone see something they couldn't already open.

## 5. Glossary

| Term | Plain English |
|---|---|
| **Link** | The "where to look" written on the notification. |
| **Route / screen** | A page in the phone app. Some web pages have no phone screen yet, so those notifications do nothing on the phone. |
| **Old notifications** | Ones sent before this fix. They get their "where to look" worked out when opened. |
