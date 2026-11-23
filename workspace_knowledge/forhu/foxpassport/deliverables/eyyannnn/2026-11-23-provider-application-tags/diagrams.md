---
title: Provider application category tags — guide
status: active
updated: 2026-11-23
created_by: eyyannnn
updated_by: []
---

# Provider application tags and reviewed specialty suggestions — guide

## Plain-English summary

Provider applicants choose from a shared list so categories stay consistent. If
their work is missing, they can suggest it; the suggestion waits for review before
it becomes an option for anyone to select.

## User journey

```mermaid
flowchart LR
  Open["Open Provider application"] --> Load["Load active categories"]
  Load --> Choose["Select category tags"]
  Choose --> Found{"Found every category?"}
  Found -->|Yes| Send["Send application"]
  Found -->|No| Suggest["Suggest a missing category"]
  Suggest --> Queue["Suggestion waits for review"]
  Queue --> Decision{"Reviewer approves?"}
  Decision -->|No| Send
  Decision -->|Yes| Added["Added to shared category list"]
  Added --> Send
```

## System overview

```mermaid
flowchart TD
  Catalog["API active specialty catalog"] --> Form["Mobile Provider form"]
  Form --> Draft["Application draft"]
  Draft --> Summary["Visible selected tags"]
  Draft --> Submit["Existing API application submission"]
  Form --> Suggestion["API specialty suggestion"]
  Suggestion --> Pending["Pending review storage"]
  Pending --> Admin["Authorized reviewer"]
  Admin -->|Approve| Catalog
  Admin -->|Reject| Rejected["Not in active catalog"]
```

## Privacy

```mermaid
flowchart LR
  Tags["Active selected category names"] --> Summary["Shown in the form"]
  Tags --> Payload["Existing application payload"]
  Suggestion["New text suggestion"] --> Review["Pending review only"]
  Review -.-> Catalog["Not active until approved"]
  Documents["Identity documents"] --> PrivateUpload["Existing private document flow"]
  PrivateUpload -.-> Summary
```

Suggestions are stored separately and do not become active or searchable before an
authorized review. Identity documents do not appear in the category summary and
continue using the existing private upload flow.

## Glossary

| Term | Plain-English meaning |
|---|---|
| Category tag | A selectable label for the kind of work a Provider offers. |
| Specialty catalog | The up-to-date list of labels provided by the API. |
| Selected-tags summary | A compact list showing the applicant's current choices. |
| Category suggestion | A request for a missing label; it does not become active until reviewed and approved. |
