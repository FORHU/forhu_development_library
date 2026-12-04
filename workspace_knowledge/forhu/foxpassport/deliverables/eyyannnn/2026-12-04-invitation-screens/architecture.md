---
title: Invitation screens: architecture
status: active
updated: 2026-12-04
created_by: eyyannnn
updated_by: []
---

# Invitation screens: architecture

- **Web:** `/invite/[token]` (noindex) loads and answers the invitation through `/api/proxy`, so a signed-in guest's answer claims it. Sign-up uses the existing auth forms inside the page; the return path brings the guest back. The API links the invitation once the invited email is verified.
- **Mobile:** a go_router screen reached from the `BOOKING_INVITATION` notification; app links later.
- **Collision check:** shared web files touched are `SignupForm.tsx` (a `compact` mode; the popup is unchanged) and `returnTo.ts`.
- Screen behaviour: [requirement](../../../requirements/guest-invitation-screens.md).
