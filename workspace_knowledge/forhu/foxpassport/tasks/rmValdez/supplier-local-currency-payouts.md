---
title: Supplier payouts in local currency
status: in progress
updated: 2027-01-01
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
assigned_agent: codex
priority: 1
dependencies: []
---

# Supplier payouts in local currency

## Status and resume point

- **Assigned agent:** Codex (owner, 2027-01-01: Codex does all remaining work; Claude handed over)
- **State:** in progress. D20 to D22 are answered. Work that suits every provider goes on; real payouts abroad stay blocked.
- **Blocked part:** choosing the provider. It needs written answers to the [questions](../../deliverables/rmValdez/2026-12-31-supplier-local-currency-payouts/provider-questions.md) and a lawyer. Recovery from later payouts needs an approved agreement clause (api#945).
- **On `staging`:** Stripe's costs and settled amounts ([api#1016](https://github.com/FORHU/fox-passport-republic-api/pull/1016)), payouts in the settled currency, off by default ([api#1017](https://github.com/FORHU/fox-passport-republic-api/pull/1017)), what a Supplier owes ([api#1018](https://github.com/FORHU/fox-passport-republic-api/pull/1018)), and the rate on Web and Mobile ([app#689](https://github.com/FORHU/fox-passport-republic-app/pull/689), [mobile#847](https://github.com/FORHU/fox-passport-republic-mobile/pull/847)).
- **Known limit:** a booking with a paid later change has no single source payment, so its payout isn't converted.
- **Next:** the owner sends the provider questions and the [lawyer questions](../../deliverables/rmValdez/2026-12-31-supplier-local-currency-payouts/lawyer-questions.md). Daily batching and the provider itself wait for the answers.
- **Design:** [architecture](../../deliverables/rmValdez/2026-12-31-supplier-local-currency-payouts/architecture.md), [steps](../../deliverables/rmValdez/2026-12-31-supplier-local-currency-payouts/deliverables.md).
