---
title: Open packages and applications (diagrams)
status: active
updated: 2026-11-24
created_by: eyyannnn
updated_by: []
---

# Diagrams

```mermaid
sequenceDiagram
  participant P as Provider or Mayor
  participant API
  participant EF as Event Foxer
  P->>API: Open packages (role checked)
  API-->>P: packages being built, with taken spots
  P->>API: Apply with my listing
  API-->>P: refused if the spot is taken or already applied
  API->>EF: New application
  EF->>API: Accept
  API->>API: add the listing as an accepted line
  API->>P: Accepted
  API->>P: others for that spot: declined (spot filled)
```

## In plain words

While an Event Foxer builds a package, it is open: Providers and venues can see it and offer one of their listings. Each package has one venue and one of each kind of service or gear. If that place is already taken, nobody else can apply for it. The Event Foxer picks from the applications; picking one fills the place and tells the others.
