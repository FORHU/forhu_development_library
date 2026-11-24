---
title: Years of Experience keeps what was typed (app#327) — diagrams
status: active
updated: 2026-11-19
created_by: As3l
updated_by: []
---

# Years of Experience keeps what was typed (app#327) — diagrams

## Plain-language summary

When someone applying to be a Provider typed 2.5 years of experience, the form quietly threw away the decimal point and saved 25. That's ten times what they meant. The Organizer and Event Foxer forms did the same.

Now the form leaves what you typed alone. If it isn't a whole number from 0 to 100, it says "Enter whole years (0–100)" and won't move on until you fix it.

## Before and after

```
Before:  type 2.5  -> field shows 25  -> application says 25 years
After:   type 2.5  -> field shows 2.5 -> "Enter whole years (0–100)", Next is blocked
         type 3    -> field shows 3   -> application says 3 years
```

## Glossary

| Term | Plain meaning |
| :--- | :--- |
| Whole years | A number with no decimal point, like 0, 3 or 12. |
| Step check | The check the form runs before letting you go to the next page. |
