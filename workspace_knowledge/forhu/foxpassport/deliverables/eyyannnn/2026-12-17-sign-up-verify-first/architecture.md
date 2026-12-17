---
title: Sign-up verify-first — architecture
created_by: eyyannnn
updated_by: []
updated: 2026-12-17
---

# Sign-up verify-first — architecture

## Today

Web and mobile call Better Auth `POST /sign-up/email` with name, email and password. The account is created at once (unverified), and the emailOTP plugin mails a 6-digit code. The code screen then verifies the email. The web form shows a Username box but never sends it.

## Change

A small Better Auth plugin (`src/infrastructure/auth/sign-up-first.plugin.ts`) adds three endpoints under `/api/auth` and `/api/v1/auth`:

| Step | Endpoint | Body | Answer |
|---|---|---|---|
| 1 | `POST /sign-up/start` | `email` | `{ success }`; 422 if the email has an account |
| 2 | `POST /sign-up/verify-email` | `email`, `otp` | `{ token }` (one-time, 30 min) |
| 3 | `POST /sign-up/complete` | `email`, `token`, `firstName`, `middleName?`, `lastName`, `password`, `rememberMe?` | `{ token, user }` (session) |

- The code and token live in the `verification` table as SHA-256 hashes (`sign-up-otp-<email>`, `sign-up-token-<email>`). Each is deleted atomically when spent. A wrong code adds one attempt; after 5 it is locked.
- The password policy runs in the existing before hook (`/sign-up/complete` added to its path list).
- Rate limits: start uses its own code-sending budget (`otp-send:sign-up`), verify uses the wrong-code limit, complete uses the sign-up limit.
- The account is created with `emailVerified: true`, `name` joined from the parts, and no username. The existing create hook links pending invitations.
- `User` gets nullable `firstName`, `middleName`, `lastName`. They're Better Auth additional fields with `input: false`, so `/sign-up/email` and `/update-user` can't set them. `PUT /profile` edits them and joins `name` again.
- Account setup (`needsCredentialSetup`) now means "no username, or Google without a password".

## Collision analysis

- `/sign-up/email` is unchanged, so the web and mobile keep working until they move.
- Accounts without a username (web email sign-ups, Facebook) will be asked for one at their next sign-in.
- Account deletion clears the parts along with `name`.
