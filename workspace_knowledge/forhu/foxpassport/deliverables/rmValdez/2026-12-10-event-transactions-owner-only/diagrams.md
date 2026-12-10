---
title: Remove the unscoped POST /event-transactions (api#676) - diagrams
created_by: rmValdez
updated_by: []
updated: 2026-12-10
---

# Diagrams: remove the unscoped POST /event-transactions

## In plain words

There was a hidden door in the server that let any logged-in person add items and charges to someone else's event, and block providers' calendars. No screen in the apps used it. It is now removed; adding items still works through the normal package and quotation steps, which check who you are.
