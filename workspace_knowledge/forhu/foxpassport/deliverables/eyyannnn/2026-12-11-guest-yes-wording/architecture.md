---
title: Wording for a guest without an account (api#651): architecture
created_by: eyyannnn
updated_by: []
---

# Wording for a guest without an account (api#651): architecture

The booker's guest list shows `Said yes, not signed up` when a guest accepted but has no account. Web adds `userId` to `BookingGuest`; mobile adds `hasAccount` to `Guest`. No API change: `userId` is already returned. The host's door list is unchanged.
