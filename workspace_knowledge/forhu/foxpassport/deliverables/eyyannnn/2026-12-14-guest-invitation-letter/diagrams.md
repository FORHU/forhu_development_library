# Diagrams — guest invitation letter (api#573)

In plain words: a guest opens a printable letter for the event. Before they attend it is a plain invitation. After they were checked in and the app stamped their passport, the same letter carries that stamp.

```mermaid
flowchart LR
  A[Guest or booker asks for the letter] --> B{Allowed?}
  B -- no --> C[Not found]
  B -- yes --> D{Passport stamp for this guest?}
  D -- no --> E[Plain A4 invitation]
  D -- yes --> F[A4 invitation with fox stamp]
```
