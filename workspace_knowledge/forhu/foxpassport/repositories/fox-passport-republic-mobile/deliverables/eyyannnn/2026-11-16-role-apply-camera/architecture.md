---
title: Role applications on the phone: honest button and camera capture Architecture
status: active
updated: 2026-11-16
created_by: eyyannnn
updated_by: []
---

# Role applications on the phone: architecture

Issue: [mobile#437](https://github.com/FORHU/fox-passport-republic-mobile/issues/437). Branch `fix/role-apply-camera`, from `staging`.

## How it works

- **Button.** `roles_page.dart`'s role sheet showed "Continue on the web" for every role. It now reads `rolesApply` ("Apply") when `appliesInApp` contains the role and "Continue on the web" otherwise. Only Investor (shown as "Partner Foxer") still goes to the web, by the 2026-11-03 decision.
- **Capture.** A new `PhotoCapture` interface (`lib/shared/photos/photo_picker.dart`) with `take(source, frontCamera)` returns a `PhotoPickResult` (picked, cancelled, failed with a reason) instead of throwing, because UI widgets may not use `try/catch`. `DevicePhotoPicker` implements it on `image_picker` and maps `PlatformException` codes to `cameraDenied`, `cameraUnavailable` or `other`. The original `PhotoPicker.pick()` is untouched, so chat, profile and identity screens behave as before.
- **UI.** `DocumentRow` opens a sheet, "Take a photo" or "Choose from gallery". The selfie rows (apply form and resubmit) pass `frontCamera: true`. A refused or missing camera shows a plain toast and the gallery stays available.
- **Platform.** Android already declares `CAMERA`. The iOS `NSCameraUsageDescription` text now also covers ID, document and selfie photos.

## How it integrates

- Layers: presentation and one shared service. No API change: files still go through the existing `role-requests` upload calls.
- Photos from the camera are downscaled to 2000px wide, quality 85 (gallery 1600px as before) so small print on an ID stays legible.
- Not covered: the Identity verification page (`identity_page.dart`) still picks from the gallery only; it can adopt `PhotoCapture` later.
- Out of scope: automatic edge detection, cropping, liveness.

```mermaid
flowchart LR
  A[Document row] --> B{Take a photo or Choose from gallery}
  B --> C[PhotoCapture.take]
  C --> D[image_picker, front lens for the selfie]
  D --> E{Result}
  E -->|picked| F[Attached to the application]
  E -->|denied or no camera| G[Plain message, gallery still works]
  E -->|cancelled| H[Nothing]
```
