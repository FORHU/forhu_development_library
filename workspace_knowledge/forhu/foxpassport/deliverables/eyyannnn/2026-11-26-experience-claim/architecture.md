---
title: Experience claim, architecture
status: active
updated: 2026-11-26
created_by: eyyannnn
updated_by: []
---

# Experience claim: architecture

## How it works

- `roles/domain/experience.dart`: `baseMaxYears` 30, `claimMaxYears` 50, `experienceBracket` (31–34 → 30, 35–39 → 35, 40–44 → 40, 45–49 → 45, 50 → 50), `bracketLabel` ("40+", "50"), the same rules as web `experienceBracket.ts` and api `utils/years-of-experience.ts`.
- Drafts (`ProviderApplicationDraft`, `RoleApplicationDraft`) carry `claimingExperience`; `years` accepts up to 30, or 50 when claiming. A claim needs years over 30 and a PDF CV.
- The CV is sent as multipart `portfolioFile`. For the Event Foxer that is the same slot as the optional portfolio, which the claim makes required and PDF-only.
- The years field refuses a digit edit over the limit; the first refusal reveals the claim box.

## How it collides with the project

- **API (api#508):** 0–30 as before; 31–50 needs `portfolioFile` or `portfolioFileId`, PDF; over 50 refused; claims stored as brackets. No other contract change.
- **Event Foxer portfolio:** shares `portfolioFile` with the CV; ticking the claim clears an earlier portfolio file, as the web does.

```mermaid
flowchart LR
  T[Types years] -->|over 30| R[Refused + message] --> B[Claim box]
  B -->|ticked| C[Up to 50 + bracket + CV PDF]
  C --> S[POST apply: experience + portfolioFile]
```
