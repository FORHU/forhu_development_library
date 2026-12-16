# App icon (mobile#682)

Replaces Flutter's default icon with the FoxPassport logo on iOS and Android. Assets only: no Dart, no build settings, no `Contents.json` changes.

## Design
- White fox head with keyhole, the web app's `public/foxonlylogo.svg` (500 × 500 viewBox), scaled 1.2× and centred on a 1024 × 1024 square.
- Background deep coral `#D1323F` (`primaryStrong` in `HANDOFF.md`, the primary button colour). Chosen by eyyannnn on 2026-12-16 over coral `#FF5A5F` and ink `#1B1740`.

## Files
- iOS: the 15 PNGs in `ios/Runner/Assets.xcassets/AppIcon.appiconset`, same names and pixel sizes as before. The 1024 px icon has no alpha channel (App Store rule).
- Android: `ic_launcher.png` in the five `mipmap-*` folders (48–192 px), square, as before. No adaptive icon (the template never had one); adding one is a separate change.

## Collisions
None. No other open work touches these assets.
