---
title: End date no longer overwrites the start date (app#365) — diagrams
status: active
updated: 2026-11-21
created_by: As3l
updated_by: []
---

# End date no longer overwrites the start date (app#365) — diagrams

## Plain-language summary

When booking a venue, picking an End Date could change the Start Date instead. Now each box changes only its own date. The End Date calendar greys out days before your start date, so the end can't come before the start. Clicking in and out of a date box no longer moves the date back by one day.

## What a click does now

```
Opened from Start Date's calendar icon
  click a day   ->  Start = that day
                    End is kept, unless it's now earlier than Start (then cleared)
                    calendar switches to picking the End Date

Opened from End Date's calendar icon
  days before Start  ->  greyed out, can't be picked
  click a later day  ->  End = that day, Start untouched, calendar closes
```

## Before and after

| You do | Before | After |
| :--- | :--- | :--- |
| Start Nov 29, open End, click Nov 22 | Start becomes Nov 22 | Nov 22 is greyed out |
| Start Nov 20 + End Nov 25, open End, click Nov 27 | Start becomes Nov 27, End cleared | End becomes Nov 27, Start stays Nov 20 |
| Click into Start box then click away | Start moves back a day | Start unchanged |
| Type an End before the Start | End quietly set to Start | Your typing is undone; End unchanged |
