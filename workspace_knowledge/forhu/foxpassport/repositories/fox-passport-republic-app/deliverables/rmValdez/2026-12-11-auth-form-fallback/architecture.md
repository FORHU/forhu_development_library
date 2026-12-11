---
status: in progress
created_by: rmValdez
updated_by: [rmValdez]
---

# Sign-in form initialization

Desktop and mobile render disabled credential inputs and submit buttons until React attaches their handlers. Both forms declare POST. After hydration, the existing authentication handler owns the request. There is no API contract or schema change.
