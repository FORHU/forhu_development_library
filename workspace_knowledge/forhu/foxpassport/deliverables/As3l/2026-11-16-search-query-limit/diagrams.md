---
title: Foxer search query limit Visual Diagrams & Plain-Language Guide
status: active
updated: 2026-11-16
created_by: As3l
updated_by: []
---

# Foxer search query limit Visual Diagrams & Plain-Language Guide

Saved in `workspace_knowledge/forhu/foxpassport/deliverables/As3l/2026-11-16-search-query-limit/diagrams.md`.

---

## 1. What Is This Fix in Plain English?

- **Real-world analogy:** a form field with a fixed number of boxes. You can't write past the last box.
- **The problem it solves:** pasting a very long text into the Foxers search made the "filter" bubble under the tabs so wide that the page slid sideways off the screen.
- **What changes for the user:**
  - The search box stops at 200 characters.
  - The bubble shows the start of the search and ends in "…". Hovering it shows the full search text.
  - The page always fits the screen.

---

## 2. User Journey

```mermaid
flowchart LR
    A(["Visitor pastes a long text"]) --> B["Box keeps the first 200 characters"]
    B --> C["Filter bubble shows the start + …"]
    C --> D(["Results load; page fits the screen"])
```

---

## 3. How the Pieces Fit

```mermaid
flowchart TD
    Box["Search box: 200-character cap"] --> Link["Page address (?q=)"]
    Link --> Page["Search page: re-checks the cap for shared or edited links"]
    Page --> Server["Server: checks the same 200-character cap"]
    Server --> Results["Foxer, gear and talent results"]
```

---

## 4. Privacy & Access

Nothing changes. Search stays public, and the cap only limits how much text the server will look at.

---

## 5. Glossary

| Term | What It Means in Plain English |
| :--- | :--- |
| **Query (`q`)** | The words typed into the search box, also saved in the page address. |
| **Filter chip** | The small bubble under the tabs that shows what you searched and lets you remove it. |
| **Truncate** | Cut off the end and show "…" so it fits. |
