---
title: Venue price input, diagrams
status: active
updated: 2026-11-27
created_by: eyyannnn
updated_by: []
---

# Venue price input: diagrams

## Before

```
You type "1"  ->  app saves 1.0  ->  box shows "1.0"  ->  you type "5"  ->  "1.05"
```

## After

```
You type "1"  ->  app saves 1  ->  box keeps "1"  ->  you type "5"  ->  "15"
```

In plain words: the price box no longer adds a decimal point while you type. A price that was already saved shows as "5000", not "5000.0".
