# Diagrams & Plain-Language Guide: Event Coordinator and the Admin Page

## Plain-English summary

An Event Coordinator is a Provider who steps in to run an event when the Event Foxer isn't there. People become Event Coordinators by applying and passing a background check. The Admin page also had an "Event Coordinator" button that let an admin give the role directly, skipping that check. The button is gone, and the server refuses that shortcut too. Nothing changes for people who are already Event Coordinators, and anyone can still apply for it.

## How someone becomes an Event Coordinator

```mermaid
flowchart LR
    A["Provider applies as<br/>Event Coordinator"] --> B["Background clearance<br/>reviewed by admin"]
    B -- "Approved" --> C["Event Coordinator role"]
    D["Admin page:<br/>Assign roles"] -. "no longer possible" .-> C
```
