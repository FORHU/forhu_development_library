# Diagrams — app icon (mobile#682)

In plain words: the app's home-screen picture changes from Flutter's blue logo to the FoxPassport fox on the brand's coral red, on iPhone and Android.

```mermaid
flowchart LR
  A[foxonlylogo.svg from the web app] --> B[1024 px master on deep coral]
  B --> C[iOS: 15 icon sizes]
  B --> D[Android: 5 launcher sizes]
```
