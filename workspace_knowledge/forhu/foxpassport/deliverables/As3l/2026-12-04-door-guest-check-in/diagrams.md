---
title: Door team guest list at check-in Visual Diagrams & Plain-Language Guide
status: active
updated: 2026-12-04
created_by: As3l
updated_by: []
---

# Door team guest list at check-in Visual Diagrams & Plain-Language Guide

## 1. In plain English

At the door, the team scans the code of the person who booked. Until now, that was the end of it: the guests that person brought couldn't be checked in on the website. Now, once the booking's code is accepted, the page lists that booking's guests, shows whether each said they're coming and whether they're already in, and has a box to scan or type each guest's own code. Names can't be tapped to check someone in, so nobody gets in without their own code. Emails and phone numbers are never shown.

## 2. At the door

```mermaid
flowchart TD
  B[Scan the booking's code] -->|accepted| L{Is the guest list closed?}
  B -->|not allowed| R[Friendly refusal]
  L -->|no| N[Nothing to show yet]
  L -->|yes| G[Guests: name, answer, checked in or not]
  G --> C[Scan or type a guest's own code]
  C -->|ok| OK[Guest is checked in; list updates]
  C -->|again| A[Already checked in]
  C -->|unknown| U[Code not recognised]
  C -->|another booking's guest| O[Checked in, on a different booking]
```
