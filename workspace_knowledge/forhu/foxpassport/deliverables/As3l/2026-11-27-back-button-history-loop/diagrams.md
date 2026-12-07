---
title: Back-button history loop Visual Diagrams & Plain-Language Guide
status: active
updated: 2026-11-27
created_by: As3l
updated_by: []
---

# Back-button history loop Visual Diagrams & Plain-Language Guide

## 1. In plain English

The back arrow on some pages wasn't really going back. It was opening the previous page again as if it were a new page. So when you then pressed back on that page, it took you "back" to where you had just been, and you went round in circles. Now those arrows really go back.

## 2. User journey

```mermaid
flowchart LR
  A[Your passport] -->|Account settings| B[Settings]
  B -->|Back| A2[Your passport]
  A2 -->|Back, before the fix| B
  A2 -->|Back, after the fix| C[The page you came from]
```

## 3. How the pieces fit

```mermaid
flowchart TD
  BTN[Back arrow on a page] --> Q{Was there a page before this one on FoxPassport?}
  Q -->|Yes| BACK[Go back to it]
  Q -->|No, opened directly| PARENT[Open the parent page]
```

## 4. Privacy and access control

Nothing changes: each page still checks that you are signed in before showing anything.

## 5. Glossary

| Term | Plain meaning |
| :--- | :--- |
| History | The list of pages you have visited in this tab, which the browser's back uses |
| Push | Adding a new page to that list (what a normal link does) |
| Go back | Returning to the previous page in that list without adding one |
| Fallback | Where the arrow takes you when there is no previous page |
