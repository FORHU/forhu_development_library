---
created_by: eyyannnn
updated_by: []
updated: 2026-12-16
---

# Launch animation: diagrams

```mermaid
flowchart LR
  A[Tap the app] --> B[Plain coral screen]
  B --> C[Fox draws itself]
  C --> D{Ready?}
  D -- yes --> E[Fill, keyhole opens]
  D -- still loading --> F[Drawing slows; message at 2.5 s]
  F --> D
  F -- 10 s or offline --> G[Can't reach FoxPassport, Try again]
  G --> C
  E --> H[Zoom into the keyhole]
  H --> I{Who is opening the app?}
  I -- first time --> W[Welcome]
  I -- signed out --> L[Log in]
  I -- signed in --> M[Home]
```

**In plain words:** the app opens on the brand coral, and the fox logo draws itself while the app checks who you are. If that is quick, the keyhole in the logo opens and you fly through it into the right screen. If it is slow, the drawing slows down and a short message says so. If there is no connection, a Try again button appears.
