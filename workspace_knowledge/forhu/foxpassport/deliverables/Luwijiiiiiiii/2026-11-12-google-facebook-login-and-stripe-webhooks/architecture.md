---
title: Google and Facebook Login, then Stripe Webhooks Feature Architecture
status: active
updated: 2026-11-12
created_by: Luwijiiiiiiii
updated_by: []
---

# Google and Facebook Login, then Stripe Webhooks Feature Architecture

Saved in `workspace_knowledge/forhu/foxpassport/deliverables/Luwijiiiiiiii/2026-11-12-google-facebook-login-and-stripe-webhooks/architecture.md`.
Plan: [deliverables.md](deliverables.md). Plain-language guide: [diagrams.md](diagrams.md).

---

## 1. Feature Overview & Objectives

- **Login (Thu 12 to Fri 13):** a citizen signs up or signs in with Google or Facebook on the website and the Android app, against the API's Better Auth.
- **Stripe webhooks (Mon 16 to Fri 20):** every payment event Stripe sends is verified, processed exactly once, and reflected on the booking, invoice or connected account.

## 2. How The New Feature Works

### Login

- **Web:** `startSocialSignIn` (`src/shared/auth/session-api.ts`) sends the browser to Google/Facebook through Better Auth. The provider returns to `${BETTER_AUTH_URL}/api/auth/callback/<provider>`, which sets the session cookie and redirects to `/auth/<provider>/callback`.
- **Mobile:** native `google_sign_in` / `flutter_facebook_auth` mint a token on the phone (Google ID token addressed to the Web client; Facebook user access token). `POST /api/v1/auth/sign-in/social` with `idToken` verifies it and returns a Better Auth session token.
- **Account linking:** an existing user with the same email gets the provider attached (`accountLinking.trustedProviders: ["google", "facebook"]`), **only if that user's own email is verified** (Better Auth `requireLocalEmailVerified`). Otherwise `account_not_linked`.
- **Verification gate (PR api#329):** password sign-in requires a verified email (403 `EMAIL_NOT_VERIFIED`, code mailed); the web and mobile code screens handle it. "Forgot password" also verifies.

### Stripe webhooks (current state on `staging`, 12 Nov)

- `POST /api/v1/payments/webhook`, raw body (`app.ts`), signature checked with `STRIPE_WEBHOOK_SECRET` in `payment.controller.ts`.
- Two dispatch paths:
  - `checkout.session.completed`, `checkout.session.expired`, `payment_intent.succeeded` go through `WebhookSvc.processEventWithIdempotency` (stored in `PaymentProviderEvent`).
  - Everything else goes to `PaymentSvc.handleStripeEvent` without the stored-event check: `payment_intent.payment_failed` (logs only), `charge.refunded`, `refund.updated`, `account.updated`.

## 3. How It Collides & Integrates With The Project

| Area | Impact |
|---|---|
| Better Auth config (`src/infrastructure/auth/better-auth.ts`) | Login: `requireEmailVerification` changes sign-in for every unverified user and makes sign-up return no session. Lead decision on PR api#329. |
| Web and mobile auth flows | Both already route a 403 on login to the code screen; neither uses the sign-up session. |
| Google Cloud project "Fox Passport Republic" | Web client `818004697802-ol9g…` serves the API and mobile; Android clients per signing key (SHA-1). Consent screen must be published for non-test users. |
| Meta app `1516141770554323` | Development mode returns no email (`email_not_found`); must be Live. |
| Deploys | `dev.foxpassport.com` deploys from `main` (API, web). A fix reaches it only after the lead releases `staging` → `main`. |
| Payments (`src/modules/payment`, `refund`, `stripe-connect`) | Webhooks: touches booking confirmation, invoices, refunds and payout flags. A webhook that 500s is retried by Stripe, so handlers must stay idempotent. |
| Deploy secrets | `deploy-dev.yml` writes `STRIPE_WEBHOOK_SECRET` only when non-empty. It is not in the API's `staging` environment or repository secrets (it may be an organization secret, which needs an org admin to confirm). Pending. |

## 4. Architectural Data Flow & Topology

### 4.1 Structural Component & Boundary Diagram

```mermaid
flowchart LR
  subgraph Clients
    W[Web app<br/>Next.js]
    M[Android app<br/>Flutter]
  end
  subgraph Providers
    G[Google]
    F[Facebook]
    S[Stripe]
  end
  subgraph API[fox-passport-republic-api]
    BA[Better Auth<br/>/api/auth/*]
    WH[Webhook<br/>/api/v1/payments/webhook]
    PS[Payment, Refund,<br/>Stripe Connect services]
  end
  DB[(Postgres<br/>User, Account, Session,<br/>PaymentProviderEvent)]
  W -- redirect --> G & F
  G & F -- callback --> BA
  M -- native token --> BA
  M -. token from .-> G & F
  BA --> DB
  S -- signed event --> WH --> PS --> DB
```

### 4.2 Runtime Sequence Diagram

```mermaid
sequenceDiagram
  participant U as User (phone)
  participant G as Google
  participant A as API (Better Auth)
  participant D as Database
  U->>G: Continue with Google (account picker)
  G-->>U: ID token
  U->>A: POST /auth/sign-in/social {idToken}
  A->>D: Find account (google, sub) or user by email
  alt New email
    A->>D: Create user + google account
    A-->>U: Session token
  else Existing user, email verified
    A->>D: Link google account
    A-->>U: Session token
  else Existing user, email not verified
    A-->>U: 401 account not linked
    U->>G: Sign out of Google (next tap shows picker)
    Note over U: Message: sign in with password<br/>(or Forgot password), enter code
  end
```

## 5. Data Contracts & Interfaces

- `POST /api/v1/auth/sign-in/social` `{ provider, idToken: { token, accessToken? } }` → `{ token, user }`; 401 `OAUTH_LINK_ERROR` "account not linked".
- `POST /api/v1/auth/sign-in/email` → 403 `EMAIL_NOT_VERIFIED` for an unverified email (code mailed).
- `POST /api/v1/auth/sign-up/email` → `{ token: null, user }`; 422 `USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL`.
- Web callback `?error=account_not_linked` → `ACCOUNT_NOT_LINKED_MESSAGE` (`src/shared/auth/social-errors.ts`).
- Stripe: `POST /api/v1/payments/webhook` with `stripe-signature`; `PaymentProviderEvent` (provider, event id, type, payload, processed). Contract changes next week: Pending.

## 6. Security, Permissions & Access Control

- Account linking requires the existing account's email to be verified: blocks pre-account-hijacking (someone registering a victim's email with a password).
- Facebook emails are treated as unverified by Better Auth; trusting Facebook for linking was accepted on 20 Oct (app `docs/NEXT.md`).
- Client IDs are public; client secrets (`GOOGLE_CLIENT_SECRET`, `FACEBOOK_APP_SECRET`, `STRIPE_WEBHOOK_SECRET`) live only in GitHub secrets and local `.env`.
- Webhooks: never process an event without a valid signature; never trust event data without re-reading the object from Stripe when amounts matter (Pending review next week).
