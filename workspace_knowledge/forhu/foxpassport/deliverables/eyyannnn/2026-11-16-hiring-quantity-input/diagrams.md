---
title: Gear booking quantity, 1 to 999 Diagrams & Plain-Language Guide
status: active
updated: 2026-11-16
created_by: eyyannnn
updated_by: []
---

# Plain-language guide

**Summary.** When booking a piece of gear, the number of items could only be changed with a plus and a minus button, one at a time, and stopped at 99. Now you can tap the number and type it, up to 999. The app ignores letters, decimals and anything bigger than 999, and tells you the allowed range if you leave it empty. The server also refuses any number outside 1 to 999, so the rule holds even if someone bypasses the app.

```mermaid
flowchart LR
  A[Tap the number and type] --> B{A whole number from 1 to 999?}
  B -- yes --> C[Price updates]
  B -- no --> D[Message shows the allowed range]
```

**Glossary.** *Whole number*: no decimals, such as 5 but not 5.5. *Quantity*: how many of the item to book.
