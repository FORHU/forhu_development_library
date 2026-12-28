---
title: Gear and service booking notifications, diagrams
status: in progress
created_by: eyyannnn
updated_by: []
---

# In plain words

Someone who rents out gear or offers a service used to find out about a new booking or a reported problem only if the app happened to be open on that screen. Now they get a notification when a booking is paid and when the customer reports a problem. When an admin settles a reported problem, both the customer and the supplier are told which way it went.

```mermaid
flowchart LR
  A[Customer pays] --> B[Supplier told: new booking]
  C[Customer reports a problem] --> D[Supplier told, with the reason]
  D --> E[Admin rules]
  E --> F[Customer told]
  E --> G[Supplier told]
```
