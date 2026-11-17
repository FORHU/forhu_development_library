---
title: KPI card icons — deliverables
created_by: As3l
updated_by: []
updated: 2026-11-17
---

# KPI card icons — deliverables

1. [x] Create `fix/kpi-card-icons` from `fix/tin-country-format` (stacked) and move #301 to In progress.
2. [x] `KPICards.tsx`: replace the 20%-opacity watermark with a tinted badge and full-colour icon. Add `aria-hidden` and label padding.
3. [x] `dashboardData.ts`: add `iconBg`, change earnings to `payments`, change the rating icon to yellow-500.
4. [x] Type-check, ESLint on the changed files, and `pnpm validate` pass.
5. [ ] Visual check as a host on `/creator-dashboard`: light and dark themes, phone (2-column) and desktop (4-column) widths.
6. [ ] `/code-reviewer`, then mark the task done and open the PR to `staging` (`Closes #301`). Note the stacked base in the PR.
