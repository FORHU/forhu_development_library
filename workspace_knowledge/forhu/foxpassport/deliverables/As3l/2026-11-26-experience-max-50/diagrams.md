---
title: Years of Experience capped at 30, with CV-verified claims up to 50 — diagrams
status: active
created_by: As3l
updated_by: []
updated: 2026-11-26
---

# Years of Experience capped at 30, with CV-verified claims up to 50 — diagrams

## Plain-language summary

When someone applies to be an Event Foxer, Provider or Event Coordinator, they enter how many years of experience they have. Until now the box took any number, even a million.

Now the most anyone can simply type is 30. People with more experience tick "I have more than 30 years of experience". They can then enter up to 50, and they have to upload a CV. The CV must list their jobs with dates and at least two references who can vouch for them.

Our team reads the CV and contacts the references, and then does one of two things:
- **The claim checks out:** they approve the application with the real number.
- **It doesn't check out:** they set the number to 30 and ask for a better CV, explaining what's missing. Once a better CV comes in, they can still approve the full number.

## What the applicant sees

```mermaid
flowchart LR
  A[Types 2, 5] --> OK[Box shows 25]
  B[Types 3, 1] --> NO[Box stays at 3:<br/>'Maximum is 30 years. More than that? Tick the box below.']
  NO --> OFFER[The 'more than 30 years' box appears]
  OFFER --> C[Ticks it, types 42] --> BR["Counts as 40+"] --> CV[Asked for a CV with references]
  CV --> SEND[Application sent for review]
```

## What our team does

```mermaid
flowchart LR
  R[Application claims 42 years] --> CHECK[Read the CV, call the references]
  CHECK -- checks out --> Y[Approve at 42]
  CHECK -- doesn't check out --> N[Set to 30, ask for a better CV with a note]
  N --> NEW[Applicant sends a new CV] --> CHECK
```

## Glossary

| Term | Meaning |
|---|---|
| Years of experience | How long someone has done this work, in whole years: up to 30, or up to 50 with a CV |
| Claim | Saying you have more than 30 years. It needs proof |
| Bracket | More than 30 years is grouped: 31–34 is 30+, 35–39 is 35+, 40–44 is 40+, 45–49 is 45+, and 50 is 50 |
| CV with references | A document listing each job with dates, plus at least two people we can contact to confirm it |
| Refused | The keystroke is ignored, so the number in the box doesn't change |
| Flag the CV | Our team asks the applicant to upload a better CV, with a note saying why |
