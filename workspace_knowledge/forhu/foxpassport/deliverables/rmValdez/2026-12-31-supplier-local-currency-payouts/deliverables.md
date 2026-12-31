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
- [ ] **Owner:** switch on Global Payouts in the Stripe test sandbox
- [ ] Test-mode trial: one made-up Philippine Supplier, one PHP payout, one returned payout
- [ ] Confirm the fee and rail for the Philippines with Stripe
- [ ] **Owner:** decide D20 (fees) and D21 (recovery after a payout)
- [ ] **Owner and lawyer:** D22 (licences), before real money
- [ ] API: settled amount and rate on each payout; Connect transfers in the settled currency
- [ ] API: Global Payouts route behind a switch that is off
- [ ] Web and Mobile: setup and amounts in the Supplier's currency
- [ ] Full journey in test mode: pay, wait, pay out, refund before and after

## Done when

A made-up Supplier in the Philippines receives PHP, and one in the US receives USD, in test mode. Asking twice pays once, and an unanswered request never pays twice.
