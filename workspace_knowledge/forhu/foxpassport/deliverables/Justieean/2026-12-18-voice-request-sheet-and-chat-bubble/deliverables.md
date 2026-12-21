---
title: Voice request sheet and chat bubble: deliverables
status: active
updated: 2026-12-18
created_by: Justieean
updated_by: []
---

# Deliverables

1. **Mobile:** request bottom sheet replacing the record and sent pages; sent-requests section in Messages; chat voice bubble; strings.
2. **API:** `box=out` returns `to` and `expiresAt`; spec extended.
3. **Verify:** mobile `flutter analyze` and `flutter test`; API spec, `tsc`; Pixel run against the API preview on 6002.
4. **Open:** retarget api#831 and mobile#715 to `staging` now that the citizen-voice PRs are merged; merge in order; walk the flows on a phone.
