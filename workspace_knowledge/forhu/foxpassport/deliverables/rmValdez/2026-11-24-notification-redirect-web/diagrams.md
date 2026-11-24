# Diagrams & Plain-Language Guide: Redirect Notifications to the Relevant Post or Comment (Web)

## Plain-English summary

Until now, clicking a Republic notification on the website ("Gus commented on your post") did nothing. After this change, clicking it opens that post. If the notification is about a comment or a reply, the page scrolls to that exact comment and briefly highlights it so it's easy to spot. If the post or comment has since been deleted, the user sees a short "no longer available" message instead of a blank or broken screen. This works from the bell menu in the header and from the full Notifications page, on desktop and phone-sized screens.

## User journey

```mermaid
flowchart TD
    A["User clicks a Republic notification<br/>(bell menu or Notifications page)"] --> B{"Is the post still there?"}
    B -- "No" --> X["Message: This post is no longer available"]
    B -- "Yes / unknown" --> C["Open the Republic page<br/>with the post shown"]
    C --> D{"About a comment or reply?"}
    D -- "No" --> E["Done: the post is open"]
    D -- "Yes" --> F["Load comments until it is found"]
    F -- "Found" --> G["Scroll to it and highlight it"]
    F -- "Not found" --> H["Message: That comment is no longer available<br/>(post stays open)"]
```

## What each notification opens

| Notification | Opens |
|---|---|
| Reaction, repost, photo tag, mention in a post | The post |
| Comment on your post, like on your comment, mention in a comment | The post, scrolled to the comment |
| Reply to your comment, mention in a reply | The post, scrolled to the reply |
| Other notifications (bookings, applications …) | Their own link, as before |
