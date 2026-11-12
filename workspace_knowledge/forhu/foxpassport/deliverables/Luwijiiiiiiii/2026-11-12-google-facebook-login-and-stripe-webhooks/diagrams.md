---
title: Google and Facebook Login, then Stripe Webhooks Visual Diagrams & Plain-Language Guide
status: active
updated: 2026-11-12
created_by: Luwijiiiiiiii
updated_by: []
---

# Google and Facebook Login, then Stripe Webhooks: Visual Diagrams & Plain-Language Guide

Saved in `workspace_knowledge/forhu/foxpassort/deliverables/Luwijiiiiiiii/2026-11-12-google-facebook-login-and-stripe-webhooks/diagrams.md`.
For anyone who isn't a developer. Technical design: [architecture.md](architecture.md).

---

## 1. What Is This Feature in Plain English?

- **Google and Facebook Login:** instead of making up a new password, people tap "Continue with Google" or "Continue with Facebook" and they're in. It's like showing a driver's licence at the door instead of being given a new membership card.
- **Why some people saw "account not linked":** if someone once signed up with an email and password but never confirmed that email, Fox Passport can't be sure the email is really theirs, so it won't join their Google login to that account. Now the app tells them what to do: sign in with the password (or use Forgot password), type the code we email, and Google works from then on.
- **Stripe webhooks (next week):** when someone pays, Stripe (the payment company) sends Fox Passport a short message saying "this payment went through" or "this payment failed". Next week makes sure every one of those messages is checked, acted on exactly once, and shows up on the booking.

## 2. Visual User Journey (What The User Sees & Experiences)

```mermaid
flowchart TD
  A[Tap Continue with Google] --> B[Pick a Google account]
  B --> C{Is this email<br/>already on Fox Passport?}
  C -- No --> D[New account created<br/>Welcome screen]
  C -- Yes, email confirmed --> E[Signed in to their<br/>existing account]
  C -- Yes, email never confirmed --> F[Message: sign in with your password<br/>or Forgot password, then enter the code]
  F --> G[Sign in with password]
  G --> H[Enter the 6-digit code from the email]
  H --> I[Next time: Continue with Google works]
```

## 3. High-Level System Architecture (How The Pieces Fit Together)

```mermaid
flowchart LR
  P[Phone app or website] -->|"Who are you?"| GF[Google or Facebook]
  GF -->|"This is Ana, ana@mail.com"| P
  P -->|Passes that on| FP[Fox Passport server]
  FP -->|Checks and remembers| DB[(Accounts)]
  ST[Stripe] -->|"Payment done / failed"| FP
  FP -->|Updates| BK[(Bookings and invoices)]
```

## 4. Privacy & Access Control (Why Data Is Safe)

```mermaid
flowchart TD
  A[Someone signs in with Google as ana@mail.com] --> B{Does a Fox Passport account<br/>with ana@mail.com exist?}
  B -- No --> C[Create a new account for them]
  B -- Yes --> D{Was that account's email<br/>ever confirmed with a code?}
  D -- Yes --> E[Join Google to that account]
  D -- No --> F[Don't join yet:<br/>whoever made that account may not own the email]
  F --> G[Owner confirms the email with a code,<br/>then Google is joined]
```

Fox Passport never sees anyone's Google or Facebook password. Stripe messages are only accepted when they carry Stripe's secret signature, so nobody can fake a "payment done" message.

## 5. Plain-Language Glossary

| Term | What It Means in Plain English |
| :--- | :--- |
| **Sign in with Google / Facebook (SSO)** | Using an account you already have to get in, like showing an ID you already carry. |
| **Verified email** | An email address proven to be yours, because you typed the code we sent to it. |
| **Account not linked** | Google and the Fox Passport account weren't joined because the account's email was never confirmed. |
| **Consent screen** | The Google page that says "Fox Passport wants your name and email"; it must be published for everyone to use Google sign-in. |
| **SHA-1 / signing key** | A fingerprint of who built the app. Google only lets apps with a registered fingerprint use Google sign-in. |
| **Webhook** | A message Stripe sends to Fox Passport by itself when something happens to a payment, like a delivery notification. |
| **Idempotent** | Doing it twice has the same effect as once: if Stripe sends the same message twice, the booking is only confirmed once. |
