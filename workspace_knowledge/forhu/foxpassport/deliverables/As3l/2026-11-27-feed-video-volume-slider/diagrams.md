---
title: Feed video volume slider Visual Diagrams & Plain-Language Guide
status: active
updated: 2026-11-27
created_by: As3l
updated_by: []
---

# Feed video volume slider Visual Diagrams & Plain-Language Guide

## 1. In plain English

Videos in the Republic feed play on their own with the sound off, and a small speaker button in the corner turns the sound on or off. On a computer, pointing at that button now also opens a small up-and-down slider, so you can set how loud the video is. The app remembers that level the next time you visit. On phones, the button works as before, and the phone's own volume buttons set the level.

## 2. Mute and volume

```mermaid
stateDiagram-v2
  [*] --> Muted: page load (always muted)
  Muted --> Sound: click speaker (restores saved level)
  Muted --> Sound: drag slider above 0
  Sound --> Muted: click speaker
  Sound --> Muted: drag slider to 0 (saved level kept)
  Sound --> Sound: drag slider (level saved)
```
