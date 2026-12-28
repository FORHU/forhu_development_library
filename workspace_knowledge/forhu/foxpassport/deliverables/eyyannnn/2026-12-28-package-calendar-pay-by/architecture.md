---
title: Package calendar and pay-by deadline, architecture
status: in progress
created_by: eyyannnn
updated_by: []
---

# Architecture

Two additions in the API, both read-side.

**Calendar.** New `availability/package-supplier-days.ts` (`packageSupplierClosedDays`), called from `BookingSvc.getAvailability` and merged into `bookedDates`. Service lines: the owner's engagements (`findProviderEngagements`, events and direct bookings) and days marked off (`findBlockedRanges`). Gear lines: per day, units out (event lines and direct bookings) plus the package's quantity against the asset's quantity, the count `lockAndCheckAsset` uses. Optional lines and withdrawn Suppliers are skipped. Travel days are not closed (they depend on the Citizen's event place). The calendar cache (5 minutes) is not cleared by a direct Supplier booking.

**Pay-by.** `Booking.expiresAt` already is the deadline: each Supplier answer sets it to 24 hours on (`TransactionStatusSvc`), the booking holds a pending payment from creation, and `PaymentRepo.cancelExpiredPayments` cancels it when it passes. New `booking/booking-pay-by.ts` (`payByOf`, `withPayBy`) returns it as `payBy` only for a pending booking with the time ahead, no included line waiting on a Supplier, no public listing and no open public agreement. One query per page, run after the cache. Applied to `getBookingForViewer` (the booker only), `getUpcomingBookings` and `getUserBookings`.
