---
title: Provider application: one field per link (architecture)
status: active
updated: 2026-11-25
created_by: eyyannnn
updated_by: []
---

# One field per link (mobile#519)

- `WorkLinkKind` (facebook, instagram, tiktok, youtube, website) with the hosts each accepts; `normalizeWorkLink` adds `https://`; `workLinkProblem` returns `invalid` or `wrongSite` (subdomains accepted, look-alike hosts refused).
- `ProviderApplicationDraft.links` (per kind) replaces the comma-separated `portfolio`; `portfolioLinks` (field order, each once) is still sent as `portfolioUrls`; `linkProblems` blocks step 1.
- Step 1 shows one `TextFormField` per kind with its Font Awesome icon (already a dependency).
- No API change. The other role applications keep their own links field (out of scope).
