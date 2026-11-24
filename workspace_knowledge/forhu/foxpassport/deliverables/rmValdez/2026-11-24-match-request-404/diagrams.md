# Diagrams & Plain-Language Guide: Match Request 404

## Plain-English summary

When a client pressed "Send Match Request" to book a Foxer's package, the server answered "not found" and nothing was booked. The server saves a match in one all-or-nothing step: it creates the request, the booking and the related lines together, so a failure never leaves half a booking behind. Two lookups inside that step were reading from outside it, so they couldn't see the items the step had just created, and the server concluded they didn't exist. Both lookups now read from inside the step. The request also uses the package the client actually picked, rather than the Foxer's first one.

## The all-or-nothing step

```mermaid
flowchart TD
    A["Send Match Request"] --> B["Start one all-or-nothing step"]
    B --> C["Pick the package the client chose<br/>(or create one if the Foxer has none)"]
    C --> D["Create the request"]
    D --> E["Create the booking"]
    E --> F["Add the package's suppliers"]
    F --> G["Finish: everything saved together"]
    C -. "before: looked outside the step,<br/>couldn't see a new package → not found" .-> X["Error"]
    F -. "before: looked outside the step,<br/>couldn't see the new request → error" .-> X
```
