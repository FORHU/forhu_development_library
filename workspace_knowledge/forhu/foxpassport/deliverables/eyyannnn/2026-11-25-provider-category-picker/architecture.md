---
title: Provider application: grouped category picker (architecture)
status: active
updated: 2026-11-25
created_by: eyyannnn
updated_by: []
---

# Grouped category picker (mobile#522)

- `ProviderSpecialty.group` (`ProviderSpecialtyGroup`) from api#503's `group`; `groupSpecialties` keeps API order, ungrouped last.
- Step 2: a `_GroupHeading` per main category (icon from the catalog's Material icon name, "MAIN CATEGORY" eyebrow, name, picked count; a header for screen readers, not tappable), then its subcategory cards. Ungrouped under "More". No `group` from the API: the flat list as before.
- Only step 2 changes; profile edit, search and leaderboard filters still show the flat list (follow-up).
- Conflicts with mobile#521 in the page and ARB: keep both, rerun gen-l10n.
