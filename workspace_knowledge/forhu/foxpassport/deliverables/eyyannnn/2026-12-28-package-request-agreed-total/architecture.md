---
title: A package request keeps the price the customer was shown, architecture
status: in progress
created_by: eyyannnn
updated_by: []
---

# Architecture

One change in `match-request.service.ts`, `foxerRespond`: after a package request moves to `accepted`, if it has no `agreedTotal` yet, the total the Foxer's acceptance told the Citizen (`assertPackageCoversItsCosts`) is saved with `MatchRequestRepo.setAgreedTotal`. `pay` already refuses a higher price against `agreedTotal` (409 `PRICE_CHANGED`, nothing charged), so no change there. A request that already has a total is not touched. Two tests in `match-request.integration.test.ts`.
