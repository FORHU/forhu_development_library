---
title: Account-setup password visibility toggle — diagrams
status: active
updated: 2026-11-25
created_by: As3l
updated_by: []
---

# Account-setup password visibility toggle — diagrams

## What changes, in plain words

When someone signs in with Google and has to choose a password, each password box gets a small eye button on its right. Tapping it shows the typed password; tapping again hides it. Nothing typed is lost, and the Continue button works exactly as before.

```mermaid
stateDiagram-v2
    [*] --> Hidden: page opens
    Hidden --> Visible: tap eye
    Visible --> Hidden: tap eye-off
    Hidden --> Submitted: Continue
    Visible --> Submitted: Continue
```

```mermaid
flowchart LR
    G[Google sign-in] --> S[/account-setup/]
    S --> P[PASSWORD + eye]
    S --> C[CONFIRM PASSWORD + eye]
    P & C --> V[Same validation and submit]
```
