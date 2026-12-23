---
title: Saved cards, deliverables
status: in progress
created_by: eyyannnn
updated_by: []
---

# Deliverables (after the owner checks the plan)

1. [x] Owner confirmed the plan (2026-12-22); issues created: [FORHU/fox-passport-republic-api#879](https://github.com/FORHU/fox-passport-republic-api/issues/879) and [FORHU/fox-passport-republic-mobile#772](https://github.com/FORHU/fox-passport-republic-mobile/issues/772). Not on the board yet: `gh` lacks the `project` scope.
2. [x] API: customer per user, save on request at all six payment places, pay with a saved card, list and remove; RBAC allow-list; tests (concurrent first payments make one customer; someone else's card refused; no card data beyond brand, last 4, expiry). Done 2026-12-22 on `feat/saved-cards` (f1137514). Saving is offered at confirm time by the app, so the API only puts the payer's customer on every payment.
3. [x] Mobile: save box on Pay, saved cards first at Pay, "Use another card", Saved cards in the wallet with Remove; tests. Done 2026-12-22 on `feat/saved-cards` (4df6164e).
4. [ ] Try it on the iPhone with Stripe test cards (save, pay with it, remove) against the local API.
5. [x] PRs to `staging` (Closes the issues): [api#885](https://github.com/FORHU/fox-passport-republic-api/pull/885), [mobile#777](https://github.com/FORHU/fox-passport-republic-mobile/pull/777). Both are in both local previews.
