---
title: Sign-up verify-first — deliverables
created_by: eyyannnn
updated_by: []
updated: 2026-12-17
---

# Sign-up verify-first — deliverables

1. **API (api#817)**: name fields and migration, plugin, rate limits, account setup rule, profile edit, tests. PR to `staging`.
2. **Mobile (mobile#698)**, after the API is on dev:
   - Step 1: first, middle (optional), last name and email.
   - Step 2: the code, with resend.
   - Step 3: password, then sign in.
   - Then the username screen.
   - Profile name from the parts. Tests. PR.
3. **Web (web#582)**, after the API is on dev: the same steps in SignupForm, MobileAuthPage and SignUpPanel; profile settings name parts; tests. PR.
4. **Canvas**: Create account row shows the three steps.
