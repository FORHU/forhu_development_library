---
title: SEO launch readiness (diagrams)
status: active
updated: 2026-12-04
created_by: Luwijiiiiiiii
updated_by: []
---

# Diagrams: SEO launch readiness

## Plain-language summary

Search engines and chat apps read hidden labels on every page: the page's real address, a short summary, a preview picture, and a machine-readable card about the event or venue. Some of those labels are wrong today (a small square logo as the preview, event cards Google rejects), one can be abused to run a script on the page, and the site's address is typed in many places. This work fixes the labels and puts the site address in one setting, so whichever domain the site launches on, search engines see it correctly from day one.

## What a search engine sees

```mermaid
flowchart LR
  G[Google / Facebook] --> P[Event page]
  P --> T[Title + summary]
  P --> I[1200x630 preview picture]
  P --> C[Event or package card]
  P --> A[Real address: from one setting]
```

## Launch, in plain words

```mermaid
flowchart TD
  A[This work merged] --> B[DevOps sets the launch domain in one setting]
  B --> C[Site answers on HTTPS, one address]
  C --> D[Owner verifies the site in Google Search Console]
  D --> E[Sitemap submitted, pages start appearing in Google]
```

## Glossary

| Term | Plain English |
| --- | --- |
| JSON-LD | A hidden card on the page that tells Google "this is an event, here is its price and place" |
| Open Graph image | The picture shown when someone shares the link on Facebook or Messenger |
| Canonical URL | The one official address of a page |
| noindex | A "please don't list me" sign; dev keeps it on purpose |
| Search Console | Google's dashboard where the site owner proves they own the site and sees how it is found |
