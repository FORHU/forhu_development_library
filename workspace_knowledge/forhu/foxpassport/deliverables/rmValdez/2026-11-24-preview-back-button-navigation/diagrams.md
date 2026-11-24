# Diagrams & Plain-Language Guide: Fix Back Button Functionality in Preview Page

## Plain-English Summary
When hosts preview their venue listings or view a venue detail page, clicking the top-left "< Back" button should reliably take them back to the previous screen (such as their venue editor or the venues directory). Previously, if the page opened in a fresh tab or without browser history, the button did nothing at all. This fix equips the back button with intelligent route recovery: if a previous screen exists in browser history, it goes back; if opened in a preview tab, it cleanly closes or returns to the host's studio; and inside the Venue Studio, it provides a seamless live preview modal with a clear "Close Preview" button that never loses unsaved form changes.

## Visual User Journey

```mermaid
flowchart TD
    A["Host in Venue Studio"] --> B{"Clicks 'Preview'"}
    B -->|In-Context Modal| C["VenuePreviewModal Opens"]
    C --> D{"Clicks 'Close Preview'"}
    D --> A
    
    E["User on Venue Details Page (/venues/:id)"] --> F{"Clicks '< Back' Button"}
    F --> G{"Has Browser History on Site?"}
    G -->|Yes| H["Navigates back via router.back()"]
    G -->|No (Direct/New Tab)| I{"Is Venue Owner?"}
    I -->|Yes| J["Navigates to /creator-dashboard/venues/:id/edit"]
    I -->|No| K["Navigates to /venues/map"]
```

## Everyday Glossary
| Term | Plain English |
| :--- | :--- |
| **Preview Page** | A preview representation of how the public venue listing will look to guests. |
| **Smart Back** | An intelligent navigation helper that checks whether you came from another page on this website before deciding whether to step back in history or jump to a sensible home page. |
| **In-Context Modal** | A full-screen window overlay that lets you view your live preview without ever leaving your current editing session. |
