---
title: Mobile QA setup (test the APK against the live dev API)
status: active
updated: 2026-10-30
created_by: eyyannnn
updated_by: []
---

# Mobile QA setup

Written for the QA tester. The QA APK talks to the live dev API at `https://dev.foxpassport.com/api/v1`, so nothing has to be set up or run on your PC and the developer's PC can be off.

## What you need

- An Android phone with internet access.
- The APK `foxpassport-qa-2026-11-03.apk` (from the developer).

## Install

1. Copy the APK to the phone (USB, chat or a drive link).
2. Open it and allow "install unknown apps" for the app you opened it from.
3. Install and open **Fox Passport (Dev)**.

If you prefer a cable: `adb install -r foxpassport-qa-2026-11-03.apk`.

## What to know before testing

- The app uses the **dev** database, shared with the team. Sign up with a test account (for example `qa+<name>@...`) and use only fake details; do not upload real IDs or documents. Applications you send are real rows on dev and an admin will see them.
- The dev API is deployed from `main`. The APK is built from the mobile work that is still in review, so a feature may call an API route that dev does not have yet. The Venue Foxer application's routes exist on dev (checked with the app's two role-request routes, which ask for a login), but a successful submit has not been tried. Report any server error with its message.
- If the whole app cannot connect, open `https://dev.foxpassport.com/api/health` in the phone's browser: it should show `{"status":"ok",...}`. If not, dev is down; tell the developer.

## What to test

1. **Welcome reel** (first launch): three scenes (a pile of party props, a flipping departures board of cities and events, a passport with stamps and a ticket); the reel loops by itself; tap left and right, swipe, hold a finger to pause (there is no pause button); small and tall phones for cropping; the board flips smoothly; reduced motion on shows still frames; the "Create a free account" and "Log in" buttons work from every scene; the welcome shows only on the first launch.
2. **Copy** (with a product person): offline tickets, venues free on a date, the named cities, "Garden Wedding" as an illustration, "Apply as a Foxer".
3. **Venue Foxer application** (Roles page, or onboarding): name, contact, address, TIN (1 to 9 digits), optional description, at most 3 venue categories, five documents (pick and remove); the Send button stays off until everything required is filled; submit; error messages; the request shows in the person's role requests.
4. **Event Foxer application** (Roles page, or onboarding): a bio, city and country are required, plus all five documents; years of experience, state and up to 3 event categories are optional, and so is a portfolio or resume file; the Send button stays off until the required parts are in.
5. **Foxer overviews** (switch to a Foxer space from More): the Overview of each role (Venue, Gear, Talent, Performer) and the Event home show a greeting, the role label (with +N for other roles), and a Getting started card with a ring while setup is unfinished; the card goes away when every step is done; the next booking or job shows a photo (grey box when there is none). This build includes work still in review (the Event Foxer form, and the overviews for all five roles), so some of it is not in the main app yet.
6. **Other roles still work:** Service, Performer and Gear Foxer applications.
7. **Fresh install:** first launch, then relaunch (uninstall to see the welcome again).

Write down: the phone model and Android version, the steps, what you expected, what happened, and a screenshot.

## Known limits

- The APK is signed with a debug key and is for testing only, not for the store.
- The API address is fixed in the APK. A different server needs a new build.
- Nothing here has been checked on a phone by the developer.
