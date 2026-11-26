---
title: Venue Foxer contact number — fixed country-code prefix, PH mobile-only, E.164 storage — diagrams
status: active
created_by: As3l
updated_by: []
updated: 2026-11-26
---

# Venue Foxer contact number — diagrams

## Plain-language summary

When someone applies as a Venue Foxer, they give a contact number. Today the `+63` is only in small grey text under the box, so people aren't sure whether to type it. Some type `0917…`, some `+63…`, and some only part of a number.

Now the box itself starts with a fixed `+63` that can't be erased, the way a printed form has "+63 ___" with blanks to fill. People type the rest of their mobile number, and a leading 0 is fine. Only Philippine mobile numbers are accepted. Every number is saved the same way (`+639171234567`), so the same number is never stored twice in different shapes. A one-time cleanup rewrites older numbers in that format.

## What the applicant sees

```mermaid
flowchart LR
  C[Country: Philippines] --> F["[📞 +63 | ________ ]"]
  F --> T1[Types 0917 123 4567] --> S1[Box shows +63 | 917 123 4567 ✓]
  F --> T2[Types an 8-digit landline] --> E[Box shows 'Enter a valid Philippine mobile number' and Continue stays blocked]
  C2[Country: United States] --> F2["[📞 +1 | ________ ]"]
```

## How it fits together

```mermaid
flowchart LR
  W[Web form<br/>checks as you type] --> A[API<br/>checks again]
  A -->|"saved as +639171234567"| D[(Applications)]
  OLD[(Older numbers<br/>0917…, 917…)] -->|one-time cleanup| D
```

## Why a bad number can't slip through

```mermaid
flowchart TD
  N[Number arrives] --> V{Valid for the country?}
  V -- no --> R[Refused with a message]
  V -- yes --> M{Philippines?}
  M -- no --> OK[Saved as +code…]
  M -- yes --> MM{Mobile number?}
  MM -- no --> R
  MM -- yes --> OK
```

## Glossary

| Term | Plain meaning |
|---|---|
| Country code / prefix | The `+63` part that says "Philippines" to phones abroad. |
| E.164 | The one standard way of writing a number: `+`, then the country code, then the number, with no spaces. |
| Landline | A fixed office or home phone, not a mobile. |
| Backfill | A one-time cleanup that rewrites older saved data in the new format. |
