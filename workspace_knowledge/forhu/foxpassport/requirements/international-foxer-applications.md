---
title: International Foxer applications — requirements investigation
status: draft
created: 2026-11-27
created_by: As3l
updated_by: []
---

# International Foxer applications: requirements investigation

Draft, investigation only, and no code was changed. A shareable copy for stakeholders is in a private Claude Doc (share it from the page's Share menu): https://claude.ai/artifact/BVGxnHh6mANXCLAbumTRbj

Code was read on 2026-11-27 at:

| Repository | Commit | Branch |
|---|---|---|
| API | `acd9041` | `fix/contact-number-ph-prefix`; already in `origin/staging`, and staging's later commits don't touch these files |
| Web | `c4060a6d` | — |
| Mobile | `6cd1654` | — |

**Correction (27 Nov 2026).** The mobile findings below come from an older local mobile copy (`6cd1654`). Mobile `origin/staging` (`7435010`) and `main` already include mobile PR #530 (issue #529):
- Neutral document names: "Police or background clearance", "Tax ID document", "Business registration or permit".
- Business registration is optional.
- The Venue form has a tax country picker. It sends `tinCountry`, has no 9-digit limit, and skips the tax document where `issuesTin` is false.

Provider and Event Foxer still have no country, and the contact number is still sent as typed. The current mobile state is in a separate doc: https://claude.ai/artifact/PNFZ8ujrnwwupKbwUiKxmE

Research scope, agreed with As3l:
- The Philippines.
- The 9 countries behind the display currencies in `api/src/modules/fx/fx.service.ts` (`SUPPORTED_CURRENCIES`): US, UK, Japan, Australia, Singapore, Canada, Hong Kong, South Korea, and France standing in for the euro.

## 1. Executive summary

FoxPassport accepts Foxer applications from any country, but asks everyone for the same five Philippine documents.
- A UK or Japanese applicant is asked for an NBI clearance and a BIR 2303 permit that don't exist in their country.
- Licences that the law does require are never asked for, even in the Philippines: fire safety for venues, food and security licences for providers.

**Findings**

- **One Philippine document set for everyone.**
  - Event, Venue and Provider Foxers all upload ID, NBI clearance, TIN ID, BIR 2303 and a selfie, whatever their country.
  - Only the TIN format and the Venue phone number adapt to the country.
  - Event Coordinators (`organizer`) already use country-neutral documents.
- **The rules live in the apps, not the server.**
  - Web and mobile each keep their own fixed lists, and the API doesn't enforce them for these three roles.
  - Each document is a database column, so adding one means changes in API, web, mobile and admin.
- **The country isn't reliable.**
  - Profiles store a free-text country that defaults to "Philippines".
  - Mobile never sends `tinCountry`.
  - There is no list of supported countries.
- **Admins see too little.** The review drawer hides business name, phone, address, TIN and country. Admins can flag documents, but can't send back a wrong field.
- **The real legal duties are different.**
  - Each of the 10 countries has its own business registration and tax ID.
  - Venue and provider licences depend on the activity (alcohol, food, security, live shows) and on the city.
  - In 6 of the 10, the platform itself must collect sellers' tax details.
  - We found no rule requiring a platform to collect a police clearance.

**First steps**

1. Decide which countries open, with legal review.
2. Enforce documents in the API, show admins every answer, and fix mobile's country handling.
3. Then move requirements into a per-country table on the server (section 7).

## 2. Current application flow

| Foxer type | Web form | Mobile form | Other way in |
|---|---|---|---|
| Event Foxer | `/creator-dashboard/apply` (`HostApplicationClient.tsx`) | Roles hub → `RoleWizardPage` | Admin grant, `PATCH /admin/users/:id/role-types` |
| Venue Foxer | `/venue-foxer/apply` (`MayorApplicationClient.tsx`) | Roles hub → `RoleWizardPage` | Admin grant |
| Provider Foxer | `/foxer/apply?type=provider` (`FoxerApplicationClient.tsx`) | Roles hub → `ProviderApplicationPage` | Admin grant |
| Event Coordinator | `/foxer/apply?type=organizer` (same component, second tab) | Toggle on the Provider screen | None (`role-assignment.service.ts` refuses `organizer`) |

Web entry is usually `/onboarding`, the role picker (`OnboardingClient.tsx`). Mobile entry is `/roles`, from Passport or Settings.

| | Event Foxer | Venue Foxer | Provider Foxer | Event Coordinator |
|---|---|---|---|---|
| Required details | Bio, base location | Business name, country, contact number, address, TIN | ≥1 specialty, country | Bio, years, work location |
| Optional details | Years, ≤3 categories, portfolio file and ≤5 links | Description, ≤3 categories | Business name, gear/service types, years, links, TIN, NBI number | ≤3 categories |
| Required documents (apps) | ID, NBI, TIN ID, BIR 2303, selfie | Same | Same | ID, background clearance, selfie |
| Reacts to country | No (free-text location) | TIN format, phone | TIN format | No |

Notes on the table:
- Experience over 30 years is a claim. It needs a CV, and the cap is 50.
- Mobile differences:
  - No `tinCountry`, and no country picker.
  - The phone is sent as typed.
  - NBI is image-only; web is PDF-only.
  - Rejected applications aren't shown.
  - The Provider form sends different fields (base, travel range, per-specialty photos).

```mermaid
flowchart LR
  A[Submit POST /role-requests/apply] --> P[pending]
  P -->|withdraw| W[withdrawn]
  P -->|admin approves| AP[approved: role added, payouts:onboard]
  P -->|admin rejects, reason optional| R[rejected: may reapply at once]
  P -->|admin flags documents| RV[revision_requested]
  RV -->|resubmit flagged docs only| P
  RV -->|withdraw| W
```

What happens around those transitions:
- **Submit:** no admin alert is sent.
- **Decisions:** the applicant gets an in-app notification plus a socket push; there is no email.
- **Editing:** typed fields can't be edited after submit, while pending or while in revision.
- **Who reviews:** only `admin` (`roles:manage`). `admin_secretary` can't.

## 3. Current technical implementation

### Endpoints

All in `api/src/modules/role-request/`; the routes are in `role-request.routes.ts`.

| Endpoint | Auth | Purpose |
|---|---|---|
| `POST /v1/role-requests/apply` | signed in | Submit. Files arrive as multer fields or as `*FileId` values from `POST /v1/files/upload-private` |
| `GET /v1/role-requests/my` | applicant | Own requests and statuses |
| `PATCH /v1/role-requests/:id/resubmit-documents` | applicant | Replace flagged documents only |
| `PATCH /v1/role-requests/:id/withdraw` | applicant | Withdraw while `pending` or `revision_requested` |
| `GET /v1/role-requests/list` | `roles:manage` | Admin queue. Private files are signed for 15 minutes (`private-files.ts`) |
| `PATCH /v1/role-requests/review/:id` | `roles:manage` | Approve, reject, or ask for revision |
| `GET /v1/locations/countries/:code/tin-formats` | public | TIN formats for one country |

### Models (`api/prisma/schema/identity.prisma`)

| Model | Country data | Document columns |
|---|---|---|
| `RoleRequest` | — | — (status, reviewer, `rejectionReason`, `flaggedDocuments`, `revisionNote`) |
| `VenueFoxerApplication` | `tinCountry String?` (null = PH); `tinNumber` required | `validId1FileId`, `nbiFileId`, `tinIdFileId`, `birPermitFileId`, `selfieFileId` |
| `ProviderFoxerApplication` | `tinCountry`, free-text `basedIn` + lat/lng | same five + `portfolioFileId` |
| `EventFoxerApplication` | free-text `location` | same five + `portfolioFileId` |
| `OrganizerApplication` | free-text `location` | `validId1FileId`, `backgroundClearanceFileId`, `selfieFileId`, `portfolioFileId` |
| `User` / `UserProfile` | `country String? @default("Philippines")`, `preferredCurrency @default("PHP")` | — |

Status values come from `RequestStatus` (`common.prisma`): `pending`, `approved`, `rejected`, `revision_requested`, `withdrawn`.

### Where the rules live

| Rule | Location | By country? |
|---|---|---|
| Required typed fields | `REQUIRED_APPLICATION_FIELDS`, `role-request.controller.ts`. Only Venue has real required fields; Event Foxer only defaults `specializations` | No |
| Required documents, Coordinator | `ORGANIZER_REQUIRED_DOCUMENTS`, same file | No |
| Required documents, Event, Venue, Provider | Only in the apps; **the API accepts none** | No |
| TIN format | `api/src/utils/tax-id-formats.ts`: 36 countries ([formats for all countries, researched](tax-id-formats-by-country.md)), `NO_TIN = {"AE"}`, fallback 4–20 characters, `DEFAULT_TIN_COUNTRY = "PH"`. `checkTin` is in the controller | Yes |
| Contact number, mobile-only | `api/src/utils/phone.ts`, `MOBILE_ONLY = new Set(["PH"])` | PH only |
| `issuesTin` | Returned by the endpoint only, never used in validation | — |
| Web documents | `app/src/features/role-application/components/KycDocumentSection.tsx` (`FOXER_KYC_DOCUMENTS`, `ORGANIZER_KYC_DOCUMENTS`) | No |
| Mobile documents | `KycDocument` in `mobile/lib/features/roles/domain/role_application.dart`; labels in `lib/l10n/app_en.arb` | No |
| Flaggable document keys | `DOCUMENT_FIELDS` in `AdminSubmissionsTable.tsx` and `ResubmitDocumentsClient.tsx`; must match the API's `DOCUMENT_FIELD_TO_DB_COLUMN` | No |

### Admin review

The review screen is `app/src/features/admin/components/AdminSubmissionsTable.tsx`.
- The `ApplicationData` interface covers only `bio`, `experience`, `claimedExperience`, `location`, the document files, `portfolioUrls` and the investor fields.
- The drawer therefore never shows a Venue's business name, phone, address, TIN or `tinCountry`, nor a Provider's specialties or NBI number.

### Countries and payouts

- `GET /locations/countries` returns every country in the `country-state-city` package. No enabled-country list exists anywhere in code, config or seed data.
- Stripe Connect accounts all use one country, `STRIPE_CONNECT_ACCOUNT_COUNTRY` (`api/src/config.ts`).
- `docs/PAYMENTS.md` gap 10 records that Stripe doesn't support accounts in the Philippines, and that cross-border payouts are unresolved.

## 4. International requirements research

Labels:
- **L**: legally required for that activity.
- **C**: commonly requested.
- **U**: unconfirmed, needs legal review.

Not legal advice. The sources are government pages wherever one was found; law-firm summaries are named as such.

These sources were opened and confirmed:
- GOV.UK digital platforms.
- Hong Kong IRD business registration.
- Ministère de la Culture licence.
- DTI BNRS FAQ.
- KPMG's summary of RR 16-2023. KPMG writes "BIR Form No. 2023", likely a typo for 2303. The RR text itself wasn't read.

The rest come from search results that point at official pages.

We found no rule, in any of the 10 countries, requiring a platform to collect a police clearance from sellers. The NBI clearance is a FoxPassport choice.

### Business registration, tax ID and platform duties

| Country | Business registration | Tax ID | What the platform must collect |
|---|---|---|---|
| Philippines | DTI business name ("not a licence to operate"), then a city business permit ([DTI BNRS FAQ](https://bnrs.dti.gov.ph/faq)) **L** | BIR Form 1901 → Certificate of Registration, Form 2303 ([summary](https://filipiknow.net/bir-form-2303/)) **L** | RR 16-2023: e-marketplaces must require the seller's COR before selling, and withhold 1% on ½ of gross remittances ([KPMG](https://kpmg.com/ph/en/insights/2024/01/special-intax-january-2024-issue-1-volume-1.html)). **L** for e-marketplaces; whether FoxPassport is one is **U** |
| United States | Varies by state and city ([SBA](https://www.sba.gov/business-guide/launch-your-business/apply-licenses-permits)) **L** | SSN/EIN via W-9 ([IRS](https://irs.gov/instructions/iw9)) **L** | 24% backup withholding without a TIN; 1099-K above $20,000 and 200 transactions ([IRS](https://irs.gov/newsroom/irs-issues-faqs-on-form-1099-k-threshold-under-the-one-big-beautiful-bill-dollar-limit-reverts-to-20000)) **L** |
| United Kingdom | Self Assessment above £1,000; Companies House for companies ([GOV.UK](https://www.gov.uk/become-sole-trader/register-sole-trader)) **L** | UTR; NI number **L** | From 1 Jan 2024: name, home address, date of birth, NI number; company number for entities ([GOV.UK](https://www.gov.uk/guidance/selling-goods-or-services-on-a-digital-platform)) **L** |
| France | Guichet unique (INPI) → SIREN/SIRET ([Service-Public](https://entreprendre.service-public.gouv.fr/vosdroits/F36746)) **L** | SIREN/SIRET, tax number **L** | DAC7: name, address, TIN, date of birth, VAT; business registration number for entities ([Vero](https://www.vero.fi/en/businesses-and-corporations/taxes-and-charges/annual-information-returns/dac7/due-diligence-obligations-for-platform-operators/)) **L** |
| Canada | CRA Business Number; provincial registration varies **L** | BN; GST/HST above $30,000 ([CRA](https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/when-register-charge)) **L** | Part XX reporting rules ([CRA](https://www.canada.ca/en/revenue-agency/programs/about-canada-revenue-agency-cra/compliance/reporting-rules-digital-platforms.html)) **L** |
| Australia | ABN; ASIC business name if trading under another name ([ABR](https://www.abr.gov.au/business-super-funds-charities/applying-other-registrations/applying-gst-payg-and-business-names)) **L** | ABN; GST at $75,000 **L** | Sharing Economy Reporting Regime ([ATO](https://www.ato.gov.au/businesses-and-organisations/preparing-lodging-and-paying/third-party-reporting/sharing-economy-reporting-regime)) **L** |
| Japan | 開業届 within 1 month; from 2026, by the tax-return deadline ([NTA](https://www.nta.go.jp/publication/pamph/koho/kurashi/pdf/23.pdf)) **L** | My Number or corporate number; invoice (T) number only for VAT-registered businesses ([NTA](https://www.nta.go.jp/taxes/shiraberu/zeimokubetsu/shohi/keigenzeiritsu/pdf/qa/01-04.pdf)) **C** | Not researched **U** |
| Singapore | ACRA BizFile+ → UEN ([ACRA](https://www.acra.gov.sg/how-to-guides/starting-sole-proprietorships)) **L** | UEN **L** | Not researched **U** |
| Hong Kong | IRD business registration within 1 month; "Neither is it a licence to trade" ([IRD](https://www.ird.gov.hk/eng/tax/bre_gen.htm)) **L** | BR number **L** | Not researched **U** |
| South Korea | 사업자등록 within 20 days; 통신판매업 신고 may apply ([summary](https://imweb.me/blog?idx=489)) **L** (primary text not read) | Business registration number **L** | Not researched **U** |

### Activity licences

| Country | Venue Foxer | Event Foxer | Provider Foxer |
|---|---|---|---|
| Philippines | BFP Fire Safety Inspection Certificate before business or occupancy permit, RA 9514 ([ADB](https://lpr.adb.org/resource/fire-code-philippines-2008-republic-act-no-9514)) **L** | City special permit for events, e.g. Quezon City BPLD ([QC](https://quezoncity.gov.ph/qcitizen-guides/how-to-apply-for-special-permits-in-qc/)) **L** | Catering: sanitary permit and food handlers' health certificates, PD 856 ([PD 856](https://lpr.adb.org/sites/default/files/2024-05/philippines-presidential-decree-no-856-s-1975.pdf)) **L**; security: PNP licence, RA 11917 ([RA 11917](https://legacy.senate.gov.ph/republic_acts/ra%2011917.pdf)) **L** |
| United States | Fire and occupancy by city **U** | NYC street event permits ([CECM](https://www.nyc.gov/site/cecm/permitting/permit-types.page)); NY SLA caterer's or one-day alcohol permits ([SLA](https://sla.ny.gov/other-permits)) **L** | NY security guard registration ([DOS](https://dos.ny.gov/become-security-guard)) **L** |
| United Kingdom | Premises licence (Licensing Act 2003) **L**; fire risk assessment by the responsible person ([GOV.UK](https://www.gov.uk/workplace-fire-safety-your-responsibilities)) **L** | Temporary Event Notice, ≥10 working days ahead, ≤168 hours ([legislation.gov.uk](https://www.legislation.gov.uk/ukpga/2003/17/part/5)) **L** | SIA door supervisor licence ([GOV.UK](https://gov.uk/guidance/find-out-if-you-need-an-sia-licence)) **L**; food business registration 28 days before trading ([FSA](https://www.food.gov.uk/register-a-food-business)) **L** |
| France | ERP opening authorisation after a safety commission; 5th category without lodging exempt ([Strasbourg](https://www.strasbourg.eu/fr/erp-autorisations-obligatoires)) **L** | Live-performance licence (main activity, or more than 6 shows a year; free; 5 years) ([Culture](https://www.culture.gouv.fr/catalogue-des-demarches-et-subventions/declaration-renouvellement/licence-d-entrepreneur-de-spectacles-vivants-premiere-demande-renouvellement)) **L**; temporary drinks stand: mayor's authorisation ([Service-Public](https://www.service-public.gouv.fr/associations/vosdroits/F24345)) **L** | CNAPS professional card ([CNAPS](https://www.cnaps.interieur.gouv.fr/content/download/5307/43924/file/Fiche%20pratique%20-%20La%20carte%20professionnelle%20Surveillance%20grands%20%C3%A9v%C3%A8nements.pdf)) **L** |
| Canada | Provincial and municipal **U** | Ontario Special Occasion Permit ([AGCO](https://www.agco.ca/en/alcohol/special-occasion-permits-risk-based-permitting)) **L** | Ontario security guard licence, PSISA ([Ontario](https://www.ontario.ca/page/requirements-security-guards-and-private-investigators)) **L** |
| Australia | NSW liquor licence **L** | NSW limited licence (special event), ≥28 days ahead; 2,000+ people use another route ([NSW](https://www.nsw.gov.au/business-and-economy/liquor-and-gaming/liquor-licensing/licence-types/limited)) **L** | NSW security licence 1A for crowd control ([NSW Police](https://www.police.nsw.gov.au/online_services/sled/security_licences)) **L** |
| Japan | 興行場法 permit from the health centre ([Nagoya](https://www.city.nagoya.jp/kurashi/category/24-2-12-28-1-0-0-0-0-0.html)) **L**; late-night entertainment with alcohol: Public Safety Commission permit ([MPD](https://www.keishicho.metro.tokyo.lg.jp/tetsuzuki/fuzoku/kyoka_shinsei.html)) **L** | Temporary food permit at events, local health centre ([Nagano](https://www.pref.nagano.lg.jp/shokusei/kenko/shokuhin/shokuhin/shokuhin/rotenrinji.html)) **L** | 警備業 recognition by the Public Safety Commission ([MPD](https://www.keishicho.metro.tokyo.lg.jp/tetsuzuki/keibi/k_keibi/shinsei.html)) **L** |
| Singapore | Public Entertainment Licence and liquor licence, Police ([SPF](https://police.gov.sg/e-Services/Police-Licences/Public-Entertainment-Licence)) **L** | Class 5 temporary liquor licence, ≤30 days ([GoBusiness](https://www.gobusiness.gov.sg/browse-all-licences/Singapore-Police-Force-(SPF)/Class-5---Temporary-Liquor-Licence)) **L**; SCDF permit for temporary structures **L** | Security Officer licence, PSIA 2007 ([SPF](https://www.police.gov.sg/e-services/apply-for-security-officer-licence)) **L** |
| Hong Kong | Place of Public Entertainment licence, Cap. 172 ([FSD](https://hkfsd.gov.hk/eng/fire_protection/licensing/premise_pe.html)) **L** | Temporary PPE licence; a temporary liquor licence quotes its number ([HKPF form](https://www.police.gov.hk/info/doc/licensing/general/sc/gls_appform_sc.pdf)) **L** | Temporary Food Factory Licence, ≤7 days ([gov.hk](https://www.info.gov.hk/gia/general/202510/27/P2025102700303.htm)) **L**; security permit **U** |
| South Korea | 공연장 registration and a yearly disaster plan ([MCST guide](https://www.stagesafety.or.kr/resource/venue/file/bo05.pdf)) **L** | Disaster plan for outdoor performances with 1,000+ people **L** | 식품위생법 제37조 food business report ([Easylaw](https://easylaw.go.kr/CSP/CsmMain.laf?csmSeq=839)) **L**; security business permit **U** |

The same pattern holds everywhere:
- **Venue licences** follow what happens inside the venue.
- **Provider licences** follow the trade. Only catering, security and alcohol service need one in every country checked; a DJ or photographer needs only business and tax registration.

## 5. Comparison and missing requirements

| Foxer type | Current FoxPassport requirements | Country-specific requirements | Missing or wrong |
|---|---|---|---|
| Event Foxer | ID, NBI, TIN ID, BIR 2303, selfie; no tax ID number, country or business details | Business registration and tax ID; per-event, per-city permits; temporary alcohol licences; FR live-performance licence | No registration number, tax ID or country captured; NBI and BIR meaningless outside PH; no place for a live-performance licence or per-event permits |
| Venue Foxer | Name, phone, address, TIN + tax country, same 5 documents | Registration plus premises licences following use: FSIC (PH), premises licence and fire risk assessment (UK), ERP authorisation (FR), PEL (SG, HK), 興行場 (JP), 공연장 (KR) | No fire/occupancy, liquor or entertainment licence anywhere, even PH; TIN required even where none is issued (AE); free-text address with no link to the venue's own country |
| Provider Foxer | ≥1 specialty, optional TIN + country, same 5 documents | Licences only for regulated trades: catering, security, alcohol service | No licence check for caterers or security; low-risk providers face the full PH set; TIN optional but TIN ID and BIR uploads required |
| Event Coordinator | ID, background clearance, selfie | Personal vetting is FoxPassport's choice | Country-neutral already; the model for the others |

**Too restrictive:**
- Non-PH applicants can't honestly fill the NBI, TIN ID and BIR slots.
- Mobile reads numbers without a `+code` as Philippine.
- Mobile treats every TIN as a 9-digit PH TIN.

**Insufficient:** the licences that carry legal weight for venues, catering and security are never asked for.

**Platform tax duties:**
- These need DOB, home address, tax ID and company number for the UK, EU, Canada and Australia; a W-9 TIN in the US; and the COR in the PH.
- None of this is stored as data, apart from Venue/Provider `tinNumber`.

**Unenforced:** the API accepts Event, Venue and Provider applications with no documents.

## 6. Technical gaps

| # | Limit | Evidence | Effect |
|---|---|---|---|
| 1 | Document requirements hardcoded per app, not enforced by the API | `FOXER_KYC_DOCUMENTS` (web), `KycDocument` (mobile); only `ORGANIZER_REQUIRED_DOCUMENTS` on the server | Three releases per change; a modified client can skip documents |
| 2 | One column per document | `nbiFileId`, `tinIdFileId`, `birPermitFileId`… in `identity.prisma` | Every new document type needs a migration and four code changes |
| 3 | No reliable country | `User.country` free text, default "Philippines"; Event/Coordinator `location` string; only `tinCountry` is ISO, and mobile never sends it | Requirements can't be chosen by country |
| 4 | Country logic is format-only | `tax-id-formats.ts`, `MOBILE_ONLY` | The required set doesn't change by country (e.g. AE TIN) |
| 5 | No supported-country list | `GET /locations/countries` returns everything | Applications open where there are no rules, payouts or legal review |
| 6 | Admins can't see most answers | `ApplicationData` in `AdminSubmissionsTable.tsx` | Can't compare a TIN with its document or see the applicant's country |
| 7 | Only documents can be sent back | `flaggedDocuments`, `resubmit-documents` | Wrong typed fields mean withdraw and reapply |
| 8 | No expiry dates | No `expiresAt` | Expiring licences (SIA 3 years, CNAPS 5, French live-performance licence 5, PH sanitary permit yearly) can't be tracked |
| 9 | No platform tax data | No DOB, home address, company number or W-9 status | Reporting rules and US backup withholding can't be met from our own data |
| 10 | Payouts tied to one country | `STRIPE_CONNECT_ACCOUNT_COUNTRY`; `docs/PAYMENTS.md` gap 10 | Approved overseas Foxers may not be payable; Stripe's own KYC may overlap with ours |

**Smaller issues** (recorded, not proposed for fixing here):
- **Orphan uploads.** `apply` stores files in S3 before the max-3 specializations, NBI number and Organizer checks run, so a refused application leaves files behind.
- **Calls outside the transaction.** In the review service, repository calls inside `prisma.$transaction` use the global `prisma`, not `tx`.
- **NBI file type mismatch.** Mobile takes an image only; web takes a PDF only.
- **Provider payloads differ.** Mobile sends `basedIn`, `travelRange` and `specialtyDetails`; web sends `assetTypes`, `serviceTypes`, `tinNumber` and `nbiClearanceIdNumber`.
- **No admin alert on submit.**
- **`DOCUMENT_FIELDS` is duplicated in two web files.**

**Reusable:**
- The `tax-id-formats.ts` + `/locations/countries/:code/tin-formats` pattern of per-country rules served to both apps.
- The Coordinator's neutral documents.
- The flag-and-resubmit flow.

## 7. Recommendations (proposed, not built)

Proposed model, in three layers chosen by the applicant's country and Foxer type:

1. **Identity**, for every applicant in every country, and a FoxPassport choice.
   - A government ID and a selfie, named generically.
   - A background check only where FoxPassport decides one is needed.
   - Payout identity may rely on Stripe Connect.
2. **Business and tax**, by the business's country, and mostly legal.
   - Registration and tax ID: DTI/SEC + BIR 2303 (PH), UTR or company number (UK), SIRET (FR), EIN/W-9 (US), ABN (AU), BN (CA).
   - Date of birth and home address where platform reporting applies.
3. **Activity licences**, by country and activity, and legal. **This layer is missing today.**
   - Venue: fire or occupancy certificate, plus liquor and entertainment licences if offered.
   - Provider: a catering food permit, or a security licence.
   - Event Foxer: permits attached per event.

**Quick fixes (no new model):**

1. Enforce required documents in the API, as `ORGANIZER_REQUIRED_DOCUMENTS` does.
2. Outside PH, keep the slots but use neutral names: "Police or background clearance", "Tax ID document", "Business registration certificate".
3. Mobile: send `tinCountry` and E.164, and add a country picker matching `CountryField`.
4. Respect `issuesTin` when the TIN is required.
5. Show every answer and the country in the admin drawer.
6. Show the rejection reason to applicants on web and mobile, and make it required.

**Structural:**

1. **A server-side requirement table** keyed by country × role type × optional activity or specialty.
   - Each row holds the documents and fields required, their labels, accepted types and whether an expiry is needed.
   - It is served like `tin-formats`, with a fallback row for unreviewed countries.
2. **Documents as rows**: an `ApplicationDocument` with type, file, issuing country, number, expiry and review status.
3. **An ISO country on every application**, defaulting from the profile. For a venue, it should match the venue address.
4. **An enabled-country list.** Open only where there is a reviewed requirement set and a payout route; elsewhere, a waitlist.
5. **Field-level revision requests**, plus asking for documents the form didn't include.
6. **A platform tax profile** (DOB, home address, tax ID, company number) where reporting rules apply. Check what Stripe Connect already collects first.
7. **Legal sign-off per country** before its requirement set goes live.

## 8. Priority and impact

Effort: S is days, M is 1–2 weeks, L is several weeks across all repos. These are estimates.

| Priority | Item | Why | Effort | Repos |
|---|---|---|---|---|
| P0 | Decide open countries; legal review of PH requirements | Every later item depends on it | Decision | — |
| P0 | Enforce required documents in the API | Clients can submit with no documents | S | API |
| P0 | Admin drawer shows every answer and the country | Admins approve blind | S | Web |
| P0 | Mobile sends `tinCountry` and E.164, with a country picker | Every mobile applicant is treated as PH | S–M | Mobile |
| P0 | Show the rejection reason, and make it required | Applicants can't fix what they can't see | S | API, web, mobile |
| P1 | Neutral document names outside PH; respect `issuesTin` | Removes impossible demands | S–M | API, web, mobile |
| P1 | Requirement table, documents as rows, ISO country | Per-country requirements without releases or migrations | L | All |
| P1 | High-risk activity licences (venue fire and liquor, provider catering and security) | Legal weight; missing even in PH | M after the table | All |
| P2 | Field-level revision requests | No withdraw-and-reapply for typos | M | API, web, mobile |
| P2 | Platform tax profile | UK/EU/CA/AU reporting, US W-9, PH e-marketplace rule | M–L | API, web, mobile |
| P2 | Expiry dates and renewal reminders | Licences expire | M | API, web |
| P2 | Per-event permits | Permits are per event and per city | M | API, web, mobile |

**Open questions for the owner:**

- [ ] Which countries open first?
- [ ] Is FoxPassport an e-marketplace operator under BIR RR 16-2023? If so, collecting the COR and withholding 1% are legal duties.
- [ ] Keep the NBI clearance for PH applicants as a FoxPassport choice?
- [ ] Do the UK, EU, Canadian or Australian platform reporting rules apply, given where FoxPassport is established and where sellers live?
- [ ] How are overseas Foxers paid (`docs/PAYMENTS.md` gap 10)?
