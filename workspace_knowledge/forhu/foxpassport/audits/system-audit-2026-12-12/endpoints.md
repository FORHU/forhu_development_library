---
title: FoxPassport API endpoint inventory (generated)
status: in progress
updated: 2026-12-12
created_by: rmValdez
updated_by: [rmValdez]
---

# API endpoint inventory

Generated from `src/routes/index.ts` and each mounted `*.routes.ts` at API `25161fbe`. **Guard** is the route-level check: `public`, `optional` (signed-in optional), `auth` (any signed-in user; ownership is then checked in the service), or `perm:<permission>`. Routes nested inside other routers (for example `appointment-team.routes.ts`, under events and venues) are not listed separately. Update **Status** as endpoints are tested.

Total endpoints: 571. The **Status** column now lists the runtime evidence each endpoint actually has (2026-12-12, local isolated stack, API `25161fbe`). An empty-looking "401 without session" means only the guard was checked, not what the handler does once signed in.

### What the evidence covers, and what it does not

| Group | Endpoints | Runtime evidence |
|---|---|---|
| Public (no sign-in, by design) | 57 | Open on purpose. 11 public or optional ones were called in a flow test; the rest only through page loads or not at all. |
| Optional sign-in | 21 | As above. |
| Sign-in required (`auth`) | 327 | **All 327 returned 401 with no session.** That proves authentication only, not ownership. |
| Role-protected (`perm:*`) | 166 | **All 166 returned 403 to a Citizen**; the 91 that are admin-only also returned 403 to the Admin Secretary. Other roles were not swept route by route. |
| Ownership checks (another user's record) | 43 read, 19 write | Cross-account reads denied on 43 endpoints (64 requests); cross-account writes refused on 19. |
| Called inside a business-flow test | 60 | Flow scripts in the audit scratchpad (bookings, payments, refunds, match requests, guests, check-in, roles, uploads). |
| Exercised beyond the guard (flow or ownership test) | 97 | |
| Guard check only, or nothing | 474 | **Resource-level authorisation of these was not tested at runtime.** Many rely on the handler checking ownership; that is source-reviewed for some, untested for most. |

So the claim is: authentication is enforced on every endpoint that requires it, and role guards hold for Citizen and Secretary. It is **not** a claim that every endpoint enforces resource ownership.

| # | Method | Path | Guard | Handler | Status |
|---|---|---|---|---|---|
| 1 | GET | `/api/achievements/me` | auth | AchievementCtrl.getMyAchievements | 401 without session |
| 2 | GET | `/api/achievements/user/:userId` | public | AchievementCtrl.getPublicAchievements | NOT TESTED at runtime |
| 3 | GET | `/api/leaderboard/foxers` | optional | LeaderboardCtrl.getFoxers | NOT TESTED at runtime |
| 4 | GET | `/api/onboarding` | auth | OnboardingCtrl.list | 401 without session |
| 5 | POST | `/api/onboarding/:step` | auth | OnboardingCtrl.complete | 401 without session |
| 6 | GET | `/api/perks` | auth | PerkCtrl.list | 401 without session |
| 7 | POST | `/api/perks` | auth | PerkCtrl.create | 401 without session |
| 8 | GET | `/api/perks/:id` | auth | PerkCtrl.detail | 401 without session |
| 9 | POST | `/api/perks/:id/redeem` | auth | PerkCtrl.redeem | 401 without session |
| 10 | POST | `/api/perks/:id/take-down` | auth | PerkCtrl.takeDown | 401 without session |
| 11 | POST | `/api/perks/check` | auth | PerkCtrl.check | 401 without session |
| 12 | GET | `/api/perks/mine` | auth | PerkCtrl.mine | 401 without session |
| 13 | GET | `/api/perks/offered` | auth | PerkCtrl.offered | 401 without session |
| 14 | GET | `/api/perks/redemptions/:id/code` | auth | PerkCtrl.code | 401 without session |
| 15 | POST | `/api/perks/redemptions/:id/use` | auth | PerkCtrl.use | 401 without session |
| 16 | GET | `/api/rewards/catalog` | auth | RewardCtrl.getCatalog | 401 without session |
| 17 | GET | `/api/rewards/daily-login` | auth | DailyLoginCtrl.getStatus | 401 without session |
| 18 | POST | `/api/rewards/daily-login` | auth | DailyLoginCtrl.claim | 401 without session |
| 19 | GET | `/api/rewards/me` | auth | RewardCtrl.getMyWallet | 401 without session |
| 20 | POST | `/api/rewards/redeem` | auth | RewardCtrl.redeemReward | 401 without session |
| 21 | GET | `/api/v1/achievements/me` | auth | AchievementCtrl.getMyAchievements | 401 without session |
| 22 | GET | `/api/v1/achievements/user/:userId` | public | AchievementCtrl.getPublicAchievements | NOT TESTED at runtime |
| 23 | PATCH | `/api/v1/admin/asset-bookings/:id/resolve` | perm:disputes:resolve | AdminCtrl.resolveAssetBookingDispute | 401 without session; 403 as Citizen; 403 as Secretary |
| 24 | GET | `/api/v1/admin/asset-bookings/disputes` | perm:disputes:resolve | AdminCtrl.getAssetBookingDisputes | 401 without session; 403 as Citizen; 403 as Secretary |
| 25 | GET | `/api/v1/admin/assets` | perm:queue:read | AdminCtrl.getAllAssets | 401 without session; 403 as Citizen |
| 26 | PATCH | `/api/v1/admin/assets/:id/approve` | perm:queue:decide | AdminCtrl.approveAsset | 401 without session; 403 as Citizen |
| 27 | PATCH | `/api/v1/admin/assets/:id/reject` | perm:queue:decide | AdminCtrl.rejectAsset | 401 without session; 403 as Citizen |
| 28 | GET | `/api/v1/admin/assets/pending` | perm:queue:read | AdminCtrl.getPendingAssets | 401 without session; 403 as Citizen |
| 29 | GET | `/api/v1/admin/bookings` | perm:bookings:read:all | BookingCtrl.getAllBookings | 401 without session; 403 as Citizen; 403 as Secretary |
| 30 | PATCH | `/api/v1/admin/bookings/:id/review-outcome` | perm:queue:decide | AdminCtrl.settleBookingForReview | 401 without session; 403 as Citizen |
| 31 | GET | `/api/v1/admin/disputes` | perm:disputes:resolve | AdminCtrl.getDisputes | 401 without session; 403 as Citizen; 403 as Secretary |
| 32 | PATCH | `/api/v1/admin/disputes/:id/resolve` | perm:disputes:resolve | AdminCtrl.resolveDispute | 401 without session; 403 as Citizen; 403 as Secretary |
| 33 | GET | `/api/v1/admin/event-templates` | perm:queue:read | AdminCtrl.getAllEventTemplates | 401 without session; 403 as Citizen |
| 34 | PATCH | `/api/v1/admin/event-templates/:id/approve` | perm:queue:decide | AdminCtrl.approveEventTemplate | 401 without session; 403 as Citizen |
| 35 | PATCH | `/api/v1/admin/event-templates/:id/reject` | perm:queue:decide | AdminCtrl.rejectEventTemplate | 401 without session; 403 as Citizen |
| 36 | GET | `/api/v1/admin/event-templates/pending` | perm:queue:read | AdminCtrl.getPendingEventTemplates | 401 without session; 403 as Citizen |
| 37 | GET | `/api/v1/admin/events` | perm:queue:read | AdminCtrl.getAllEvents | 401 without session; 403 as Citizen |
| 38 | PATCH | `/api/v1/admin/events/:id/approve` | perm:queue:decide | AdminCtrl.approveEvent | 401 without session; 403 as Citizen |
| 39 | PATCH | `/api/v1/admin/events/:id/reject` | perm:queue:decide | AdminCtrl.rejectEvent | 401 without session; 403 as Citizen |
| 40 | GET | `/api/v1/admin/events/needs-review` | perm:queue:read | AdminCtrl.getEventsNeedingReview | 401 without session; 403 as Citizen |
| 41 | GET | `/api/v1/admin/events/pending` | perm:queue:read | AdminCtrl.getPendingEvents | 401 without session; 403 as Citizen |
| 42 | GET | `/api/v1/admin/payment-disputes` | perm:disputes:resolve | PayoutCtrl.listPaymentDisputes | 401 without session; 403 as Citizen; 403 as Secretary |
| 43 | GET | `/api/v1/admin/payout-holds` | perm:payouts:hold | PayoutCtrl.listHolds | 401 without session; 403 as Citizen; 403 as Secretary |
| 44 | GET | `/api/v1/admin/payouts` | perm:payments:read:all | PayoutCtrl.listForAdmin | 401 without session; 403 as Citizen; 403 as Secretary |
| 45 | POST | `/api/v1/admin/payouts/:id/hold` | perm:payouts:hold | PayoutCtrl.placeHold | 401 without session; 403 as Citizen; 403 as Secretary |
| 46 | POST | `/api/v1/admin/payouts/:id/hold/release` | perm:payouts:hold | PayoutCtrl.releaseHold | 401 without session; 403 as Citizen; 403 as Secretary |
| 47 | POST | `/api/v1/admin/payouts/:id/retry` | perm:payments:manage | PayoutCtrl.retry | 401 without session; 403 as Citizen; 403 as Secretary |
| 48 | GET | `/api/v1/admin/platform-fee-configs` | perm:fees:manage | PlatformFeeConfigCtrl.getAll | 401 without session; 403 as Citizen; 403 as Secretary |
| 49 | POST | `/api/v1/admin/platform-fee-configs` | perm:fees:manage | PlatformFeeConfigCtrl.create | 401 without session; 403 as Citizen; 403 as Secretary |
| 50 | DELETE | `/api/v1/admin/platform-fee-configs/:id` | perm:fees:manage | PlatformFeeConfigCtrl.remove | 401 without session; 403 as Citizen; 403 as Secretary |
| 51 | GET | `/api/v1/admin/platform-fee-configs/:id` | perm:fees:manage | PlatformFeeConfigCtrl.getById | 401 without session; 403 as Citizen; 403 as Secretary |
| 52 | PUT | `/api/v1/admin/platform-fee-configs/:id` | perm:fees:manage | PlatformFeeConfigCtrl.update | 401 without session; 403 as Citizen; 403 as Secretary |
| 53 | GET | `/api/v1/admin/platform-fee-configs/:id/history` | perm:fees:manage | PlatformFeeConfigCtrl.history | 401 without session; 403 as Citizen; 403 as Secretary |
| 54 | GET | `/api/v1/admin/platform-fee-configs/preview` | perm:fees:manage | PlatformFeeConfigCtrl.preview | 401 without session; 403 as Citizen; 403 as Secretary |
| 55 | GET | `/api/v1/admin/promotions` | perm:promotions:manage | PromotionCtrl.getAll | 401 without session; 403 as Citizen; 403 as Secretary |
| 56 | POST | `/api/v1/admin/promotions` | perm:promotions:manage | PromotionCtrl.create | 401 without session; 403 as Citizen; 403 as Secretary |
| 57 | DELETE | `/api/v1/admin/promotions/:id` | perm:promotions:manage | PromotionCtrl.remove | 401 without session; 403 as Citizen; 403 as Secretary |
| 58 | GET | `/api/v1/admin/promotions/:id` | perm:promotions:manage | PromotionCtrl.getById | 401 without session; 403 as Citizen; 403 as Secretary |
| 59 | PUT | `/api/v1/admin/promotions/:id` | perm:promotions:manage | PromotionCtrl.update | 401 without session; 403 as Citizen; 403 as Secretary |
| 60 | GET | `/api/v1/admin/promotions/:id/analytics` | perm:promotions:manage | PromotionCtrl.getAnalytics | 401 without session; 403 as Citizen; 403 as Secretary |
| 61 | GET | `/api/v1/admin/promotions/:id/history` | perm:promotions:manage | PromotionCtrl.history | 401 without session; 403 as Citizen; 403 as Secretary |
| 62 | POST | `/api/v1/admin/promotions/:id/vouchers` | perm:promotions:manage | PromotionCtrl.generateVouchers | 401 without session; 403 as Citizen; 403 as Secretary |
| 63 | POST | `/api/v1/admin/promotions/:id/vouchers/import` | perm:promotions:manage | PromotionCtrl.importVouchers | 401 without session; 403 as Citizen; 403 as Secretary |
| 64 | PATCH | `/api/v1/admin/promotions/vouchers/:voucherId` | perm:promotions:manage | PromotionCtrl.setVoucherActive | 401 without session; 403 as Citizen; 403 as Secretary |
| 65 | GET | `/api/v1/admin/refund-failures` | perm:refunds:manage | AdminCtrl.getFailedRefunds | 401 without session; 403 as Citizen; 403 as Secretary |
| 66 | GET | `/api/v1/admin/refunds` | perm:refunds:manage | AdminCtrl.getAllRefunds | 401 without session; 403 as Citizen; 403 as Secretary |
| 67 | GET | `/api/v1/admin/refunds/:id/failure-reason` | perm:refunds:manage | AdminCtrl.getRefundFailureReason | 401 without session; 403 as Citizen; 403 as Secretary |
| 68 | POST | `/api/v1/admin/refunds/:id/resolve-manual` | perm:refunds:manage | AdminCtrl.resolveManualRefund | 401 without session; 403 as Citizen; 403 as Secretary |
| 69 | POST | `/api/v1/admin/refunds/:id/retry` | perm:refunds:manage | AdminCtrl.retryRefund | 401 without session; 403 as Citizen; 403 as Secretary |
| 70 | POST | `/api/v1/admin/refunds/manual` | perm:refunds:manage | AdminCtrl.manualRefund | 401 without session; 403 as Citizen; 403 as Secretary; called in a flow test |
| 71 | GET | `/api/v1/admin/reports` | perm:queue:read | ReportsController.getAdminReports | 401 without session; 403 as Citizen |
| 72 | PATCH | `/api/v1/admin/reports/:id/resolve` | perm:queue:decide | ReportsController.resolveReport | 401 without session; 403 as Citizen |
| 73 | GET | `/api/v1/admin/reward-settings` | perm:rewards:manage | RewardSettingsCtrl.list | 401 without session; 403 as Citizen; 403 as Secretary |
| 74 | DELETE | `/api/v1/admin/reward-settings/:key` | perm:rewards:manage | RewardSettingsCtrl.reset | 401 without session; 403 as Citizen; 403 as Secretary |
| 75 | PUT | `/api/v1/admin/reward-settings/:key` | perm:rewards:manage | RewardSettingsCtrl.set | 401 without session; 403 as Citizen; 403 as Secretary |
| 76 | GET | `/api/v1/admin/reward-settings/:key/history` | perm:rewards:manage | RewardSettingsCtrl.history | 401 without session; 403 as Citizen; 403 as Secretary |
| 77 | GET | `/api/v1/admin/rewards/catalog` | perm:rewards:manage | RewardAdminCtrl.listCatalog | 401 without session; 403 as Citizen; 403 as Secretary |
| 78 | POST | `/api/v1/admin/rewards/catalog` | perm:rewards:manage | RewardAdminCtrl.createCatalogItem | 401 without session; 403 as Citizen; 403 as Secretary |
| 79 | GET | `/api/v1/admin/rewards/catalog/:id` | perm:rewards:manage | RewardAdminCtrl.getCatalogItem | 401 without session; 403 as Citizen; 403 as Secretary |
| 80 | PATCH | `/api/v1/admin/rewards/catalog/:id` | perm:rewards:manage | RewardAdminCtrl.updateCatalogItem | 401 without session; 403 as Citizen; 403 as Secretary |
| 81 | GET | `/api/v1/admin/rewards/catalog/:id/history` | perm:rewards:manage | RewardAdminCtrl.history | 401 without session; 403 as Citizen; 403 as Secretary |
| 82 | GET | `/api/v1/admin/rewards/challenges` | perm:rewards:manage | RewardAdminCtrl.listChallenges | 401 without session; 403 as Citizen; 403 as Secretary |
| 83 | POST | `/api/v1/admin/rewards/challenges` | perm:rewards:manage | RewardAdminCtrl.createChallenge | 401 without session; 403 as Citizen; 403 as Secretary |
| 84 | GET | `/api/v1/admin/rewards/challenges/:id` | perm:rewards:manage | RewardAdminCtrl.getChallenge | 401 without session; 403 as Citizen; 403 as Secretary |
| 85 | PATCH | `/api/v1/admin/rewards/challenges/:id` | perm:rewards:manage | RewardAdminCtrl.updateChallenge | 401 without session; 403 as Citizen; 403 as Secretary |
| 86 | GET | `/api/v1/admin/rewards/challenges/:id/history` | perm:rewards:manage | RewardAdminCtrl.history | 401 without session; 403 as Citizen; 403 as Secretary |
| 87 | GET | `/api/v1/admin/rewards/milestones` | perm:rewards:manage | RewardAdminCtrl.listMilestones | 401 without session; 403 as Citizen; 403 as Secretary |
| 88 | POST | `/api/v1/admin/rewards/milestones` | perm:rewards:manage | RewardAdminCtrl.createMilestone | 401 without session; 403 as Citizen; 403 as Secretary |
| 89 | GET | `/api/v1/admin/rewards/milestones/:id` | perm:rewards:manage | RewardAdminCtrl.getMilestone | 401 without session; 403 as Citizen; 403 as Secretary |
| 90 | PATCH | `/api/v1/admin/rewards/milestones/:id` | perm:rewards:manage | RewardAdminCtrl.updateMilestone | 401 without session; 403 as Citizen; 403 as Secretary |
| 91 | GET | `/api/v1/admin/rewards/milestones/:id/history` | perm:rewards:manage | RewardAdminCtrl.history | 401 without session; 403 as Citizen; 403 as Secretary |
| 92 | POST | `/api/v1/admin/rewards/milestones/:id/tiers` | perm:rewards:manage | RewardAdminCtrl.createTier | 401 without session; 403 as Citizen; 403 as Secretary |
| 93 | DELETE | `/api/v1/admin/rewards/milestones/:id/tiers/:tier` | perm:rewards:manage | RewardAdminCtrl.deleteTier | 401 without session; 403 as Citizen; 403 as Secretary |
| 94 | PATCH | `/api/v1/admin/rewards/milestones/:id/tiers/:tier` | perm:rewards:manage | RewardAdminCtrl.updateTier | 401 without session; 403 as Citizen; 403 as Secretary |
| 95 | GET | `/api/v1/admin/rewards/rules` | perm:rewards:manage | RewardAdminCtrl.listRules | 401 without session; 403 as Citizen; 403 as Secretary |
| 96 | GET | `/api/v1/admin/rewards/rules/:id` | perm:rewards:manage | RewardAdminCtrl.getRule | 401 without session; 403 as Citizen; 403 as Secretary |
| 97 | PATCH | `/api/v1/admin/rewards/rules/:id` | perm:rewards:manage | RewardAdminCtrl.updateRule | 401 without session; 403 as Citizen; 403 as Secretary |
| 98 | GET | `/api/v1/admin/rewards/rules/:id/history` | perm:rewards:manage | RewardAdminCtrl.history | 401 without session; 403 as Citizen; 403 as Secretary |
| 99 | PATCH | `/api/v1/admin/service-bookings/:id/resolve` | perm:disputes:resolve | AdminCtrl.resolveServiceBookingDispute | 401 without session; 403 as Citizen; 403 as Secretary |
| 100 | GET | `/api/v1/admin/service-bookings/disputes` | perm:disputes:resolve | AdminCtrl.getServiceBookingDisputes | 401 without session; 403 as Citizen; 403 as Secretary |
| 101 | GET | `/api/v1/admin/services` | perm:queue:read | AdminCtrl.getAllServices | 401 without session; 403 as Citizen |
| 102 | PATCH | `/api/v1/admin/services/:id/approve` | perm:queue:decide | AdminCtrl.approveService | 401 without session; 403 as Citizen; called in a flow test |
| 103 | PATCH | `/api/v1/admin/services/:id/reject` | perm:queue:decide | AdminCtrl.rejectService | 401 without session; 403 as Citizen |
| 104 | GET | `/api/v1/admin/services/pending` | perm:queue:read | AdminCtrl.getPendingServices | 401 without session; 403 as Citizen |
| 105 | GET | `/api/v1/admin/stats` | perm:admin:access | AdminCtrl.getStats | 401 without session; 403 as Citizen |
| 106 | POST | `/api/v1/admin/transactions/:id/refund` | perm:refunds:manage | AdminCtrl.itemizedRefund | 401 without session; 403 as Citizen; 403 as Secretary |
| 107 | DELETE | `/api/v1/admin/users/:id` | perm:users:manage | AdminCtrl.deleteUser | 401 without session; 403 as Citizen; 403 as Secretary |
| 108 | POST | `/api/v1/admin/users/:id/payout-hold` | perm:payouts:hold | PayoutCtrl.placeHold | 401 without session; 403 as Citizen; 403 as Secretary |
| 109 | POST | `/api/v1/admin/users/:id/payout-hold/release` | perm:payouts:hold | PayoutCtrl.releaseHold | 401 without session; 403 as Citizen; 403 as Secretary |
| 110 | PATCH | `/api/v1/admin/users/:id/role-types` | perm:roles:assign | AdminCtrl.changeRoleTypes | 401 without session; 403 as Citizen; 403 as Secretary |
| 111 | PATCH | `/api/v1/admin/users/:id/system-role` | perm:roles:assign | AdminCtrl.changeSystemRole | 401 without session; 403 as Citizen; 403 as Secretary |
| 112 | GET | `/api/v1/admin/venues` | perm:queue:read | AdminCtrl.getAllVenues | 401 without session; 403 as Citizen |
| 113 | PATCH | `/api/v1/admin/venues/:id/approve` | perm:queue:decide | AdminCtrl.approveVenue | 401 without session; 403 as Citizen; called in a flow test |
| 114 | PATCH | `/api/v1/admin/venues/:id/reject` | perm:queue:decide | AdminCtrl.rejectVenue | 401 without session; 403 as Citizen |
| 115 | GET | `/api/v1/admin/venues/pending` | perm:queue:read | AdminCtrl.getPendingVenues | 401 without session; 403 as Citizen |
| 116 | GET | `/api/v1/analytics/event-stats` | public | AnalyticsCtrl.getEventStats | NOT TESTED at runtime |
| 117 | POST | `/api/v1/appointments/:appointmentId/accept` | auth | AppointmentController.accept | 401 without session |
| 118 | POST | `/api/v1/appointments/:appointmentId/decline` | auth | AppointmentController.decline | 401 without session |
| 119 | POST | `/api/v1/appointments/:appointmentId/leave` | auth | AppointmentController.leave | 401 without session |
| 120 | POST | `/api/v1/appointments/:appointmentId/withdraw` | auth | AppointmentController.withdraw | 401 without session |
| 121 | GET | `/api/v1/appointments/access` | auth | AppointmentController.access | 401 without session |
| 122 | GET | `/api/v1/appointments/join-status` | auth | AppointmentController.joinStatus | 401 without session |
| 123 | GET | `/api/v1/appointments/mine` | auth | AppointmentController.mine | 401 without session |
| 124 | GET | `/api/v1/appointments/open` | auth | AppointmentController.open | 401 without session |
| 125 | GET | `/api/v1/appointments/organizers` | auth | AppointmentController.searchOrganizers | 401 without session |
| 126 | POST | `/api/v1/appointments/request` | auth | AppointmentController.request | 401 without session |
| 127 | GET | `/api/v1/asset` | public | AssetCtrl.getAssets | NOT TESTED at runtime |
| 128 | DELETE | `/api/v1/asset/:id` | perm:asset:manage | AssetCtrl.deleteAsset | 401 without session; 403 as Citizen; cross-account write tested; called in a flow test |
| 129 | GET | `/api/v1/asset/:id` | optional | AssetCtrl.getAssetById | cross-account write tested; called in a flow test |
| 130 | PUT | `/api/v1/asset/:id` | perm:asset:manage | AssetCtrl.updateAsset | 401 without session; 403 as Citizen; cross-account write tested; called in a flow test |
| 131 | GET | `/api/v1/asset/bookings` | auth | AssetBookingCtrl.getAll | 401 without session; called in a flow test |
| 132 | POST | `/api/v1/asset/bookings` | auth | AssetBookingCtrl.create | 401 without session; called in a flow test |
| 133 | DELETE | `/api/v1/asset/bookings/:id` | auth | AssetBookingCtrl.cancel | 401 without session; cross-account read denied; called in a flow test |
| 134 | GET | `/api/v1/asset/bookings/:id` | auth | AssetBookingCtrl.getById | 401 without session; cross-account read denied; called in a flow test |
| 135 | POST | `/api/v1/asset/bookings/:id/confirm` | auth | AssetBookingCtrl.confirmPayment | 401 without session; called in a flow test |
| 136 | PATCH | `/api/v1/asset/bookings/:id/confirm-arrival` | auth | AssetBookingCtrl.confirmArrival | 401 without session |
| 137 | PATCH | `/api/v1/asset/bookings/:id/dispute` | auth | AssetBookingCtrl.dispute | 401 without session |
| 138 | PATCH | `/api/v1/asset/bookings/:id/provider-cancel` | auth | AssetBookingCtrl.providerCancel | 401 without session |
| 139 | PATCH | `/api/v1/asset/bookings/:id/status` | auth | AssetBookingCtrl.updateStatus | 401 without session; called in a flow test |
| 140 | GET | `/api/v1/asset/bookings/availability` | public | AssetBookingCtrl.getAvailability | cross-account read denied |
| 141 | GET | `/api/v1/asset/bookings/price-preview` | auth | AssetBookingCtrl.previewPrice | 401 without session; cross-account read denied |
| 142 | GET | `/api/v1/asset/browse` | public | AssetCtrl.browseAssets | NOT TESTED at runtime |
| 143 | POST | `/api/v1/asset/create` | perm:asset:manage | AssetCtrl.createAsset | 401 without session; 403 as Citizen |
| 144 | POST | `/api/v1/auth/socket-ticket` | auth | AuthCtrl.socketTicket | 401 without session |
| 145 | GET | `/api/v1/availability/foxers/:id` | public | FoxerAvailabilityCtrl.unavailableDates | NOT TESTED at runtime |
| 146 | GET | `/api/v1/availability/me` | perm:calendar:self | FoxerAvailabilityCtrl.listMine | 401 without session; 403 as Citizen |
| 147 | POST | `/api/v1/availability/me` | perm:calendar:self | FoxerAvailabilityCtrl.block | 401 without session; 403 as Citizen |
| 148 | DELETE | `/api/v1/availability/me/:id` | perm:calendar:self | FoxerAvailabilityCtrl.unblock | 401 without session; 403 as Citizen |
| 149 | POST | `/api/v1/bids/asset` | perm:bid:submit-asset | BiddingCtrl.submitAssetBid | 401 without session; 403 as Citizen |
| 150 | PATCH | `/api/v1/bids/asset/:id/accept` | perm:bid:manage | BiddingCtrl.acceptAssetBid | 401 without session; 403 as Citizen |
| 151 | PATCH | `/api/v1/bids/asset/:id/reject` | auth | BiddingCtrl.rejectAssetBid | 401 without session |
| 152 | GET | `/api/v1/bids/asset/event/:eventId` | auth | BiddingCtrl.getAssetBidsForEvent | 401 without session; cross-account read denied |
| 153 | GET | `/api/v1/bids/open-slots` | public | BiddingCtrl.getOpenSlots | NOT TESTED at runtime |
| 154 | POST | `/api/v1/bids/service` | perm:bid:submit-service | BiddingCtrl.submitServiceBid | 401 without session; 403 as Citizen |
| 155 | PATCH | `/api/v1/bids/service/:id/accept` | perm:bid:manage | BiddingCtrl.acceptServiceBid | 401 without session; 403 as Citizen |
| 156 | PATCH | `/api/v1/bids/service/:id/reject` | auth | BiddingCtrl.rejectServiceBid | 401 without session |
| 157 | GET | `/api/v1/bids/service/event/:eventId` | auth | BiddingCtrl.getServiceBidsForEvent | 401 without session; cross-account read denied |
| 158 | GET | `/api/v1/blocks` | auth | BlockController.getBlockedUsers | 401 without session |
| 159 | POST | `/api/v1/blocks` | auth | BlockController.blockUser | 401 without session |
| 160 | DELETE | `/api/v1/blocks/:targetId` | auth | BlockController.unblockUser | 401 without session |
| 161 | GET | `/api/v1/blocks/:userId/status` | auth | BlockController.getStatus | 401 without session |
| 162 | GET | `/api/v1/booking-edit-requests` | auth | BookingEditRequestCtrl.getForBooking | 401 without session |
| 163 | POST | `/api/v1/booking-edit-requests` | auth | BookingEditRequestCtrl.create | 401 without session |
| 164 | PATCH | `/api/v1/booking-edit-requests/:id/approve` | auth | BookingEditRequestCtrl.approve | 401 without session |
| 165 | POST | `/api/v1/booking-edit-requests/:id/confirm-delta-payment` | auth | BookingEditRequestCtrl.confirmDeltaPayment | 401 without session |
| 166 | PATCH | `/api/v1/booking-edit-requests/:id/decline` | auth | BookingEditRequestCtrl.decline | 401 without session |
| 167 | PATCH | `/api/v1/booking-edit-requests/:id/withdraw` | auth | BookingEditRequestCtrl.withdraw | 401 without session |
| 168 | GET | `/api/v1/bookings` | auth | BookingCtrl.getAllBookings | 401 without session |
| 169 | POST | `/api/v1/bookings/:bookingId/attendees` | auth | AttendeeCtrl.addGuest | 401 without session; called in a flow test |
| 170 | GET | `/api/v1/bookings/:id` | auth | BookingCtrl.getBookingById | 401 without session; cross-account read denied; called in a flow test |
| 171 | PUT | `/api/v1/bookings/:id/attendees` | auth | BookingCtrl.appendAttendees | 401 without session; called in a flow test |
| 172 | POST | `/api/v1/bookings/:id/cancel` | auth | BookingCtrl.cancelBooking | 401 without session; called in a flow test |
| 173 | POST | `/api/v1/bookings/:id/cancel/check` | auth | BookingCtrl.cancelCheck | 401 without session; called in a flow test |
| 174 | GET | `/api/v1/bookings/:id/chat` | auth |  | 401 without session; cross-account read denied |
| 175 | POST | `/api/v1/bookings/:id/confirm` | auth | BookingCtrl.confirmBooking | 401 without session |
| 176 | PATCH | `/api/v1/bookings/:id/confirm-arrival` | auth | BookingCtrl.confirmArrival | 401 without session |
| 177 | POST | `/api/v1/bookings/:id/decline` | auth | BookingCtrl.hostDecline | 401 without session |
| 178 | POST | `/api/v1/bookings/:id/finalize` | auth | BookingCtrl.finalizeGuests | 401 without session; called in a flow test |
| 179 | POST | `/api/v1/bookings/:id/items` | auth | BookingCtrl.addAdHocItem | 401 without session |
| 180 | POST | `/api/v1/bookings/:id/reopen-guests` | auth | BookingCtrl.reopenGuests | 401 without session |
| 181 | PATCH | `/api/v1/bookings/:id/status` | auth | BookingCtrl.updateStatus | 401 without session |
| 182 | GET | `/api/v1/bookings/:id/visibility` | auth | BookingVisibilityCtrl.get | 401 without session; cross-account read denied |
| 183 | PUT | `/api/v1/bookings/:id/visibility` | auth | BookingVisibilityCtrl.set | 401 without session; cross-account read denied |
| 184 | DELETE | `/api/v1/bookings/attendees/:id` | auth | AttendeeCtrl.removeGuest | 401 without session; called in a flow test |
| 185 | GET | `/api/v1/bookings/attendees/:id/invitation` | auth | InvitationCtrl.viewAsAccount | 401 without session |
| 186 | POST | `/api/v1/bookings/attendees/:id/invitation/resend` | auth | InvitationCtrl.resend | 401 without session |
| 187 | PATCH | `/api/v1/bookings/attendees/:id/respond` | optional | AttendeeCtrl.respondToInvite | NOT TESTED at runtime |
| 188 | PATCH | `/api/v1/bookings/attendees/check-in` | auth | BookingCtrl.checkInAttendee | 401 without session; called in a flow test |
| 189 | GET | `/api/v1/bookings/availability` | public | BookingCtrl.getAvailability | cross-account read denied |
| 190 | PATCH | `/api/v1/bookings/check-in` | auth | BookingCtrl.checkInBooking | 401 without session; cross-account read denied; called in a flow test |
| 191 | PATCH | `/api/v1/bookings/check-in/person` | auth | BookingCtrl.checkInPerson | 401 without session |
| 192 | POST | `/api/v1/bookings/create` | auth | BookingCtrl.createBooking | 401 without session; cross-account read denied |
| 193 | POST | `/api/v1/bookings/draft` | auth | BookingCtrl.createDraftBooking | 401 without session; cross-account read denied; called in a flow test |
| 194 | POST | `/api/v1/bookings/from-template` | auth | BookingCtrl.bookFromTemplate | 401 without session; cross-account read denied; called in a flow test |
| 195 | GET | `/api/v1/bookings/public` | auth | PublicEventCtrl.list | 401 without session; cross-account read denied |
| 196 | GET | `/api/v1/bookings/public/:id` | auth | PublicEventCtrl.get | 401 without session |
| 197 | POST | `/api/v1/bookings/public/:id/answer` | auth | PublicEventCtrl.answer | 401 without session |
| 198 | DELETE | `/api/v1/bookings/public/:id/join` | auth | PublicEventCtrl.leave | 401 without session |
| 199 | POST | `/api/v1/bookings/public/:id/join` | auth | PublicEventCtrl.join | 401 without session |
| 200 | GET | `/api/v1/bookings/schedule-conflicts` | auth | BookingCtrl.getScheduleConflicts | 401 without session; cross-account read denied |
| 201 | GET | `/api/v1/bookings/upcoming` | auth | BookingCtrl.getUpcomingBookings | 401 without session; cross-account read denied |
| 202 | GET | `/api/v1/bookings/user/:userId` | auth | BookingCtrl.getUserBookings | 401 without session; cross-account read denied |
| 203 | GET | `/api/v1/bookings/venue-price-preview` | auth | BookingCtrl.previewVenuePrice | 401 without session; cross-account read denied |
| 204 | GET | `/api/v1/calendar` | auth | CalendarCtrl.getMine | 401 without session |
| 205 | GET | `/api/v1/cancellation-policies` | public | CancellationPolicyCtrl.getAll | NOT TESTED at runtime |
| 206 | POST | `/api/v1/cancellation-policies` | perm:policies:manage | CancellationPolicyCtrl.create | 401 without session; 403 as Citizen; 403 as Secretary |
| 207 | DELETE | `/api/v1/cancellation-policies/:id` | perm:policies:manage | CancellationPolicyCtrl.remove | 401 without session; 403 as Citizen; 403 as Secretary |
| 208 | GET | `/api/v1/cancellation-policies/:id` | public | CancellationPolicyCtrl.getById | NOT TESTED at runtime |
| 209 | PUT | `/api/v1/cancellation-policies/:id` | perm:policies:manage | CancellationPolicyCtrl.update | 401 without session; 403 as Citizen; 403 as Secretary |
| 210 | GET | `/api/v1/categories` | public | CategoryCtrl.getAllCategories | NOT TESTED at runtime |
| 211 | DELETE | `/api/v1/categories/:id` | perm:categories:manage | CategoryCtrl.deleteCategory | 401 without session; 403 as Citizen; 403 as Secretary |
| 212 | GET | `/api/v1/categories/:id` | public | CategoryCtrl.getCategoryById | NOT TESTED at runtime |
| 213 | PUT | `/api/v1/categories/:id` | perm:categories:manage | CategoryCtrl.updateCategory | 401 without session; 403 as Citizen; 403 as Secretary |
| 214 | POST | `/api/v1/categories/create` | perm:categories:manage | CategoryCtrl.createCategory | 401 without session; 403 as Citizen; 403 as Secretary |
| 215 | GET | `/api/v1/categories/provider-groups` | public | CategoryCtrl.getProviderGroups | NOT TESTED at runtime |
| 216 | GET | `/api/v1/categories/provider-specialties` | public | CategoryCtrl.getProviderSpecialties | NOT TESTED at runtime |
| 217 | GET | `/api/v1/categories/provider-specialties/suggestions` | perm:categories:manage | SpecialtySuggestionCtrl.list | 401 without session; 403 as Citizen; 403 as Secretary |
| 218 | POST | `/api/v1/categories/provider-specialties/suggestions` | auth | SpecialtySuggestionCtrl.suggest | 401 without session |
| 219 | POST | `/api/v1/categories/provider-specialties/suggestions/:id/approve` | perm:categories:manage | SpecialtySuggestionCtrl.approve | 401 without session; 403 as Citizen; 403 as Secretary |
| 220 | POST | `/api/v1/categories/provider-specialties/suggestions/:id/reject` | perm:categories:manage | SpecialtySuggestionCtrl.reject | 401 without session; 403 as Citizen; 403 as Secretary |
| 221 | GET | `/api/v1/categories/slug/:slug` | public | CategoryCtrl.getCategoryBySlug | NOT TESTED at runtime |
| 222 | GET | `/api/v1/categories/top-level` | public | CategoryCtrl.getTopLevelCategories | NOT TESTED at runtime |
| 223 | GET | `/api/v1/conversations` | auth | ConversationController.getConversations | 401 without session |
| 224 | POST | `/api/v1/conversations` | auth | ConversationController.startConversation | 401 without session |
| 225 | DELETE | `/api/v1/conversations/:id` | auth | ConversationController.deleteChat | 401 without session |
| 226 | POST | `/api/v1/conversations/:id/accept` | auth | ConversationController.acceptRequest | 401 without session |
| 227 | POST | `/api/v1/conversations/:id/decline` | auth | ConversationController.declineRequest | 401 without session |
| 228 | GET | `/api/v1/conversations/:id/messages` | auth | ConversationController.getMessages | 401 without session |
| 229 | POST | `/api/v1/conversations/:id/messages` | auth | ConversationController.sendMessage | 401 without session |
| 230 | DELETE | `/api/v1/conversations/:id/messages/:messageId` | auth | ConversationController.deleteMessage | 401 without session |
| 231 | PATCH | `/api/v1/conversations/:id/messages/:messageId` | auth | ConversationController.editMessage | 401 without session |
| 232 | PATCH | `/api/v1/conversations/:id/messages/:messageId/pin` | auth | ConversationController.setPinnedMessage | 401 without session |
| 233 | POST | `/api/v1/conversations/:id/messages/:messageId/reaction` | auth | ConversationController.reactToMessage | 401 without session |
| 234 | GET | `/api/v1/conversations/:id/messages/search` | auth | ConversationController.searchMessages | 401 without session |
| 235 | PATCH | `/api/v1/conversations/:id/mute` | auth | ConversationController.setMuted | 401 without session |
| 236 | PATCH | `/api/v1/conversations/:id/name` | auth | ConversationController.renameGroup | 401 without session |
| 237 | POST | `/api/v1/conversations/:id/participants` | auth | ConversationController.addParticipants | 401 without session |
| 238 | DELETE | `/api/v1/conversations/:id/participants/:userId` | auth | ConversationController.removeMember | 401 without session |
| 239 | DELETE | `/api/v1/conversations/:id/participants/me` | auth | ConversationController.leaveGroup | 401 without session |
| 240 | PATCH | `/api/v1/conversations/:id/photo` | auth | ConversationController.setGroupPhoto | 401 without session |
| 241 | PATCH | `/api/v1/conversations/:id/pin` | auth | ConversationController.setPinned | 401 without session |
| 242 | GET | `/api/v1/conversations/:id/pinned-message` | auth | ConversationController.getPinnedMessage | 401 without session |
| 243 | PATCH | `/api/v1/conversations/:id/read` | auth | ConversationController.markRead | 401 without session |
| 244 | GET | `/api/v1/conversations/:id/read-receipts` | auth | ConversationController.getReadReceipts | 401 without session |
| 245 | POST | `/api/v1/conversations/:id/voice` | auth | ConversationController.sendVoice | 401 without session |
| 246 | POST | `/api/v1/conversations/:id/voice-payer` | auth | ConversationController.setVoicePayer | 401 without session |
| 247 | GET | `/api/v1/conversations/can-message/:userId` | auth | ConversationController.canMessage | 401 without session |
| 248 | POST | `/api/v1/conversations/group` | auth | ConversationController.createGroup | 401 without session |
| 249 | POST | `/api/v1/conversations/inbox` | auth | ConversationController.startInboxConversation | 401 without session |
| 250 | GET | `/api/v1/conversations/inbox/suppliers` | auth | ConversationController.listEventSuppliers | 401 without session |
| 251 | GET | `/api/v1/event-requests` | perm:queue:read | EventRequestCtrl.listApproved | 401 without session; 403 as Citizen |
| 252 | POST | `/api/v1/event-requests` | auth | EventRequestCtrl.spawnRequest | 401 without session |
| 253 | GET | `/api/v1/event-requests/:id` | auth | EventRequestCtrl.getById | 401 without session; cross-account read denied |
| 254 | GET | `/api/v1/event-requests/my` | auth | EventRequestCtrl.listMyRequests | 401 without session; cross-account read denied |
| 255 | GET | `/api/v1/event-templates` | auth | EventTemplateCtrl.getTemplates | 401 without session |
| 256 | POST | `/api/v1/event-templates` | perm:template:manage | EventTemplateCtrl.createTemplate | 401 without session; 403 as Citizen |
| 257 | DELETE | `/api/v1/event-templates/:id` | perm:template:manage | EventTemplateCtrl.deleteTemplate | 401 without session; 403 as Citizen; cross-account write tested; called in a flow test |
| 258 | GET | `/api/v1/event-templates/:id` | auth | EventTemplateCtrl.getTemplateById | 401 without session; cross-account write tested; called in a flow test |
| 259 | PUT | `/api/v1/event-templates/:id` | perm:template:manage | EventTemplateCtrl.updateTemplate | 401 without session; 403 as Citizen; cross-account write tested; called in a flow test |
| 260 | POST | `/api/v1/event-templates/:id/assets` | perm:template:manage | EventTemplateCtrl.attachAsset | 401 without session; 403 as Citizen |
| 261 | DELETE | `/api/v1/event-templates/:id/assets/:assetId` | perm:template:manage | EventTemplateCtrl.removeAsset | 401 without session; 403 as Citizen |
| 262 | PATCH | `/api/v1/event-templates/:id/assets/:itemId` | perm:template:manage |  | 401 without session; 403 as Citizen |
| 263 | GET | `/api/v1/event-templates/:id/history` | perm:template:manage | EventTemplateCtrl.history | 401 without session; 403 as Citizen |
| 264 | POST | `/api/v1/event-templates/:id/match` | perm:template:manage | EventTemplateCtrl.matchItem | 401 without session; 403 as Citizen |
| 265 | DELETE | `/api/v1/event-templates/:id/place` | perm:template:manage | EventTemplateCtrl.clearPlace | 401 without session; 403 as Citizen; cross-account write tested; called in a flow test |
| 266 | PUT | `/api/v1/event-templates/:id/place` | perm:template:manage | EventTemplateCtrl.setPlace | 401 without session; 403 as Citizen; cross-account write tested; called in a flow test |
| 267 | POST | `/api/v1/event-templates/:id/services` | perm:template:manage | EventTemplateCtrl.attachService | 401 without session; 403 as Citizen |
| 268 | PATCH | `/api/v1/event-templates/:id/services/:itemId` | perm:template:manage |  | 401 without session; 403 as Citizen |
| 269 | DELETE | `/api/v1/event-templates/:id/services/:serviceId` | perm:template:manage | EventTemplateCtrl.removeService | 401 without session; 403 as Citizen |
| 270 | POST | `/api/v1/event-templates/:id/submit` | perm:template:manage | EventTemplateCtrl.submitTemplate | 401 without session; 403 as Citizen |
| 271 | POST | `/api/v1/event-templates/:id/venues` | perm:template:manage | EventTemplateCtrl.attachVenue | 401 without session; 403 as Citizen |
| 272 | PATCH | `/api/v1/event-templates/:id/venues/:itemId` | perm:template:manage |  | 401 without session; 403 as Citizen |
| 273 | DELETE | `/api/v1/event-templates/:id/venues/:venueId` | perm:template:manage | EventTemplateCtrl.removeVenue | 401 without session; 403 as Citizen |
| 274 | GET | `/api/v1/event-templates/browse` | public | EventTemplateCtrl.browsePublic | NOT TESTED at runtime |
| 275 | GET | `/api/v1/event-templates/browse/:id` | public | EventTemplateCtrl.browsePublicById | NOT TESTED at runtime |
| 276 | POST | `/api/v1/event-templates/matches/:matchId/leave` | auth | EventTemplateCtrl.leaveMatch | 401 without session |
| 277 | GET | `/api/v1/event-templates/matches/:matchId/preview` | auth | EventTemplateCtrl.getMatchPreview | 401 without session |
| 278 | PATCH | `/api/v1/event-templates/matches/:matchId/respond` | auth | EventTemplateCtrl.respondToMatch | 401 without session |
| 279 | GET | `/api/v1/event-templates/matches/incoming` | auth | EventTemplateCtrl.getIncomingMatchRequests | 401 without session |
| 280 | GET | `/api/v1/event-templates/matches/outgoing` | perm:template:manage | EventTemplateCtrl.getOutgoingMatchRequests | 401 without session; 403 as Citizen; called in a flow test |
| 281 | GET | `/api/v1/event-templates/matching/search` | perm:template:manage | EventTemplateCtrl.matchSearch | 401 without session; 403 as Citizen |
| 282 | GET | `/api/v1/event-templates/recommendations` | public | EventTemplateCtrl.getRecommendations | NOT TESTED at runtime |
| 283 | GET | `/api/v1/event-templates/trending` | public | EventTemplateCtrl.getTrending | NOT TESTED at runtime |
| 284 | POST | `/api/v1/event-transactions/:id/replace` | auth | EventTransactionCtrl.proposeReplacement | 401 without session |
| 285 | GET | `/api/v1/event-transactions/:id/replacements` | auth | EventTransactionCtrl.replacements | 401 without session |
| 286 | PATCH | `/api/v1/event-transactions/:id/review` | auth | EventTransactionCtrl.reviewItem | 401 without session |
| 287 | GET | `/api/v1/event-transactions/booking/:bookingId/replacement` | auth | EventTransactionCtrl.bookingReplacement | 401 without session; cross-account read denied |
| 288 | GET | `/api/v1/event-transactions/event/:eventId` | auth | EventTransactionCtrl.bookedEvent | 401 without session; cross-account read denied |
| 289 | POST | `/api/v1/event-transactions/event/:eventId/reschedule` | auth | EventTransactionCtrl.proposeReschedule | 401 without session |
| 290 | GET | `/api/v1/event-transactions/event/:eventId/reschedule-preview` | auth | EventTransactionCtrl.reschedulePreview | 401 without session; cross-account read denied |
| 291 | GET | `/api/v1/event-transactions/needs-attention` | auth | EventTransactionCtrl.needsAttention | 401 without session |
| 292 | GET | `/api/v1/event-transactions/proposals` | auth | EventTransactionCtrl.proposals | 401 without session |
| 293 | POST | `/api/v1/event-transactions/proposals/:id/accept` | auth |  | 401 without session |
| 294 | POST | `/api/v1/event-transactions/proposals/:id/confirm-payment` | auth |  | 401 without session |
| 295 | POST | `/api/v1/event-transactions/proposals/:id/decline` | auth |  | 401 without session |
| 296 | POST | `/api/v1/event-transactions/proposals/:id/withdraw` | auth |  | 401 without session |
| 297 | GET | `/api/v1/event-transactions/provider` | auth | EventTransactionCtrl.listProviderItems | 401 without session |
| 298 | GET | `/api/v1/events` | auth | EventCtrl.getEvents | 401 without session; called in a flow test |
| 299 | POST | `/api/v1/events/:eventId/cancel` | auth | CheckoutCtrl.cancelEvent | 401 without session |
| 300 | POST | `/api/v1/events/:eventId/checkout` | auth | CheckoutCtrl.createEventCheckout | 401 without session; called in a flow test |
| 301 | GET | `/api/v1/events/:eventId/payment-summary` | auth | CheckoutCtrl.getEventPaymentSummary | 401 without session; cross-account read denied |
| 302 | DELETE | `/api/v1/favorites/:id` | auth | FavoriteCtrl.removeFavorite | 401 without session |
| 303 | POST | `/api/v1/favorites/add` | auth | FavoriteCtrl.addFavorite | 401 without session |
| 304 | GET | `/api/v1/favorites/check` | auth | FavoriteCtrl.checkFavorite | 401 without session |
| 305 | DELETE | `/api/v1/favorites/remove/listing` | auth | FavoriteCtrl.removeFavoriteByListing | 401 without session |
| 306 | GET | `/api/v1/favorites/user/:userId` | auth | FavoriteCtrl.getUserFavorites | 401 without session; cross-account read denied |
| 307 | GET | `/api/v1/feed` | optional | FeedController.getFeed | NOT TESTED at runtime |
| 308 | POST | `/api/v1/feed` | auth | FeedController.createPost | 401 without session |
| 309 | DELETE | `/api/v1/feed/:id` | auth | FeedController.deletePost | 401 without session |
| 310 | GET | `/api/v1/feed/:id` | optional | FeedController.getPostById | NOT TESTED at runtime |
| 311 | PATCH | `/api/v1/feed/:id` | auth | FeedController.editPost | 401 without session |
| 312 | GET | `/api/v1/feed/:id/comments` | optional | FeedController.getComments | NOT TESTED at runtime |
| 313 | POST | `/api/v1/feed/:id/comments` | auth | FeedController.addComment | 401 without session |
| 314 | DELETE | `/api/v1/feed/:id/comments/:commentId` | auth | FeedController.deleteComment | 401 without session |
| 315 | PATCH | `/api/v1/feed/:id/comments/:commentId` | auth | FeedController.editComment | 401 without session |
| 316 | POST | `/api/v1/feed/:id/comments/:commentId/like` | auth | FeedController.toggleCommentLike | 401 without session |
| 317 | POST | `/api/v1/feed/:id/comments/:commentId/reaction` | auth | FeedController.setCommentReaction | 401 without session |
| 318 | POST | `/api/v1/feed/:id/hide` | auth | FeedController.hidePost | 401 without session |
| 319 | POST | `/api/v1/feed/:id/media-tags` | auth | FeedController.addMediaTag | 401 without session |
| 320 | DELETE | `/api/v1/feed/:id/media-tags/:tagId` | auth | FeedController.deleteMediaTag | 401 without session |
| 321 | POST | `/api/v1/feed/:id/poll/vote` | auth | FeedController.voteOnPoll | 401 without session |
| 322 | POST | `/api/v1/feed/:id/reaction` | auth | FeedController.setReaction | 401 without session |
| 323 | GET | `/api/v1/feed/:id/reactions` | public | FeedController.getReactionBreakdown | NOT TESTED at runtime |
| 324 | POST | `/api/v1/feed/:id/repost` | auth | FeedController.repost | 401 without session |
| 325 | POST | `/api/v1/feed/:id/save` | auth | FeedController.toggleSave | 401 without session |
| 326 | POST | `/api/v1/feed/:id/share` | optional | FeedController.trackShare | NOT TESTED at runtime |
| 327 | GET | `/api/v1/feed/mentions/search` | auth | FeedController.searchMentions | 401 without session |
| 328 | GET | `/api/v1/feed/new-count` | optional | FeedController.getNewPostsCount | NOT TESTED at runtime |
| 329 | GET | `/api/v1/feed/reels` | optional | FeedController.getReels | NOT TESTED at runtime |
| 330 | GET | `/api/v1/feed/saved` | auth | FeedController.getSavedPosts | 401 without session |
| 331 | POST | `/api/v1/feed/views` | auth | FeedController.recordViews | 401 without session |
| 332 | POST | `/api/v1/files/create` | auth | FileCtrl.createFile | 401 without session |
| 333 | POST | `/api/v1/files/upload-direct` | auth | FileCtrl.uploadDirect | 401 without session; called in a flow test |
| 334 | POST | `/api/v1/files/upload-private` | auth | FileCtrl.uploadPrivate | 401 without session; called in a flow test |
| 335 | POST | `/api/v1/follows` | auth | FollowController.sendFollow | 401 without session |
| 336 | POST | `/api/v1/follows/:requesterId/accept` | auth | FollowController.acceptRequest | 401 without session |
| 337 | POST | `/api/v1/follows/:requesterId/decline` | auth | FollowController.declineRequest | 401 without session |
| 338 | DELETE | `/api/v1/follows/:targetId` | auth | FollowController.removeFollow | 401 without session |
| 339 | GET | `/api/v1/follows/:userId/counts` | auth | FollowController.getCounts | 401 without session |
| 340 | GET | `/api/v1/follows/:userId/followers` | auth | FollowController.getFollowers | 401 without session |
| 341 | GET | `/api/v1/follows/:userId/following` | auth | FollowController.getFollowing | 401 without session |
| 342 | GET | `/api/v1/follows/:userId/status` | auth | FollowController.getStatus | 401 without session |
| 343 | GET | `/api/v1/follows/requests` | auth | FollowController.getRequests | 401 without session |
| 344 | GET | `/api/v1/follows/suggestions` | auth | FollowController.getSuggestions | 401 without session |
| 345 | GET | `/api/v1/foxer-score/:userId` | public | FoxerScoreCtrl.getFoxerReputation | NOT TESTED at runtime |
| 346 | GET | `/api/v1/foxer-score/me` | auth | FoxerScoreCtrl.getMyScore | 401 without session |
| 347 | POST | `/api/v1/funding-requests` | perm:template:manage | FundingRequestCtrl.create | 401 without session; 403 as Citizen |
| 348 | GET | `/api/v1/funding-requests/:id` | auth | FundingRequestCtrl.get | 401 without session |
| 349 | PATCH | `/api/v1/funding-requests/:id/close` | auth | FundingRequestCtrl.close | 401 without session |
| 350 | GET | `/api/v1/funding-requests/mine` | auth | FundingRequestCtrl.listMine | 401 without session |
| 351 | GET | `/api/v1/funding-requests/open` | perm:partnership:propose | FundingRequestCtrl.listOpen | 401 without session; 403 as Citizen |
| 352 | GET | `/api/v1/fx/rates` | public | FxCtrl.getRates | NOT TESTED at runtime |
| 353 | GET | `/api/v1/identity-verification` | perm:users:manage | IdentityVerificationCtrl.list | 401 without session; 403 as Citizen; 403 as Secretary |
| 354 | POST | `/api/v1/identity-verification` | auth | IdentityVerificationCtrl.submit | 401 without session |
| 355 | PATCH | `/api/v1/identity-verification/:id/review` | perm:users:manage | IdentityVerificationCtrl.review | 401 without session; 403 as Citizen; 403 as Secretary |
| 356 | GET | `/api/v1/identity-verification/me` | auth | IdentityVerificationCtrl.getMine | 401 without session |
| 357 | DELETE | `/api/v1/integrations/facebook` | auth | FacebookController.disconnect | 401 without session |
| 358 | GET | `/api/v1/integrations/facebook` | auth | FacebookController.getConnection | 401 without session |
| 359 | GET | `/api/v1/integrations/facebook/callback` | public | FacebookController.callback | NOT TESTED at runtime |
| 360 | GET | `/api/v1/integrations/facebook/connect-url` | auth | FacebookController.getConnectUrl | 401 without session |
| 361 | PUT | `/api/v1/integrations/facebook/page` | auth | FacebookController.selectPage | 401 without session |
| 362 | GET | `/api/v1/integrations/facebook/pages` | auth | FacebookController.listPages | 401 without session |
| 363 | POST | `/api/v1/integrations/facebook/shares` | auth | FacebookController.share | 401 without session |
| 364 | GET | `/api/v1/integrations/facebook/shares/:postId` | auth | FacebookController.getShare | 401 without session |
| 365 | GET | `/api/v1/investments` | public | InvestmentCtrl.getInvestments | NOT TESTED at runtime |
| 366 | POST | `/api/v1/investments` | auth | InvestmentCtrl.createInvestment | 401 without session |
| 367 | DELETE | `/api/v1/investments/:id` | auth | InvestmentCtrl.deleteInvestment | 401 without session |
| 368 | GET | `/api/v1/investments/:id` | public | InvestmentCtrl.getInvestmentById | NOT TESTED at runtime |
| 369 | PATCH | `/api/v1/investments/:id` | auth | InvestmentCtrl.updateInvestment | 401 without session |
| 370 | PATCH | `/api/v1/investments/:id/accept` | auth | InvestmentCtrl.acceptInvestment | 401 without session |
| 371 | PATCH | `/api/v1/investments/:id/archive` | auth | InvestmentCtrl.archiveInvestment | 401 without session |
| 372 | PATCH | `/api/v1/investments/:id/cancel` | auth | InvestmentCtrl.cancelInvestment | 401 without session |
| 373 | PATCH | `/api/v1/investments/:id/decline` | auth | InvestmentCtrl.declineInvestment | 401 without session |
| 374 | PATCH | `/api/v1/investments/:id/withdraw` | auth | InvestmentCtrl.withdrawInvestment | 401 without session |
| 375 | GET | `/api/v1/investments/incoming` | auth | InvestmentCtrl.listIncoming | 401 without session |
| 376 | GET | `/api/v1/investments/map` | public | InvestmentCtrl.getInvestmentsOnMap | NOT TESTED at runtime |
| 377 | GET | `/api/v1/investments/nearby-for-venue/:venueId` | public | InvestmentCtrl.getNearbyInventoryForVenue | NOT TESTED at runtime |
| 378 | GET | `/api/v1/invitations/:token` | optional | InvitationCtrl.view | NOT TESTED at runtime |
| 379 | PATCH | `/api/v1/invitations/:token/respond` | optional | InvitationCtrl.respond | NOT TESTED at runtime |
| 380 | GET | `/api/v1/invoices/:id` | auth | CheckoutCtrl.getInvoiceStatus | 401 without session |
| 381 | GET | `/api/v1/leaderboard/foxers` | optional | LeaderboardCtrl.getFoxers | NOT TESTED at runtime |
| 382 | GET | `/api/v1/locations/countries` | public | LocationsCtrl.countries | NOT TESTED at runtime |
| 383 | GET | `/api/v1/locations/countries/:countryCode/barangays` | public | LocationsCtrl.barangays | NOT TESTED at runtime |
| 384 | GET | `/api/v1/locations/countries/:countryCode/cities` | public | LocationsCtrl.cities | NOT TESTED at runtime |
| 385 | GET | `/api/v1/locations/countries/:countryCode/states` | public | LocationsCtrl.states | NOT TESTED at runtime |
| 386 | GET | `/api/v1/locations/countries/:countryCode/tin-formats` | public | LocationsCtrl.tinFormats | NOT TESTED at runtime |
| 387 | GET | `/api/v1/locations/nearest` | public | LocationsCtrl.nearest | NOT TESTED at runtime |
| 388 | GET | `/api/v1/locations/search` | public | LocationsCtrl.searchLocations | NOT TESTED at runtime |
| 389 | POST | `/api/v1/match-requests` | auth | MatchRequestCtrl.submit | 401 without session; called in a flow test |
| 390 | GET | `/api/v1/match-requests/:id` | auth | MatchRequestCtrl.get | 401 without session; called in a flow test |
| 391 | POST | `/api/v1/match-requests/:id/cancel` | auth | MatchRequestCtrl.cancel | 401 without session |
| 392 | POST | `/api/v1/match-requests/:id/foxer-response` | auth | MatchRequestCtrl.foxerRespond | 401 without session; called in a flow test |
| 393 | POST | `/api/v1/match-requests/:id/mayor-response` | auth | MatchRequestCtrl.mayorRespond | 401 without session |
| 394 | POST | `/api/v1/match-requests/:id/pay` | auth | MatchRequestCtrl.pay | 401 without session; called in a flow test |
| 395 | POST | `/api/v1/match-requests/:id/quote` | auth | MatchRequestCtrl.sendQuote | 401 without session; called in a flow test |
| 396 | POST | `/api/v1/match-requests/:id/quote/accept` | auth | MatchRequestCtrl.acceptQuote | 401 without session; called in a flow test |
| 397 | POST | `/api/v1/match-requests/:id/quote/decline` | auth | MatchRequestCtrl.declineQuote | 401 without session |
| 398 | GET | `/api/v1/match-requests/inbox` | auth | MatchRequestCtrl.listInbox | 401 without session |
| 399 | GET | `/api/v1/match-requests/mine` | auth | MatchRequestCtrl.listMine | 401 without session |
| 400 | POST | `/api/v1/matches` | auth | MatchController.createMatch | 401 without session |
| 401 | PATCH | `/api/v1/matches/:id/accept` | auth | MatchController.acceptMatch | 401 without session |
| 402 | PATCH | `/api/v1/matches/:id/decline` | auth | MatchController.declineMatch | 401 without session |
| 403 | GET | `/api/v1/matches/client-inbox` | auth | MatchController.getFoxerClientInbox | 401 without session |
| 404 | GET | `/api/v1/matches/my` | auth | MatchController.getMyMatches | 401 without session |
| 405 | GET | `/api/v1/milestones/me` | auth | MilestoneCtrl.getMine | 401 without session |
| 406 | GET | `/api/v1/notifications` | auth | NotificationController.getNotifications | 401 without session |
| 407 | PATCH | `/api/v1/notifications/:id/read` | auth | NotificationController.markAsRead | 401 without session |
| 408 | PATCH | `/api/v1/notifications/read-all` | auth | NotificationController.markAllAsRead | 401 without session |
| 409 | GET | `/api/v1/onboarding` | auth | OnboardingCtrl.list | 401 without session |
| 410 | POST | `/api/v1/onboarding/:step` | auth | OnboardingCtrl.complete | 401 without session |
| 411 | GET | `/api/v1/package-applications/open` | auth | PackageApplicationCtrl.listOpen | 401 without session |
| 412 | GET | `/api/v1/package-applications/open/:id` | auth | PackageApplicationCtrl.getOpen | 401 without session |
| 413 | POST | `/api/v1/package-applications/open/:id/applications` | auth | PackageApplicationCtrl.apply | 401 without session |
| 414 | DELETE | `/api/v1/package-applications/open/:id/applications/:applicationId` | auth | PackageApplicationCtrl.withdraw | 401 without session |
| 415 | GET | `/api/v1/package-applications/packages/:id/applications` | perm:template:manage | PackageApplicationCtrl.listForOwner | 401 without session; 403 as Citizen |
| 416 | PATCH | `/api/v1/package-applications/packages/:id/applications/:applicationId` | perm:template:manage | PackageApplicationCtrl.answer | 401 without session; 403 as Citizen |
| 417 | POST | `/api/v1/partnerships/:proposalId/cancel` | auth | CheckoutCtrl.cancelSponsorship | 401 without session |
| 418 | POST | `/api/v1/partnerships/:proposalId/checkout` | auth | CheckoutCtrl.createSponsorshipCheckout | 401 without session |
| 419 | GET | `/api/v1/partnerships/proposals` | auth | PartnershipController.listProposals | 401 without session |
| 420 | POST | `/api/v1/partnerships/proposals` | perm:partnership:propose | PartnershipController.createProposal | 401 without session; 403 as Citizen |
| 421 | GET | `/api/v1/partnerships/proposals/:id` | auth | PartnershipController.getProposal | 401 without session |
| 422 | PATCH | `/api/v1/partnerships/proposals/:id/accept` | auth | PartnershipController.acceptProposal | 401 without session |
| 423 | PATCH | `/api/v1/partnerships/proposals/:id/reject` | auth | PartnershipController.rejectProposal | 401 without session |
| 424 | PATCH | `/api/v1/partnerships/proposals/:id/withdraw` | auth | PartnershipController.withdrawProposal | 401 without session |
| 425 | GET | `/api/v1/passport/:userId` | optional | PassportCtrl.getPassportByUserId | cross-account read denied |
| 426 | GET | `/api/v1/passport/badges` | public | PassportCtrl.getAllBadges | cross-account read denied |
| 427 | GET | `/api/v1/passport/me` | auth | PassportCtrl.getMyPassport | 401 without session; cross-account read denied |
| 428 | GET | `/api/v1/passport/me/badges` | auth | PassportCtrl.getMyBadges | 401 without session |
| 429 | GET | `/api/v1/passport/support/priority-contact` | auth | PassportCtrl.getPrioritySupportContact | 401 without session |
| 430 | GET | `/api/v1/payments` | perm:payments:read:all | PaymentCtrl.getAllPayments | 401 without session; 403 as Citizen; 403 as Secretary |
| 431 | PUT | `/api/v1/payments/:id` | perm:payments:manage | PaymentCtrl.updatePayment | 401 without session; 403 as Citizen; 403 as Secretary; called in a flow test |
| 432 | GET | `/api/v1/payments/booking/:bookingId` | auth | PaymentCtrl.getBookingPayments | 401 without session; cross-account read denied |
| 433 | GET | `/api/v1/payments/booking/:bookingId/balance` | auth | PaymentCtrl.getRemainingBalance | 401 without session; cross-account read denied |
| 434 | POST | `/api/v1/payments/create` | perm:payments:manage | PaymentCtrl.createPayment | 401 without session; 403 as Citizen; 403 as Secretary |
| 435 | POST | `/api/v1/payments/create-intent` | auth | PaymentCtrl.createPaymentIntent | 401 without session; called in a flow test |
| 436 | GET | `/api/v1/payments/transaction/:transactionId` | auth | PaymentCtrl.getPaymentByTransactionId | 401 without session; cross-account read denied |
| 437 | POST | `/api/v1/payments/webhook` | public |  | signature checked (flow-payments); called in a flow test |
| 438 | GET | `/api/v1/payouts/me` | auth | PayoutCtrl.getMyPayouts | 401 without session |
| 439 | GET | `/api/v1/perks` | auth | PerkCtrl.list | 401 without session |
| 440 | POST | `/api/v1/perks` | auth | PerkCtrl.create | 401 without session |
| 441 | GET | `/api/v1/perks/:id` | auth | PerkCtrl.detail | 401 without session |
| 442 | POST | `/api/v1/perks/:id/redeem` | auth | PerkCtrl.redeem | 401 without session |
| 443 | POST | `/api/v1/perks/:id/take-down` | auth | PerkCtrl.takeDown | 401 without session |
| 444 | POST | `/api/v1/perks/check` | auth | PerkCtrl.check | 401 without session |
| 445 | GET | `/api/v1/perks/mine` | auth | PerkCtrl.mine | 401 without session |
| 446 | GET | `/api/v1/perks/offered` | auth | PerkCtrl.offered | 401 without session |
| 447 | GET | `/api/v1/perks/redemptions/:id/code` | auth | PerkCtrl.code | 401 without session |
| 448 | POST | `/api/v1/perks/redemptions/:id/use` | auth | PerkCtrl.use | 401 without session |
| 449 | GET | `/api/v1/personal-code/:code` | optional | PersonalCodeCtrl.publicProfile | NOT TESTED at runtime |
| 450 | GET | `/api/v1/personal-code/me` | auth | PersonalCodeCtrl.mine | 401 without session |
| 451 | POST | `/api/v1/personal-code/me/replace` | auth | PersonalCodeCtrl.replace | 401 without session |
| 452 | POST | `/api/v1/places` | auth | PlaceCtrl.create | 401 without session; called in a flow test |
| 453 | DELETE | `/api/v1/places/:id` | auth | PlaceCtrl.archive | 401 without session; cross-account write tested; called in a flow test |
| 454 | GET | `/api/v1/places/:id` | auth | PlaceCtrl.get | 401 without session; cross-account write tested; called in a flow test |
| 455 | PATCH | `/api/v1/places/:id` | auth | PlaceCtrl.update | 401 without session; cross-account write tested; called in a flow test |
| 456 | GET | `/api/v1/places/event/:eventId` | auth | PlaceCtrl.getForEvent | 401 without session |
| 457 | POST | `/api/v1/places/event/:eventId/location` | auth | PlaceCtrl.changeEventPlace | 401 without session |
| 458 | GET | `/api/v1/places/event/:eventId/location-changes` | auth | PlaceCtrl.listEventChanges | 401 without session |
| 459 | POST | `/api/v1/places/location-changes/:id/acknowledge` | auth | PlaceCtrl.acknowledgeChange | 401 without session |
| 460 | GET | `/api/v1/places/mine` | auth | PlaceCtrl.listMine | 401 without session |
| 461 | DELETE | `/api/v1/profile` | public | ProfileCtrl.deleteAccount | NOT TESTED at runtime |
| 462 | GET | `/api/v1/profile` | public | ProfileCtrl.getProfile | NOT TESTED at runtime |
| 463 | PUT | `/api/v1/profile` | public | ProfileCtrl.updateProfile | NOT TESTED at runtime |
| 464 | POST | `/api/v1/profile/change-password` | public | ProfileCtrl.changePassword | NOT TESTED at runtime |
| 465 | GET | `/api/v1/profile/commission` | perm:template:manage | ProfileCtrl.getCommission | 401 without session; 403 as Citizen |
| 466 | PUT | `/api/v1/profile/commission` | perm:template:manage | ProfileCtrl.setCommission | 401 without session; 403 as Citizen |
| 467 | POST | `/api/v1/profile/credentials` | public | ProfileCtrl.setUpCredentials | NOT TESTED at runtime |
| 468 | GET | `/api/v1/profile/username-availability` | public | ProfileCtrl.checkUsername | NOT TESTED at runtime |
| 469 | GET | `/api/v1/promotions/mine` | perm:promotions:manage-own | PromotionCtrl.getAllOwn | 401 without session; 403 as Citizen |
| 470 | POST | `/api/v1/promotions/mine` | perm:promotions:manage-own | PromotionCtrl.createOwn | 401 without session; 403 as Citizen |
| 471 | DELETE | `/api/v1/promotions/mine/:id` | perm:promotions:manage-own | PromotionCtrl.removeOwn | 401 without session; 403 as Citizen |
| 472 | PUT | `/api/v1/promotions/mine/:id` | perm:promotions:manage-own | PromotionCtrl.updateOwn | 401 without session; 403 as Citizen |
| 473 | GET | `/api/v1/promotions/mine/:id/analytics` | perm:promotions:manage-own | PromotionCtrl.getAnalyticsOwn | 401 without session; 403 as Citizen |
| 474 | POST | `/api/v1/promotions/mine/:id/vouchers` | perm:promotions:manage-own | PromotionCtrl.generateVouchersOwn | 401 without session; 403 as Citizen |
| 475 | POST | `/api/v1/promotions/mine/:id/vouchers/import` | perm:promotions:manage-own | PromotionCtrl.importVouchersOwn | 401 without session; 403 as Citizen |
| 476 | PATCH | `/api/v1/promotions/mine/vouchers/:voucherId` | perm:promotions:manage-own | PromotionCtrl.setVoucherActiveOwn | 401 without session; 403 as Citizen |
| 477 | GET | `/api/v1/public-agreements` | auth | PublicAgreementCtrl.mine | 401 without session |
| 478 | POST | `/api/v1/public-agreements/:id/agree` | auth | PublicAgreementCtrl.agree | 401 without session |
| 479 | POST | `/api/v1/public-agreements/:id/counter` | auth | PublicAgreementCtrl.counter | 401 without session |
| 480 | POST | `/api/v1/public-agreements/:id/decline` | auth | PublicAgreementCtrl.decline | 401 without session |
| 481 | GET | `/api/v1/public-agreements/booking/:bookingId` | auth | PublicAgreementCtrl.forBooking | 401 without session; cross-account read denied |
| 482 | POST | `/api/v1/public-agreements/booking/:bookingId/accept` | auth | PublicAgreementCtrl.acceptTerms | 401 without session |
| 483 | POST | `/api/v1/referrals/apply` | auth | ReferralCtrl.apply | 401 without session |
| 484 | GET | `/api/v1/referrals/me` | auth | ReferralCtrl.getMine | 401 without session |
| 485 | POST | `/api/v1/reports` | auth | ReportsController.fileReport | 401 without session |
| 486 | GET | `/api/v1/reviews` | public | ReviewCtrl.getAllReviews | NOT TESTED at runtime |
| 487 | DELETE | `/api/v1/reviews/:id` | auth | ReviewCtrl.deleteReview | 401 without session |
| 488 | GET | `/api/v1/reviews/:id` | public | ReviewCtrl.getReviewById | NOT TESTED at runtime |
| 489 | PUT | `/api/v1/reviews/:id` | auth | ReviewCtrl.updateReview | 401 without session |
| 490 | POST | `/api/v1/reviews/:id/helpful` | auth | ReviewCtrl.toggleHelpfulVote | 401 without session |
| 491 | POST | `/api/v1/reviews/:id/reply` | auth | ReviewCtrl.replyToReview | 401 without session |
| 492 | GET | `/api/v1/reviews/activity` | public | ReviewCtrl.getActivity | NOT TESTED at runtime |
| 493 | POST | `/api/v1/reviews/create` | auth | ReviewCtrl.createReview | 401 without session |
| 494 | GET | `/api/v1/reviews/listing/:listingId` | public | ReviewCtrl.getListingReviews | NOT TESTED at runtime |
| 495 | GET | `/api/v1/reviews/user/:userId` | auth | ReviewCtrl.getUserReviews | 401 without session |
| 496 | GET | `/api/v1/rewards/catalog` | auth | RewardCtrl.getCatalog | 401 without session |
| 497 | GET | `/api/v1/rewards/daily-login` | auth | DailyLoginCtrl.getStatus | 401 without session |
| 498 | POST | `/api/v1/rewards/daily-login` | auth | DailyLoginCtrl.claim | 401 without session |
| 499 | GET | `/api/v1/rewards/me` | auth | RewardCtrl.getMyWallet | 401 without session |
| 500 | POST | `/api/v1/rewards/redeem` | auth | RewardCtrl.redeemReward | 401 without session |
| 501 | PATCH | `/api/v1/role-requests/:id/resubmit-documents` | auth | RoleRequestController.resubmitDocuments | 401 without session |
| 502 | PATCH | `/api/v1/role-requests/:id/withdraw` | auth | RoleRequestController.withdraw | 401 without session; called in a flow test |
| 503 | POST | `/api/v1/role-requests/apply` | auth | RoleRequestController.apply | 401 without session; called in a flow test |
| 504 | GET | `/api/v1/role-requests/list` | perm:roles:manage | RoleRequestController.list | 401 without session; 403 as Citizen; 403 as Secretary |
| 505 | GET | `/api/v1/role-requests/my` | auth | RoleRequestController.listMine | 401 without session |
| 506 | PATCH | `/api/v1/role-requests/review/:id` | perm:roles:manage | RoleRequestController.review | 401 without session; 403 as Citizen; 403 as Secretary; called in a flow test |
| 507 | GET | `/api/v1/s3/get-cloudfront-url` | auth | S3Controller.getGetUrl | 401 without session |
| 508 | POST | `/api/v1/s3/get-presigned-url` | auth | S3Controller.getPutUrl | 401 without session |
| 509 | GET | `/api/v1/search` | public | SearchCtrl.search | NOT TESTED at runtime |
| 510 | GET | `/api/v1/service` | optional | ServiceCtrl.getServices | NOT TESTED at runtime |
| 511 | DELETE | `/api/v1/service/:id` | auth | ServiceCtrl.deleteService | 401 without session; cross-account write tested; called in a flow test |
| 512 | GET | `/api/v1/service/:id` | optional | ServiceCtrl.getServiceById | cross-account write tested; called in a flow test |
| 513 | PUT | `/api/v1/service/:id` | auth | ServiceCtrl.updateService | 401 without session; cross-account write tested; called in a flow test |
| 514 | GET | `/api/v1/service/bookings` | auth | ServiceBookingCtrl.getAll | 401 without session |
| 515 | POST | `/api/v1/service/bookings` | auth | ServiceBookingCtrl.create | 401 without session |
| 516 | DELETE | `/api/v1/service/bookings/:id` | auth | ServiceBookingCtrl.cancel | 401 without session; cross-account read denied |
| 517 | GET | `/api/v1/service/bookings/:id` | auth | ServiceBookingCtrl.getById | 401 without session; cross-account read denied |
| 518 | POST | `/api/v1/service/bookings/:id/confirm` | auth | ServiceBookingCtrl.confirmPayment | 401 without session |
| 519 | PATCH | `/api/v1/service/bookings/:id/confirm-arrival` | auth | ServiceBookingCtrl.confirmArrival | 401 without session |
| 520 | PATCH | `/api/v1/service/bookings/:id/dispute` | auth | ServiceBookingCtrl.dispute | 401 without session |
| 521 | PATCH | `/api/v1/service/bookings/:id/provider-cancel` | auth | ServiceBookingCtrl.providerCancel | 401 without session |
| 522 | PATCH | `/api/v1/service/bookings/:id/status` | auth | ServiceBookingCtrl.updateStatus | 401 without session |
| 523 | GET | `/api/v1/service/bookings/availability` | optional | ServiceBookingCtrl.getAvailability | cross-account read denied |
| 524 | GET | `/api/v1/service/bookings/price-preview` | auth | ServiceBookingCtrl.previewPrice | 401 without session; cross-account read denied |
| 525 | GET | `/api/v1/service/browse` | public | ServiceCtrl.browseServices | NOT TESTED at runtime |
| 526 | POST | `/api/v1/service/create` | auth | ServiceCtrl.createService | 401 without session; called in a flow test |
| 527 | POST | `/api/v1/stripe-connect/account-session` | perm:payouts:onboard | StripeConnectCtrl.createAccountSession | 401 without session; 403 as Citizen |
| 528 | POST | `/api/v1/stripe-connect/onboard` | perm:payouts:onboard | StripeConnectCtrl.createOnboardingLink | 401 without session; 403 as Citizen |
| 529 | GET | `/api/v1/stripe-connect/status` | auth | StripeConnectCtrl.getStatus | 401 without session |
| 530 | GET | `/api/v1/users` | perm:users:read |  | 401 without session; 403 as Citizen; 403 as Secretary |
| 531 | POST | `/api/v1/users` | perm:users:manage | UsersCtrl.createUser | 401 without session; 403 as Citizen; 403 as Secretary |
| 532 | DELETE | `/api/v1/users/:id` | perm:users:manage |  | 401 without session; 403 as Citizen; 403 as Secretary; cross-account read denied |
| 533 | GET | `/api/v1/users/:id` | auth | UsersCtrl.getUserById | 401 without session; cross-account read denied |
| 534 | PUT | `/api/v1/users/:id` | perm:users:manage | UsersCtrl.updateUserById | 401 without session; 403 as Citizen; 403 as Secretary; cross-account read denied |
| 535 | GET | `/api/v1/users/:id/presence` | auth | UsersCtrl.getPresence | 401 without session |
| 536 | GET | `/api/v1/users/:id/public` | optional | UsersCtrl.getPublicProfile | NOT TESTED at runtime |
| 537 | GET | `/api/v1/users/foxers` | public | UsersCtrl.getFoxers | cross-account read denied |
| 538 | GET | `/api/v1/users/foxers/:id` | public | UsersCtrl.getFoxerById | NOT TESTED at runtime |
| 539 | GET | `/api/v1/users/foxers/me/stats` | auth | UsersCtrl.getFoxerStats | 401 without session |
| 540 | GET | `/api/v1/users/profile/:id` | optional | UsersCtrl.getPublicProfile | cross-account read denied |
| 541 | DELETE | `/api/v1/venue-affiliations/:id` | perm:venue:manage | VenueAffiliationCtrl.revoke | 401 without session; 403 as Citizen |
| 542 | PATCH | `/api/v1/venue-affiliations/:id/approve` | auth | VenueAffiliationCtrl.approve | 401 without session |
| 543 | PATCH | `/api/v1/venue-affiliations/:id/cancel` | auth | VenueAffiliationCtrl.cancel | 401 without session |
| 544 | PATCH | `/api/v1/venue-affiliations/:id/reject` | auth | VenueAffiliationCtrl.reject | 401 without session |
| 545 | POST | `/api/v1/venue-affiliations/apply` | auth | VenueAffiliationCtrl.apply | 401 without session |
| 546 | POST | `/api/v1/venue-affiliations/invite` | auth | VenueAffiliationCtrl.invite | 401 without session |
| 547 | GET | `/api/v1/venue-affiliations/mine` | auth | VenueAffiliationCtrl.getMine | 401 without session |
| 548 | GET | `/api/v1/venue-affiliations/venue/:venueId` | auth | VenueAffiliationCtrl.getForVenue | 401 without session |
| 549 | GET | `/api/v1/venues` | public | VenueCtrl.getVenues | NOT TESTED at runtime |
| 550 | DELETE | `/api/v1/venues/:id` | perm:venue:manage | VenueCtrl.deleteVenue | 401 without session; 403 as Citizen; cross-account write tested; called in a flow test |
| 551 | GET | `/api/v1/venues/:id` | optional | VenueCtrl.getVenueById | cross-account write tested; called in a flow test |
| 552 | PUT | `/api/v1/venues/:id` | auth | VenueCtrl.updateVenue | 401 without session; cross-account write tested; called in a flow test |
| 553 | DELETE | `/api/v1/venues/:id/blocked-dates` | auth | VenueCtrl.unblockRange | 401 without session; cross-account write tested; called in a flow test |
| 554 | POST | `/api/v1/venues/:id/blocked-dates` | auth | VenueCtrl.blockDate | 401 without session; cross-account write tested; called in a flow test |
| 555 | DELETE | `/api/v1/venues/:id/blocked-dates/:date` | auth | VenueCtrl.unblockDate | 401 without session; called in a flow test |
| 556 | GET | `/api/v1/venues/:id/unavailable-dates` | public | VenueCtrl.getUnavailableDates | NOT TESTED at runtime |
| 557 | GET | `/api/v1/venues/boundaries` | public | VenueCtrl.getBoundaries | NOT TESTED at runtime |
| 558 | GET | `/api/v1/venues/catalog` | public | VenueCtrl.getCatalog | NOT TESTED at runtime |
| 559 | POST | `/api/v1/venues/create` | perm:venue:manage | VenueCtrl.createVenue | 401 without session; 403 as Citizen; called in a flow test |
| 560 | GET | `/api/v1/venues/near` | public | VenueCtrl.getVenuesNear | NOT TESTED at runtime |
| 561 | GET | `/api/v1/voice/admin/catalogue` | perm:rewards:manage |  | 401 without session; 403 as Citizen; 403 as Secretary |
| 562 | PATCH | `/api/v1/voice/admin/packages/:id` | perm:rewards:manage |  | 401 without session; 403 as Citizen; 403 as Secretary |
| 563 | PATCH | `/api/v1/voice/admin/token-packs/:id` | perm:rewards:manage |  | 401 without session; 403 as Citizen; 403 as Secretary |
| 564 | GET | `/api/v1/voice/balance` | auth |  | 401 without session |
| 565 | POST | `/api/v1/voice/packages/:id/buy` | auth | req.body | 401 without session |
| 566 | GET | `/api/v1/voice/purchases` | auth |  | 401 without session |
| 567 | GET | `/api/v1/voice/shop` | auth |  | 401 without session |
| 568 | POST | `/api/v1/voice/token-packs/:id/buy` | auth |  | 401 without session |
| 569 | GET | `/api/v1/waitlist` | optional | WaitlistCtrl.getStatus | NOT TESTED at runtime |
| 570 | POST | `/api/v1/waitlist` | auth | WaitlistCtrl.join | 401 without session |
| 571 | DELETE | `/api/v1/waitlist/:id` | auth | WaitlistCtrl.leave | 401 without session |
