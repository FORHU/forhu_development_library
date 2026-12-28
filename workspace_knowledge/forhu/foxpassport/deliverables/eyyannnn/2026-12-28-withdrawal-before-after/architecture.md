---
title: Withdrawal price review Before and After, architecture
status: in progress
created_by: eyyannnn
updated_by: []
---

# Architecture

One widget change in `supplier_withdrawal_price_review_card.dart`. The model (`SupplierWithdrawalPriceReview`) already carries `previousTotal` and `revisedTotal`; the card now shows both, through two new strings in `app_en.arb` (`supplierWithdrawalReviewBefore`, `supplierWithdrawalReviewAfter`, replacing `supplierWithdrawalReviewPrice`). When there is no revised total the card is unchanged (host checks the price, no Accept button). No API change. The generated l10n files are regenerated and committed.
