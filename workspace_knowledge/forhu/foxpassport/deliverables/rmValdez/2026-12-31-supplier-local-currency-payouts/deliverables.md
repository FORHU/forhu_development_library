---
title: Supplier payouts in local currency, deliverables
status: planned
created_by: rmValdez
updated_by: []
updated: 2026-12-31
---

# Supplier payouts in local currency: deliverables

- [x] Find out why peso payouts fail (US account, payments settle in USD)
- [x] Compare Stripe's options and read the limits, fees and countries
- [x] Check what the test account allows
- [x] Compare other payout companies (D22), as far as their public pages go
- [ ] **Owner:** send the [questions](provider-questions.md) to the providers
- [ ] **Owner, optional:** switch on Global Payouts in the Stripe test sandbox
- [ ] Test-mode trial: one made-up Philippine Supplier, one PHP payout, one returned payout
- [ ] Confirm the fee and rail for the Philippines with Stripe
- [x] **Owner:** D20 (fees) and D21 (recovery after a payout) decided
- [ ] **Owner:** send the [questions](lawyer-questions.md) to a lawyer
- [ ] **Owner and lawyer:** licences and the recovery clause, before real money
- [x] API: shares of a payout never add up to more than what was collected
- [x] API: settled amount and rate on each payout; Connect transfers in the settled currency, behind `PAYOUTS_IN_SETTLED_CURRENCY` (off)
- [x] Web and Mobile: what a converted payout was sent as, and the rate
- [x] API: conversion and payout costs, kept apart
- [x] API: what a Supplier owes, shown to admins
- [ ] API: recover it from later payouts, only with a signed agreement (api#945)
- [ ] API: the chosen provider, behind a switch that is off
- [ ] Web and Mobile: setup and amounts in the Supplier's currency
- [ ] Full journey in test mode: pay, wait, pay out, refund before and after

## Done when

A made-up Supplier in the Philippines receives PHP, and one in the US receives USD, in test mode. Asking twice pays once, and an unanswered request never pays twice.
