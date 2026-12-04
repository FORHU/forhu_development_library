---
title: Event Coordinator as a Provider specialty Visual Diagrams & Plain-Language Guide
status: active      # active | completed | deprecated
updated: 2026-12-01
created_by: Luwijiiiiiiii
updated_by: []
---

# Event Coordinator as a Provider specialty Visual Diagrams & Plain-Language Guide

---

## 1. What Is This Feature in Plain English?

Event Coordinators used to be a separate kind of member. Now they are Providers with one extra
skill on their profile: "Event coordinators". Getting that skill still needs a police or
background check and an admin's OK, because Coordinators see guest lists and sales. Everyone
who was a Coordinator already keeps their teams and history.

---

## 2. Visual User Journey (What The User Sees & Experiences)

```mermaid
flowchart TD
  A[Wants to coordinate events] --> B{Already a Provider?}
  B -->|No| C[Provider application with Event coordinators and a clearance]
  B -->|Yes| D[Event Coordinator application with a clearance]
  C --> E[Admin reviews]
  D --> E
  E -->|Approved| F[Can be invited to help run events]
```

---

## 3. High-Level System Architecture (How The Pieces Fit Together)

```mermaid
flowchart LR
  Profile[Provider profile with Event coordinators] --> Check{Allowed to be appointed?}
  Check --> Team[Event or Venue team]
  Profile --> Apps[Web and mobile show the Coordinator screens]
```

---

## 4. Privacy & Access Control (Why Data Is Safe)

```mermaid
flowchart TD
  R[Someone asks to help run an event] --> Q1{Provider with Event coordinators?}
  Q1 -->|No| X[Refused]
  Q1 -->|Yes| Q2{Event owner accepts?}
  Q2 -->|No| X
  Q2 -->|Yes| OK[Sees only that event's guests and sales]
```

---

## 5. Plain-Language Glossary

| Term | Plain English |
| :--- | :--- |
| Provider | A member who offers services or equipment |
| Specialty | A skill on a Provider's profile |
| Event coordinators | The skill that lets someone help run other people's events |
| Appointment | The invitation that puts a Coordinator on one event's team |
| Clearance | A police or background check document |
