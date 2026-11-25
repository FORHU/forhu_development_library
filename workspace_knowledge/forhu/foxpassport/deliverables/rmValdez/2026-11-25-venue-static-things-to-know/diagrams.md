---
title: Diagrams - Static Things to Know Section (api#433)
status: active
updated: 2026-11-25
created_by: rmValdez
updated_by: []
---

# Diagrams & Plain-Language Guide: Things to Know on the Venue Page

## Plain-English summary

The venue page listed alarms, cameras and house rules that nobody had entered, and promised free cancellation even when the venue would refund nothing. It now shows only what the venue set, and the refund you would really get.

## What a guest sees

```mermaid
flowchart TD
    A["Guest opens a venue"] --> B{"Venue listed rules?"}
    B -- Yes --> C["Shows those rules"]
    B -- No --> D["Says none are listed"]
    A --> E{"Cancellation policy set?"}
    E -- Yes --> F["Shows every refund step,<br/>or Non-refundable"]
    E -- No --> G["Says no refund is offered"]
```
