# Diagrams: Venue Icon & Simplified Address Flow

```mermaid
flowchart TD
    A[Host creates/edits venue] --> B[Enter Venue Details & Address]
    B --> C[Select Country / Province / City / Barangay]
    C --> D[Coordinates Geocoded lat, lng]
    D --> E[LocationMap displays Pin preview]
    E --> F[Publish Venue]
    F --> G[Backend validates Address, City, Country, Capacity, Description]
    G --> H[Venue Saved & Published successfully without drawing shapes]
```
