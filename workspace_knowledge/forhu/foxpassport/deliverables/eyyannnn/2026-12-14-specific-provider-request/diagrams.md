# Diagrams — specific provider request (api#654)

In plain words: a citizen asks for one particular provider and pays a small fixed fee for that request. If the provider says no, the fee comes back.

```mermaid
flowchart TD
  A[Citizen picks a provider in a custom event request] --> B[Quote shows the fee]
  B --> C[Citizen pays quote + fee]
  C --> D[Foxer and provider notified]
  D --> E{Provider answers in 48 h}
  E -- accepts --> F[Provider added, platform keeps fee]
  E -- declines / no answer / booked --> G[Fee refunded once, citizen told, Foxer offers replacements]
```
