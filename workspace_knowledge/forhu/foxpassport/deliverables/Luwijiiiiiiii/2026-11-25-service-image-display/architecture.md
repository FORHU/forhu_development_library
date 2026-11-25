---
title: Service Images Not Displaying Architecture
status: active
updated: 2026-11-25
created_by: Luwijiiiiiiii
updated_by: []
---

# Service Images Not Displaying: Architecture & Collision Analysis

Issue `fox-passport-republic-api#443`. Branch `fix/service-image-display` in `fox-passport-republic-app` and `fox-passport-republic-api`.

## 1. How it works today (traced on `origin/staging`, 2026-11-25)

1. **Pick:** the Service Studio (`useServicesBuilder`) holds the picked image as a `data:` URL.
2. **Upload:** `useFileUpload` asks the API for a presigned PUT (`POST /s3/get-presigned-url`), PUTs the file to S3, then registers it (`POST /files/create` with the key).
3. **URL:** the API's `S3Svc.verifyUpload` checks the bytes and builds the URL with `getGetObjectPresignedUrl` (`src/utils/s3.ts`): the CDN (`S3_CDN_URL`) when set; else a direct MinIO URL when `S3_ENDPOINT` is set; else a **presigned GET that expires in 1 hour**. That URL is saved on the `File` row.
4. **Link:** create, publish and edit send `imgIds: [fileId]`; the repository `connect`s (create) or `set`s (update) the `File` rows on the service.
5. **Show:** the dashboard fetches `GET /service?ownerId=` (all statuses, `images: true`); `mapBackendServiceToServiceItem` takes `images[0].url`; `ServicesSection` renders it in a plain `<img>`.

Mobile uploads through `POST /files/upload-direct`, which builds the URL the same way.

## 2. What is ruled out

| Theory | Result |
|---|---|
| Dev has no CDN, so links expire | Dev sets `S3_CDN_URL` and `CLOUD_FRONT_DOMAIN` to CloudFront; an uploaded dev image loads through it (200) |
| Unrenderable format (HEIC) | API accepts only JPEG, PNG, GIF, WebP |
| Object deleted later | Only rejected uploads are deleted |
| CSP blocks the image | The only CSP covers the two Stripe pages |
| Wrong payload on create, publish or edit | All three send `imgIds` from a registered upload |

## 3. Confirmed gap

`ServicesSection` (`src/features/dashboard/components/InventoryServicesSection.tsx:193`) and `MobileMyListingsView.tsx:291` render the service image with a raw `<img>` and no `onError`. Any URL that fails to load shows the browser's broken-image icon and alt text (the QA screenshot) instead of the category-icon placeholder.

## 4. Root cause: pending

The stored URL of the QA service ("Serbicio y Polio", paused) is needed. It is not on public endpoints and the owner id is unknown. The URL's shape decides the backend work:

| URL shape | Cause | Fix |
|---|---|---|
| S3 URL with `X-Amz-` | Presigned GET persisted while no CDN was configured | API: never persist a presigned GET; repair rows |
| CloudFront URL answering 403/404 | Object missing or not served | API or storage, by finding |
| `blob:`, `data:`, `localhost` | A preview or local-env URL was saved | The client that saved it |

## 5. Collisions and boundaries

- No open PR in app or api touches the files above (checked 2026-11-25).
- `ServiceItem.img` is shared by `ServicesSection`, `PerformersSection` (uses `next/image`) and `MobileMyListingsView`; a fallback must keep the existing placeholder (category icon + color).
- Any API change stays in `s3.service.ts` / `utils/s3.ts` / service repository; no schema change expected.

```mermaid
sequenceDiagram
  participant B as Browser (Studio)
  participant A as API
  participant S as S3 / CloudFront
  B->>A: POST /s3/get-presigned-url
  A-->>B: PUT url + key
  B->>S: PUT image
  B->>A: POST /files/create {key}
  A->>S: HEAD + read first bytes
  A-->>B: File {id, url}
  B->>A: POST /service {imgIds:[id]}
  B->>A: GET /service?ownerId=
  A-->>B: services[].images[].url
  B->>S: GET url (img) - fails today, no fallback
```
