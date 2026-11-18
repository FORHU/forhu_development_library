---
title: Country-aware TIN format (app#299) Visual Diagrams & Plain-Language Guide
status: active
updated: 2026-11-17
created_by: As3l
updated_by: []
---

# Country-aware TIN format (app#299) Visual Diagrams & Plain-Language Guide

## 1. In plain English

- **Analogy:** A form that knows your country's postcode shape and fills in the dashes for you.
- **The problem:** The form showed a 12-digit TIN example but only took 9 digits. People found out only at the very end, after uploading all their documents.
- **What changes:** You choose the country your business pays tax in. The TIN box then shows that country's format and adds the dashes as you type. A wrong TIN is caught on the same page, not at the end.

## 2. User journey

```mermaid
flowchart LR
    A(["Applicant opens 'Your business'"]) --> B["Tax country is pre-filled\nfrom their profile"]
    B --> C["Types the TIN;\ndashes appear by themselves"]
    C --> D{"Matches the\ncountry's format?"}
    D -->|No| E["Message under Continue:\n'TIN must match 123-456-789…'"]
    E --> C
    D -->|Yes| F["Continue to Documents"]
    F --> G(["Submit is accepted"])
```

## 3. How the pieces fit

```mermaid
flowchart TD
    Form["Application form\n(Tax country + TIN box)"] -->|"asks for the country's formats"| Rules["Format rule book\n(on the server)"]
    Rules -->|"masks and patterns"| Form
    Form -->|"submits"| Check["Server check\n(same rule book)"]
    Check -->|"valid"| Save["Saved with the country"]
    Check -->|"invalid"| Msg["Same message as the form"]
```

## 4. Why the rules can't drift

```mermaid
flowchart TD
    Book["One rule book on the server"] --> FormCheck["Form check (quick feedback)"]
    Book --> ServerCheck["Server check (final say)"]
```

## 5. Glossary

| Term | Plain English |
| :--- | :--- |
| **TIN** | The number the tax office gives a person or business. |
| **Tax country** | The country whose tax office issued that number. |
| **Mask** | The box shapes what you type, for example adding dashes and allowing only digits. |
| **Fallback** | For countries not in the rule book, the box takes any reasonable ID of 4–20 characters. |
