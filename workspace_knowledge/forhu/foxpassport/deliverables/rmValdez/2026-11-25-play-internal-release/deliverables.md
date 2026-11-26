---
title: Deliverables - Release to Google Play internal testing (mobile#518)
status: active
updated: 2026-11-25
created_by: rmValdez
updated_by: []
---

# Deliverables: Release to Google Play internal testing (mobile#518)

- [x] Workflow and signing check (mobile#520 merged to `staging`).
- [x] `play-store` environment; `PLAY_SERVICE_ACCOUNT_JSON` secret.
- [x] Bundle and test APK 1.0.0 (10) built locally and checked.
- [ ] Test through Play internal app sharing (no upload key needed); steps in the [task](../../../repositories/fox-passport-republic-mobile/tasks/rmValdez/play-internal-release.md).
- [ ] The right upload key (see architecture).
- [ ] The other five secrets (commands in mobile#520), for that key.
- [ ] Replace the pasted service-account key.
- [ ] Deliver mobile `staging` to `main`, then run the workflow.
