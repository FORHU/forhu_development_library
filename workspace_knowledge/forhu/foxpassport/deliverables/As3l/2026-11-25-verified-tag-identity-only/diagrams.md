---
title: Verified tag only for approved IDs — diagrams
status: active
created_by: As3l
updated_by: []
updated: 2026-11-25
---

# Verified tag only for approved IDs — diagrams

## Plain-language summary

On FoxPassport, the blue "Verified" check means our team has looked at someone's government ID and approved it. Until now, some screens showed a check for everyone: the profile photo in settings, the Republic side card ("Verified Citizen") and the event host card ("Identity Verified"). The Verification page also called a confirmed email "Verified", which looked like the ID was approved. After this fix the check appears only once an ID is approved, and the email line says "Email confirmed".

## Who sees the Verified check

```mermaid
flowchart LR
  N[Never sent an ID] --> X[No check]
  P[ID sent, under review] --> X
  R[ID not accepted] --> X
  A[ID approved] --> V[Verified check everywhere]
```

## Glossary

| Term | Meaning |
|---|---|
| Verified check | The blue seal next to a name. It means the ID was approved by our team |
| Email confirmed | The person typed in the code we emailed. It is needed for booking, but it does not mean "Verified" |
| Under review | The ID was sent and is waiting for our team |
