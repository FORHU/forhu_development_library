---
title: Citizens post on Republic, with a media limit, diagrams
created_by: eyyannnn
updated_by: []
---

# In plain words

```mermaid
flowchart TB
  P[Someone writes a post] --> Q{Foxer, Partner or admin?}
  Q -->|Yes| F[Up to 10 photos or videos]
  Q -->|No| C{Photos or a video?}
  C -->|Photos| C1[Up to 4 photos]
  C -->|Video| C2[One video, nothing else]
  F --> V[Every video: up to 30 seconds]
  C2 --> V
```

Citizens can post on Republic again, and repost. To keep the feed light, a citizen's post holds up to 4 photos or one video, not both. Foxers and Partners keep their 10. Every video, from anyone, is still cut off at 30 seconds when it is uploaded.

```mermaid
flowchart LR
  T[Compose, as a citizen] -->|adds a photo| A[Up to 4 photos; the video button turns off]
  T -->|adds a video| B[One video; the photos button turns off]
```

On the phone, a citizen sees "A post can have up to 4 photos, or one video." above the photo and video buttons. Once a photo is in, the video button turns off, and the other way round. The server checks the same rule, so an older app or the website can't go past it.
