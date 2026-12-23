---
title: Wallet top-up and bought Tokens, diagrams
created_by: eyyannnn
updated_by: []
---

# In plain words

```mermaid
flowchart LR
  A[Wallet] -->|Top up Tokens| B[Pick a Token pack]
  B -->|Pay with card| C[Stripe takes the payment]
  C --> D[Server adds the bought Tokens]
  D --> E[Wallet shows them and the top-up]
  A -->|Redeem rewards| F[Rewards, paid with earned Tokens]
```

The Wallet now has a Top up Tokens button next to Redeem rewards. Tokens you buy are shown on their own line, because they pay for voice messages only. Earned Tokens still pay for rewards. History lists each top-up and every voice message paid with bought Tokens, next to what you earned and spent.

```mermaid
flowchart TB
  subgraph Card[Balance card]
    E1[1,240 Tokens: earned, for rewards]
    B1[+ 250 bought Tokens, for voice messages]
  end
  subgraph Hist[History, newest first]
    H1[Topped up Tokens +250, Bought Tokens]
    H2[25 voice messages −60, Bought Tokens]
    H3[25 voice messages −190, earned]
  end
```

A voice package paid partly with bought Tokens and partly with earned ones shows as two lines with the same name: one marked "Bought Tokens", one not.
