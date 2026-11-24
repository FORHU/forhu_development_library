# Diagrams & Plain-Language Guide: Favorites Sync

## Plain-English summary

People reported that saved favorites (the heart icon) vanished after reloading the page, that they couldn't seem to save more than a few, and that newly saved items took a while to appear in their Wishlist.

There's no real limit on how many favorites you can save. The problems were in how the website kept track of them:
- Two parts of the site stored their copy of your favorites in the same place, in different formats, and kept overwriting each other.
- A quick click could be sent as "remove" instead of "save".
- Event hearts kept their own temporary memory that was forgotten on reload.

After this fix, every heart on the site uses one shared, correct list. A save stays saved after a reload, as many items as you like can be saved, and new items appear in your Wishlist right away with their name and picture. We also closed a gap that would have let one person remove another person's favorites.

## Before and after

```mermaid
flowchart LR
    subgraph Before
      A1["Heart clicked"] --> B1["Saved... or sometimes sent as 'remove'"]
      B1 --> C1["Dashboard overwrites the list<br/>in another format"]
      C1 --> D1["After reload: hearts look empty"]
    end
    subgraph After
      A2["Heart clicked"] --> B2["Always the action you meant"]
      B2 --> C2["Server returns the saved item<br/>with name and picture"]
      C2 --> D2["Wishlist updates at once;<br/>hearts stay filled after reload"]
    end
```

## Where hearts now work

| Page | Before | After |
|---|---|---|
| Venue cards, venue page (desktop) | Worked, but could reset | Works and stays |
| Venue page (mobile) | Heart did nothing | Works |
| Event cards, event packages | Forgot after reload | Works and stays |
| Event page (desktop and mobile) | Heart did nothing | Works |
| Foxer cards | Worked, but could reset | Works and stays |
