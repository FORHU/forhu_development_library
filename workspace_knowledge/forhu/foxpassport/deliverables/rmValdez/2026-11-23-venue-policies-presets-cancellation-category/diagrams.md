# Diagrams - Venue Policies, Presets, Cancellation & Category Validation

```mermaid
flowchart TD
    A[Host opens Venue Studio] --> B[Selects Venue Type: Indoor / Outdoor / Mix / Hotel / Beach Resort / Garden]
    A --> C[Configures Features & Add-ons]
    C --> C1[Can edit Preset Name & Price inline]
    A --> D[Dedicated Venue Policies Section]
    D --> D1[Add, Edit, Remove Venue Policies]
    A --> E[Selects Cancellation Policy]
    E -->|Flexible| F[Configure Refund % & Deadline Hours]
    E -->|Non-Refundable| G[0% Refund, No Custom Rules Needed]
    F --> H[Save Draft / Submit Venue]
    G --> H
    H --> I[Backend validates & stores clean data]
```
