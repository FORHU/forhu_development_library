---
title: Show/hide toggle on the Reset Password fields (app#361) — diagrams
status: active
updated: 2026-11-20
created_by: As3l
updated_by: []
---

# Show/hide toggle on the Reset Password fields (app#361) — diagrams

## Plain-language summary

When you reset your password, you type the new one twice. Until now both boxes only showed dots, so a typo was easy to miss. Each box now has its own eye icon. Tap it to see what you typed and tap it again to hide it. The two boxes work separately. Log in and Sign up already work this way.

## Before and after

```
Before:  New password      [••••••••        ]
         Confirm password  [••••••••        ]
After:   New password      [MyNewPass1!   👁]   <- tapped: visible
         Confirm password  [••••••••      👁]   <- still hidden
```

## Glossary

| Term | Plain meaning |
| :--- | :--- |
| Eye icon / toggle | A small button inside the box that shows or hides the password. |
| Independent | Showing one box doesn't show the other. |
