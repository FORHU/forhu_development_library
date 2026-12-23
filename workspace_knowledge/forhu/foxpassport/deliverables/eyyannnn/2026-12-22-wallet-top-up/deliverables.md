---
title: Wallet top-up and bought Tokens, deliverables
created_by: eyyannnn
updated_by: []
---

# Deliverables

1. [x] Issues: mobile#771 (top up from the Wallet) and api#880 (bought Tokens in the wallet), linked to each other.
2. [x] API: the wallet returns `purchasedCoins` and `boughtHistory` (top-ups, bought Tokens spent on packages and accepted voice requests); `history` and `coins` unchanged.
3. [x] API test over HTTP: a package paid with both kinds, a paid and an unpaid top-up, an accepted and a declined voice request.
4. [x] App: the bought Tokens line, Top up Tokens beside Redeem rewards (stacked when they don't fit), the wallet read again after a payment, bought lines in History.
5. [x] App tests: model, titles, the top-up round trip (paid and left), side by side and stacked at 320 px with doubled text.
6. [x] Full suites (API 5,028 tests, app 2,907), PRs to `staging`: api#881 (closes #880) and mobile#773 (closes #771). CI passed on both.
7. [x] Local preview: merged into the API's `local/preview-reels` and the phone's `local/preview-demo`.
8. [ ] Review and merge (not ours), then the checkpoint closes #880 and #771.
