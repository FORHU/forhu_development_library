---
title: Portfolio Document Uploads and Links Visual Diagrams & Plain-Language Guide
status: active
updated: 2026-11-21
created_by: Luwijiiiiiiii
updated_by: []
---

# Portfolio Document Uploads and Links Visual Diagrams & Plain-Language Guide

Saved in `workspace_knowledge/forhu/foxpassport/deliverables/Luwijiiiiiiii/2026-11-21-portfolio-document-uploads/diagrams.md`.
A plain-language guide to app#371 for product, QA and anyone reviewing role applications.

---

## 1. What Is This Feature in Plain English?

- **Real-world analogy:** A job application that asks for "your CV" should get a CV, not a holiday photo. If your work is online, you write the web address instead.
- **The problem it solves:** The portfolio/resume slot on a Foxer application accepted pictures (JPG, PNG, GIF), so reviewers got screenshots instead of documents. The links box for Providers took any text, even broken addresses.
- **What changes for the applicant:**
  - The portfolio slot takes a **PDF or Word document** (.pdf, .doc, .docx) and says so.
  - Event Foxers now also get a **portfolio links** box (Providers already had one).
  - A broken link, or a picture in the portfolio slot, gets a clear message telling them what to fix.
  - ID documents (IDs, clearances, selfie) work exactly as before.

---

## 2. Visual User Journey

```mermaid
flowchart LR
    Start(["👤 Applicant fills in\nthe Foxer application"]) --> Pick["📄 Chooses a portfolio file"]
    Pick --> Kind{"PDF or Word?"}
    Kind -->|Yes| Ok["✅ File attached"]
    Kind -->|"No (photo, other)"| Msg["⚠️ 'Use a PDF or Word document'"]
    Msg --> Pick
    Ok --> Links["🔗 Adds links to online work\n(optional)"]
    Links --> LinkOk{"Real web addresses?"}
    LinkOk -->|No| LinkMsg["⚠️ Shows which link to fix"]
    LinkMsg --> Links
    LinkOk -->|Yes| Submit(["🎯 Application submitted\nfor review"])

    classDef user fill:#e0f2fe,stroke:#0284c7,stroke-width:2px;
    classDef ui fill:#fef3c7,stroke:#d97706,stroke-width:2px;
    classDef warn fill:#fee2e2,stroke:#dc2626,stroke-width:2px;
    classDef success fill:#dcfce7,stroke:#16a34a,stroke-width:2px;

    class Start,Pick,Links user;
    class Kind,LinkOk ui;
    class Msg,LinkMsg warn;
    class Ok,Submit success;
```

---

## 3. How The Pieces Fit Together

```mermaid
flowchart TD
    subgraph Client["🖥️ Website and 📱 Phone app"]
        Form["Application form\n(only offers PDF / Word,\nchecks links as you type)"]
    end

    subgraph Server["🛡️ FoxPassport server"]
        Check["File checker\nreads the file itself,\nnot just its name"]
        LinkCheck["Link checker\nweb addresses only, up to 5"]
        Apply["Application desk\nre-checks the portfolio\nbefore saving"]
    end

    subgraph Store["📚 Storage"]
        Private["🔒 Private file store\n(IDs and portfolios)"]
        DB["Applications"]
    end

    Form -->|"portfolio file"| Check
    Check -->|"PDF / Word only"| Private
    Form -->|"application + links"| LinkCheck
    LinkCheck --> Apply
    Apply --> DB

    classDef browser fill:#e0f2fe,stroke:#0284c7,stroke-width:2px;
    classDef security fill:#fee2e2,stroke:#dc2626,stroke-width:2px;
    classDef storage fill:#f3e8ff,stroke:#7e22ce,stroke-width:2px;

    class Form browser;
    class Check,LinkCheck,Apply security;
    class Private,DB storage;
```

---

## 4. Why A Workaround Doesn't Get Through

```mermaid
flowchart TD
    Try["Someone renames a photo to 'resume.pdf'\nor skips the website's checks"] --> C1{"Server reads the file's contents:\nis it really a PDF or Word file?"}
    C1 -->|No| R1["❌ Refused"]
    C1 -->|Yes| C2{"At submit: is the file named as the\nportfolio really a portfolio-type file,\nand does it belong to this applicant?"}
    C2 -->|No| R2["❌ Refused"]
    C2 -->|Yes| OK["✅ Saved for review"]

    classDef check fill:#fef3c7,stroke:#d97706,stroke-width:2px;
    classDef allow fill:#dcfce7,stroke:#16a34a,stroke-width:2px;
    classDef deny fill:#fee2e2,stroke:#dc2626,stroke-width:2px;

    class C1,C2 check;
    class OK allow;
    class R1,R2 deny;
```

---

## 5. Plain-Language Glossary

| Term | What It Means in Plain English |
| :--- | :--- |
| **Portfolio / resume** | The optional document showing an applicant's past work or CV. |
| **Portfolio links** | Web addresses where the applicant's work is already online (a website, Behance, Instagram). |
| **PDF / DOC / DOCX** | The accepted document types: PDF files and Microsoft Word files (old and new formats). |
| **Checked from the file's contents** | The server looks inside the file to see what it really is, so renaming a photo doesn't fool it. |
| **Private file store** | Where IDs and portfolios are kept; only the applicant and admins can open them, never by a public link. |
