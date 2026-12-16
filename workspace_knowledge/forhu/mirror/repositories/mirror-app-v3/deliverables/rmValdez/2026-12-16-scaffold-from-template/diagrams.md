---
title: Scaffold mirror-app-v3 from flutter_template_v1 Visual Diagrams & Plain-Language Guide
status: active      # active | completed | deprecated
updated: 2026-12-16
created_by: rmValdez
updated_by: [rmValdez]
---

# Scaffold mirror-app-v3 from flutter_template_v1 Visual Diagrams & Plain-Language Guide

## 1. What Is This Feature in Plain English?

Before building rooms, you build the house's frame. This task sets up the empty, working frame of the new Mirror app: one app that runs on Android phones, iPhones, and in a phone's web browser. The frame comes from a ready-made starter kit (our Flutter template). Users won't see a product feature yet. The app will have a simple UI and can take ideas from older Mirror versions without inheriting their flows. Planning decides whether to reuse visual design and what features to build.

## 2. Visual User Journey (What The User Sees & Experiences)

```mermaid
flowchart LR
  A[Open app or website on phone] --> B[App starts]
  B --> C[Placeholder home screen]
  C -. after planning .-> D[First features, simple UI]
```

## 3. High-Level System Architecture (How The Pieces Fit Together)

```mermaid
flowchart LR
  Code[One Flutter codebase] --> Android[Android app]
  Code --> iOS[iPhone app]
  Code --> Web[Mobile website]
  Android & iOS & Web --> Server[Mirror server API]
```

## 4. Privacy & Access Control (Why Data Is Safe)

```mermaid
flowchart TD
  P[App asks to use the camera] --> Q{User allows?}
  Q -- yes --> R[Camera available to later features]
  Q -- no --> S[No camera access; app still works]
  T[Login tokens] --> U[Stored in the phone's secure storage]
```

No passwords or keys are stored in the code.

## 5. Plain-Language Glossary

| Term | Meaning |
|---|---|
| Flutter | A toolkit for writing one app that runs on phones and the web |
| Template | A ready-made starter project we copy so we don't start from zero |
| Scaffold | Setting up that starter project for this app |
| Mobile web | The app opened in a phone's browser instead of installed |
| CI | Automatic checks that run every time code is proposed |
| staging | The test branch where finished work is collected before release |
