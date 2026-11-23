# Architecture - Venue Policies, Presets, Cancellation & Category Validation

**Developer:** rmValdez  
**Date:** 2026-11-23  
**Issues:**
- `FORHU/fox-passport-republic-api#439` (Category Validation & Sanitize Prisma Errors)
- `FORHU/fox-passport-republic-api#437` (Editable Preset Names & Prices)
- `FORHU/fox-passport-republic-api#434` / `api#433` / `app#399` (Dedicated Venue Policies Section)
- `FORHU/fox-passport-republic-api#435` / `api#436` / `app#400` (Simplified Cancellation Policies & Custom Flexible Refund Rules)

## Architectural Design

### 1. Category Validation & Prisma Error Sanitization (`api#439`)
- Remove `"Other"` free-text option from Venue Studio creation & editing.
- Ensure only valid `VenueCategory` values (`indoor`, `outdoor`, `hotel`, `beach_resort`, `garden`, `mix`) are selectable in the UI.
- In `VenueCtrl.createVenue` and `VenueCtrl.updateVenue`, wrap Joi validations with friendly error messages.
- Route any uncaught errors in `VenueCtrl` through `sendServerError` / `fromPrisma` so raw `PrismaClientValidationError` never leaks to the client.

### 2. Editable Preset Names & Prices (`api#437`)
- In `useVenueBuilderStore`, support updating custom and catalog items (names and values) in `resources`, `includedItems`, and `addonItems`.
- In `VenueResourcePalette` and `FeatureDropZone`, provide inline editing (pencil icon) for names and prices of Tech & AV, Amenities, Staffing, and Space Types.
- In `useVenueBuilder` and `useHostVenueEdit`, persist item metadata (`{ studioResources: { includedItems, addonItems } }`) inside `operatingHours` (or structured properties) to ensure names, prices, and zones are 100% preserved upon reload.

### 3. Dedicated Venue Policies Section (`api#433`, `app#399`)
- Add `policies` suggestion list to `VenueCtrl.getCatalog`.
- In `useVenueBuilderStore`, isolate `policyItems: ResourceItem[]` so policies are never added to `includedItems` or `addonItems`.
- In `VenueResourcePalette`, when category is `rules` (Policies), render a single `[+ Add Policy]` button.
- Create a dedicated `VenuePoliciesSection` in `VenueCreationClient` and `VenueEditClient` displaying venue policies, with inline adding, editing, and deleting.
- In `VenuePreviewModal`, render policies under a dedicated "Venue Policies" section.
- In `VenueSvc`, sanitize, trim, and deduplicate policies.

### 4. Simplified Cancellation Policies & Custom Flexible Refund Rules (`api#436`, `app#400`)
- Display and support ONLY two cancellation policy options:
  1. `Flexible`
  2. `Non-Refundable`
- Deactivate or hide `Moderate` and `Strict` from public pickers.
- In `CancellationPolicyPicker`, when `Flexible` is selected, display configurable inputs for `refundPercent` (1–100%) and `hoursBeforeEvent` (cancellation deadline).
- In `CancellationPolicySvc`, implement `resolveFlexibleOrNonRefundablePolicy` so venues can link to a custom or default Flexible policy matching their exact rule parameters, or Non-Refundable (0% refund).
- In `HouseRules` (`VenueExtras.tsx`), display the venue's actual cancellation policy name and terms dynamically.
