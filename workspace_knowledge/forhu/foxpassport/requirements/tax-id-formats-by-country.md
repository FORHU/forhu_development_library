---
title: Tax ID formats by country
status: draft
created: 2026-11-27
created_by: As3l
updated_by: []
---

# Tax ID formats by country

This covers every country in `Countries_Tax_Authorities_with_Initials_v2.pdf`, for individuals and for businesses. It is a research input for widening `api/src/utils/tax-id-formats.ts` (36 countries today, plus the UAE as no-TIN; every other country falls back to "4–20 characters"). No code was changed.

Not legal advice. **No row is verified against an official source yet**, so none is ready to enforce without a check.

## 1. How to read this

**Mask notation** is the one `tax-id-formats.ts` uses (react-imask):
- `0` is a digit and `a` a letter (A–Z).
- `*` is a letter or digit; it gets a `rule` to narrow it.
- Any other character (`-`, `.`, `/`, space, brackets) is a separator. The check treats it as optional.
- A fixed prefix such as `DE` or `CHE` can't be written in the mask, so it is written as `aa`/`aaa` plus a `rule`.
- `rule` runs on the compact value, with separators removed.

**Examples** are made up from the documented structure. None is a real person's or company's number. They don't pass check digits.

**Source** (column "Src"):

| Tag | Meaning | Status |
|---|---|---|
| **API** | Already in `tax-id-formats.ts`, taken from the CRS "TIN or functional equivalent" reference | Same as the API |
| **W** | Read on 2026-11-27 in Wikipedia's [VAT identification number](https://en.wikipedia.org/wiki/VAT_identification_number) or [National identification number](https://en.wikipedia.org/wiki/National_identification_number) | Pending (secondary) |
| **U** | From general knowledge; no source opened in this research | Pending (unconfirmed) |
| **—** | No format found | Pending |

**Why nothing is "Verified".** The authoritative source is the OECD's per-country TIN sheets ("TIN on a page", AEOI portal). It refused automated access (HTTP 403), and the EU's TIN-on-the-Web didn't serve its structure documents. Opening those sheets in a browser is the next step to verify a row (section 5).

"No TIN" means the country issues no personal tax number, usually because there is no personal income tax. It is still listed when businesses get a number.

## 2. Countries with a named tax authority

| Country | ISO | Authority | Individual | Business | Src |
|---|---|---|---|---|---|
| Afghanistan | AF | ARD | TIN `0000000000` e.g. `1234567890` | Same TIN | U |
| Albania | AL | GDT | Personal number (NID) `a00000000a` e.g. `J12345678A` | NUIS/NIPT `a00000000a` e.g. `K12345678L` rule `/^[J-M]\d{8}[A-Z]$/` | W |
| Algeria | DZ | DGT | NIF `000000000000000` e.g. `123456789012345` | Same NIF (15 digits) | U |
| American Samoa | AS | ITO | US SSN `000-00-0000` e.g. `123-45-6789` | US EIN `00-0000000` e.g. `12-3456789` | U |
| Andorra | AD | MEF | NRT `a-000000-a` e.g. `F-123456-Z` rule `/^[EF]\d{6}[A-Z]$/` | NRT `a-000000-a` e.g. `L-123456-Z` rule `/^[ACDGLOPU]\d{6}[A-Z]$/` | U |
| Angola | AO | FM | NIF = ID card (BI) number `000000000aa000` e.g. `001234567LA012` | NIF `0000000000` e.g. `5000123456` | U |
| Anguilla | AI | IR | No TIN (no income tax) | Not found | U |
| Antigua and Barbuda | AG | IR | Not found | Not found | — |
| Argentina | AR | TCSS (AFIP/ARCA) | CUIL/CUIT `00-00000000-0` e.g. `20-12345678-9` rule `/^(20\|23\|24\|27)\d{9}$/` | CUIT `00-00000000-0` e.g. `30-12345678-9` rule `/^(30\|33\|34)\d{9}$/` | W |
| Armenia | AM | TS | Public service number `0000000000` e.g. `1234567890` | TIN `00000000` e.g. `12345678` | U |
| Aruba | AW | DT | Persoonsnummer; format not found | Not found | — |
| Australia | AU | ATO | TFN `000 000 000` e.g. `123 456 782` (8 or 9 digits) | ABN `00 000 000 000` e.g. `12 345 678 901` | W (ABN), U (TFN) |
| Austria | AT | FMF | Steuernummer `00-000/0000` e.g. `12-345/6789` | Same Steuernummer; VAT UID `aaa00000000` e.g. `ATU12345678` rule `/^ATU\d{8}$/` | W (UID), U |
| Azerbaijan | AZ | MTRA | VÖEN `0000000000` e.g. `1234567890` | Same VÖEN | U |
| Bahamas | BS | MF | No TIN (no income tax) | VAT TIN; format not found | U |
| Bahrain | BH | MF | No TIN (no income tax); CPR `000000000` e.g. `850112345` | VAT account no. `000000000000000` e.g. `200012345600003` | W (CPR), U |
| Bangladesh | BD | NBR | In API: TIN/NID 10, eTIN 12, NID 13/17 digits | eTIN `000-000-000-000` e.g. `000-123-456-001` | API |
| Barbados | BB | BRA | TIN `0000000000000` e.g. `1000123456789` | Same TIN (13 digits) | U |
| Belarus | BY | MTR | UNP `000000000` e.g. `123456789` (individual entrepreneurs) | UNP `000000000` e.g. `123456789` | W |
| Belgium | BE | FPSF | National Register No. `00.00.00-000.00` e.g. `85.01.15-123.45` | Enterprise no. `0000.000.000` e.g. `0123.456.789` rule `/^[01]\d{9}$/` | W |
| Belize | BZ | ITD | TIN `000000` e.g. `123456` | Same TIN (6 digits) | W |
| Bermuda | BM | OTC | No TIN (no income tax) | Not found | U |
| Bhutan | BT | DRC | Citizenship ID (CID) `00000000000` e.g. `11234567890` | TPN; format not found | U |
| Bolivia | BO | NSIR | ID (CI) number; length varies, no mask | NIT; Wikipedia gives 7 digits, but NITs up to 12 digits circulate; no mask | W, U |
| Bonaire, Sint Eustatius and Saba | BQ | TCA | CRIB `000000000` e.g. `123456789` | Same CRIB | U |
| Bosnia and Herzegovina | BA | FMF | JMBG `0000000000000` e.g. `0101990171234` | JIB `0000000000000` e.g. `4200000000001` (12 digits for VAT) | W |
| Botswana | BW | BURS | Not found | Not found | — |
| Brazil | BR | DFRB | CPF `000.000.000-00` e.g. `123.456.789-09` (API mask differs, section 4) | CNPJ `00.000.000/0000-00` e.g. `12.345.678/0001-95` | W, API |
| Brunei Darussalam | BN | MF | No TIN (no personal income tax) | Tax reference no.; format not found | U |
| Bulgaria | BG | NRA | EGN `0000000000` e.g. `8501154321` | UIC (EIK) `000000000` e.g. `123456789` (branches 13 digits) | W |
| Burkina Faso | BF | DGT | IFU `00000000a` e.g. `00012345X` | Same IFU | U |
| Burundi | BI | BR (OBR) | NIF `0000000000` e.g. `4000123456` | Same NIF | U |
| Cambodia | KH | GDT | TIN `a000-000000000` e.g. `K001-123456789` | Same TIN | U |
| Cameroon | CM | DGT | NIU `a000000000000a` e.g. `P012345678901A` rule `/^P\d{12}[A-Z]$/` | NIU `a000000000000a` e.g. `M012345678901A` rule `/^M\d{12}[A-Z]$/` | U |
| Canada | CA | CRA | SIN `000-000-000` e.g. `123-456-782` (API mask differs, section 4) | BN `000000000` e.g. `123456789`; program account `000000000 aa 0000` e.g. `123456789 RT 0001` | W (BN), API |
| Cape Verde | CV | MF | NIF `000000000` e.g. `123456789` | Same NIF | U |
| Cayman Islands | KY | TIA | No TIN (no direct taxes) | Not found | U |
| Chile | CL | SII | RUN/RUT `00.000.000-*` e.g. `12.345.678-K` rule `/^\d{8}[\dK]$/`, or `0.000.000-*` e.g. `9.876.543-2` rule `/^\d{7}[\dK]$/` | RUT `00.000.000-*` e.g. `76.123.456-7` rule `/^\d{8}[\dK]$/` | W |
| China | CN | SAT | In API: resident ID 18 chars; local tax no. | USCC `******************` e.g. `91110000123456789X` rule `/^[0-9A-HJ-NPQRTUWXY]{2}\d{6}[0-9A-HJ-NPQRTUWXY]{10}$/` | API, W |
| Colombia | CO | DIAN | Cédula `0000000000` e.g. `1012345678` (6–10 digits) | NIT `000.000.000-0` e.g. `900.123.456-7` | W, U |
| Comoros | KM | CC | Not found | Not found | — |
| Congo (Democratic Republic of the) | CD | DGI | NIF `a0000000a` e.g. `A0712345B` | Same NIF | U |
| Cook Islands | CK | CIMF | Not found | Not found | — |
| Costa Rica | CR | MH | Cédula física `000000000` e.g. `112340567` | Cédula jurídica `0-000-000000` e.g. `3-101-123456` | W |
| Cote d'Ivoire | CI | DGT | NCC `0000000a` e.g. `1234567A` | Same NCC | U |
| Croatia | HR | MFTA | OIB `00000000000` e.g. `12345678901` | Same OIB | W |
| Cuba | CU | NBTA | Carné de identidad `00000000000` e.g. `85011512345` | NIT; format not found | U |
| Curaçao | CW | MVF | CRIB `000000000` e.g. `123456789` | Same CRIB | U |
| Cyprus | CY | MF (Tax Dept) | TIC `00000000a` e.g. `12345678L` | Same TIC | W |
| Czech Republic | CZ | MF | Rodné číslo `000000/0000` e.g. `850115/1234` (9 digits before 1954) | IČO `00000000` e.g. `12345678`; DIČ is CZ + 8–10 digits | W |
| Denmark | DK | DTCA | In API: CPR `000000-0000` | CVR `00000000` e.g. `12345678` | API, W |
| Dominica | DM | IRD | Not found | Not found | — |
| Dominican Republic | DO | DGII | Cédula `000-0000000-0` e.g. `001-1234567-8` | RNC `0-00-00000-0` e.g. `1-30-12345-6` rule `/^[145]\d{8}$/` | W |
| Ecuador | EC | SRI | Cédula `0000000000` e.g. `1712345678` | RUC `0000000000000` e.g. `1712345678001` | W (RUC), U |
| Egypt | EG | ITA | Tax registration no. `000-000-000` e.g. `123-456-789` | Same | U |
| El Salvador | SV | MF | DUI `00000000-0` e.g. `01234567-8` (used as NIT since 2021) | NIT `0000-000000-000-0` e.g. `0614-010190-101-2` | W, U |
| Estonia | EE | TCB | Isikukood `00000000000` e.g. `38501150123` | Registry code `00000000` e.g. `12345678` | W |
| Ethiopia | ET | ERCA | TIN `0000000000` e.g. `0012345678` | Same TIN | U |
| Falkland Islands (Malvinas) | FK | GTO | Not found | Not found | — |
| Faroe Islands | FO | TAKS | P-tal `000000-000` e.g. `150185-123` | V-tal `000000` e.g. `123456` | U |
| Fiji | FJ | FRCS | In API: TIN `00-00000-0-0` | Same TIN | API |
| Finland | FI | FTA | In API: henkilötunnus | Y-tunnus `0000000-0` e.g. `1234567-8` | API, W |
| France | FR | DGPF | In API: SPI/NIF 13 digits | SIREN `000 000 000` e.g. `123 456 789`; SIRET `000 000 000 00000` e.g. `123 456 789 00012` | API, W, U |
| French Polynesia | PF | DICP | N° TAHITI; format not found | Not found | — |
| Gabon | GA | DGI | Not found | Not found | — |
| Gambia | GM | GRA | Not found | Not found | — |
| Georgia | GE | DR | Personal number `00000000000` e.g. `01012345678` | Company ID `000000000` e.g. `123456789` | W, U |
| Germany | DE | FMF | In API: IdNr 11 digits (and 10/13-digit Steuernummer) | Steuernummer 10–13 digits, state-specific; VAT `aa000000000` e.g. `DE123456789` rule `/^DE\d{9}$/` | API, W |
| Ghana | GH | GRA | Ghana Card PIN `aaa-000000000-0` e.g. `GHA-123456789-0` rule `/^GHA\d{10}$/` | TIN `a0000000000` e.g. `C0001234567` rule `/^[CGQV]\d{10}$/` | U |
| Gibraltar | GI | ITO | Not found | Not found | — |
| Greece | GR | MF (AADE) | In API: AFM 9 digits | Same AFM; VAT uses prefix EL | API, W |
| Greenland | GL | TA | CPR `000000-0000` e.g. `150185-1234` | CVR `00000000` e.g. `12345678` | U |
| Grenada | GD | IRD | Not found | Not found | — |
| Guam | GU | GDRT | US SSN `000-00-0000` e.g. `123-45-6789` | US EIN `00-0000000` e.g. `12-3456789` | U |
| Guatemala | GT | TAG (SAT) | NIT `0000000-*` e.g. `1234567-K` rule `/^\d{7}[\dK]$/` (length varies) | Same NIT | W |
| Guernsey | GG | ITA | Not found | Not found | — |
| Guyana | GY | GRA | TIN `000000000` e.g. `123456789` | Same TIN | U |
| Haiti | HT | DGI | NIF `000-000-000-0` e.g. `001-234-567-8` | Same NIF | U |
| Honduras | HN | SF (SAR) | RTN `00000000000000` e.g. `08011985123456` | Same RTN (14 digits) | U |
| Hong Kong | HK | IRD | In API: HKID | BR number `00000000` e.g. `12345678` | API, U |
| Hungary | HU | NAV | Adóazonosító jel `0000000000` e.g. `8123456789` rule `/^8\d{9}$/` | Adószám `00000000-0-00` e.g. `12345678-2-41`; VAT is HU + first 8 digits | W, U |
| Iceland | IS | DIR | Kennitala `000000-0000` e.g. `150185-1239` | Kennitala `000000-0000` e.g. `550185-1239` (day + 40); VSK 5–6 digits | W |
| India | IN | IRS (Income Tax Dept) | In API: PAN, Aadhaar | PAN `aaaaa0000a` e.g. `AAACA1234B` rule `/^[A-Z]{3}[ABCFGHJLPT][A-Z]\d{4}[A-Z]$/`; GSTIN `00aaaaa0000a***` e.g. `27AAACA1234B1Z5` rule `/^\d{2}[A-Z]{5}\d{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/` | API, W, U |
| Indonesia | ID | DGT | In API: NPWP 15, NPWP/NIK 16 digits | NPWP 16 digits (since 2024) | API, W |
| Iran (Islamic Republic of) | IR | MEAF | National ID `000-000000-0` e.g. `001-234567-8` | National ID of legal entity `00000000000` e.g. `10101234567` | W, U |
| Iraq | IQ | GCT | Not found | Not found | — |
| Ireland | IE | ORC | In API: PPSN | TRN `0000000a` e.g. `1234567T` or `0000000aa` e.g. `1234567FA` | API, W |
| Isle of Man | IM | T | Not found | VAT uses UK GB format | W (VAT) |
| Israel | IL | ITA | Mispar Zehut `000000000` e.g. `012345678` | Company no. `000000000` e.g. `512345678` rule `/^5\d{8}$/` | W |
| Italy | IT | IAR | In API: codice fiscale | Partita IVA `00000000000` e.g. `12345678901` | API, W |
| Jamaica | JM | JTA | TRN `000-000-000` e.g. `123-456-789` | Same TRN | U |
| Japan | JP | NTA | In API: My Number 12 digits | Corporate Number `0000000000000` e.g. `1234567890123` | API, W |
| Jersey | JE | JC (Revenue Jersey) | Not found | Not found | — |
| Jordan | JO | ISTD | National number `0000000000` e.g. `9851012345` | Not found | U |
| Kazakhstan | KZ | SRC | IIN `000000000000` e.g. `850115123456` | BIN `000000000000` e.g. `120340012345` | W |
| Kenya | KE | KRA | KRA PIN `a000000000a` e.g. `A012345678Z` rule `/^A\d{9}[A-Z]$/` | KRA PIN `a000000000a` e.g. `P051234567Z` rule `/^P\d{9}[A-Z]$/` | U |
| Kiribati | KI | TD | Not found | Not found | — |
| South Korea | KR | NTS | In API: RRN `000000-0000000` | Business reg. no. `000-00-00000` e.g. `123-45-67890` | API, U |
| Kyrgyzstan | KG | STS | INN `00000000000000` e.g. `21501198512345` rule `/^[12]\d{13}$/` | INN `00000000000000` e.g. `02501200012345` rule `/^0\d{13}$/` | U |
| Laos | LA | TD | Not found | Not found | — |
| Latvia | LV | SRS | Personas kods `000000-00000` e.g. `150185-12345` | Reg. no. `00000000000` e.g. `40001234567` | W |
| Lebanon | LB | MF | Not found | Not found | — |
| Lesotho | LS | LRA | Not found | Not found | — |
| Liberia | LR | LRA | Not found | Not found | — |
| Libya | LY | IRS (Tax Authority) | Not found | Not found | — |
| Liechtenstein | LI | FAPL | Not found | Not found | — |
| Lithuania | LT | STI | Asmens kodas `00000000000` e.g. `38501151234` | Company code `000000000` e.g. `123456789`; VAT LT + 9 or 12 | W, U |
| Luxembourg | LU | MF | Matricule `0000000000000` e.g. `1985011512345` | Matricule `00000000000` e.g. `19992212345`; VAT LU + 8 | W, U |
| Macao | MO | FSB | Resident ID `0000000(0)` e.g. `1234567(8)` | Taxpayer no. `00000000` e.g. `12345678` | W, U |
| Macedonia (North) | MK | PRO | EMBG `0000000000000` e.g. `1501985450012` | EDB `0000000000000` e.g. `4030001234567` (VAT adds MK) | W |
| Madagascar | MG | GDT | NIF `0000000000` e.g. `1234567890` | Same NIF | U |
| Malawi | MW | MRA | TPIN `00000000` e.g. `12345678` | Same TPIN | U |
| Malaysia | MY | IRBM | In API: SG/OG/IG TIN, NRIC | TIN `a0000000000` e.g. `C1234567890` rule `/^C\d{10}$/` | API, U |
| Maldives | MV | IRA (MIRA) | TIN `0000000` e.g. `1012345` | Same TIN | U |
| Malta | MT | MF | In API: ID card number | VAT `aa00000000` e.g. `MT12345678` rule `/^MT\d{8}$/` | API, W |
| Marshall Islands | MH | MF | Not found | Not found | — |
| Mauritius | MU | MRA | TAN `00000000` e.g. `12345678` | BRN `a00000000` e.g. `C12345678` | U |
| Mexico | MX | SAT | RFC `aaaa000000***` e.g. `GOMA850115AB1` rule `/^[A-Z]{4}\d{6}[A-Z0-9]{3}$/` | RFC `aaa000000***` e.g. `ABC850115XY9` rule `/^[A-Z]{3}\d{6}[A-Z0-9]{3}$/` (RFCs can hold `&` or `Ñ`, which the mask can't type) | W |
| Micronesia (Federated States of) | FM | DFA | Not found | Not found | — |
| Moldova (Republic of) | MD | STARM | IDNP `0000000000000` e.g. `2001234567890` | IDNO `0000000000000` e.g. `1001234567890` | W, U |
| Monaco | MC | DFS | No TIN for most residents (no personal income tax) | Not found; VAT uses French FR format | W (VAT), U |
| Mongolia | MN | GDT | Register no.: 2 Cyrillic letters + 8 digits (no mask) | Company register no. `0000000` e.g. `1234567` | U |
| Montenegro | ME | DPR | JMBG `0000000000000` e.g. `1501985210012` | PIB `00000000` e.g. `02123456` | W, U |
| Morocco | MA | GTD | IF `00000000` e.g. `12345678` | ICE `000000000000000` e.g. `001234567000089` | U |
| Mozambique | MZ | ATM | NUIT `000000000` e.g. `123456789` | Same NUIT | U |
| Myanmar | MM | IRD | Not found | Not found | — |
| Namibia | NA | IRD (NamRA) | Not found | Not found | — |
| Nepal | NP | IRD | In API: PAN 9 digits, NID 11 digits | PAN `000000000` e.g. `123456789` | API |
| Netherlands | NL | TCA | In API: BSN | RSIN `000000000` e.g. `123456789`; VAT `aa000000000a00` e.g. `NL123456789B01` rule `/^NL\d{9}B\d{2}$/` | API, W |
| New Caledonia | NC | DTS | RIDET `0000000.000` e.g. `1234567.001` | Same RIDET | U |
| New Zealand | NZ | IRD | In API: IRD number 8–9 digits | Same IRD number | API, W |
| Nicaragua | NI | GDR | Cédula/RUC `000-000000-0000a` e.g. `001-150185-0001A` | RUC `a0000000000000` e.g. `J0310000012345` | W, U |
| Nigeria | NG | FIRS | NIN `00000000000` e.g. `12345678901` | TIN `00000000-0000` e.g. `12345678-0001` | W |
| Norway | NO | TA | Fødselsnummer `00000000000` e.g. `15018512345` | Org. no. `000 000 000` e.g. `123 456 789` | W |
| Oman | OM | SGT (Tax Authority) | No TIN (no personal income tax) | Not found | U |
| Pakistan | PK | FBR | In API: CNIC | NTN `0000000-0` e.g. `1234567-8` | API, U |
| Palau | PW | BR | Not found | Not found | — |
| Papua New Guinea | PG | IRC | TIN `000000000` e.g. `123456789` | Same TIN | U |
| Paraguay | PY | MT (DNIT) | RUC `000000-0` e.g. `123456-7` or `0000000-0` e.g. `1234567-8` (CI + check digit) | RUC `00000000-0` e.g. `80012345-6` | W |
| Peru | PE | SUNAT | DNI `00000000` e.g. `12345678` | RUC `00000000000` e.g. `20123456789` rule `/^(10\|15\|17\|20)\d{9}$/` | W |
| Philippines | PH | BIR | In API: TIN 9 or 12 digits | TIN `000-000-000-000` e.g. `123-456-789-000` (last 3 = branch) | API, W |
| Poland | PL | TA | PESEL `00000000000` e.g. `85011512345` | NIP `000-000-00-00` e.g. `123-456-32-18` | W |
| Portugal | PT | TCA | NIF `000000000` e.g. `123456789` rule `/^[123]\d{8}$/` | NIPC `000000000` e.g. `501234567` rule `/^[5689]\d{8}$/` | W |
| Puerto Rico | PR | TDCPR | US SSN `000-00-0000` e.g. `123-45-6789` | US EIN `00-0000000` e.g. `12-3456789` | U |
| Qatar | QA | GTA | No TIN (no personal income tax); QID `00000000000` e.g. `28563412345` | Not found | U |
| Romania | RO | ANAF | CNP `0000000000000` e.g. `1850115123456` | CUI/CIF, 2–10 digits (no mask) | W |
| Russia | RU | FTS | INN `000000000000` e.g. `771234567890` | INN `0000000000` e.g. `7712345678` | W |
| Rwanda | RW | RRA | TIN `000000000` e.g. `123456789` | Same TIN | U |
| Saint Kitts and Nevis | KN | IRD | Not found | Not found | — |
| Saint Lucia | LC | IRD | Not found | Not found | — |
| Saint Vincent and the Grenadines | VC | IR | Not found | Not found | — |
| Samoa | WS | MR | Not found | Not found | — |
| San Marino | SM | TO-FD | ISS code `00000` e.g. `12345` | COE `00000` e.g. `12345` | W |
| Saudi Arabia | SA | DZIT (ZATCA) | No income tax for Saudis (zakat); national ID / iqama `0000000000` e.g. `1012345678` | TIN `0000000000` e.g. `3001234567`; VAT `000000000000000` e.g. `300012345600003` rule `/^3\d{13}3$/` | W (VAT), U |
| Sénégal | SN | GDT | NINEA, 7–9 digits (no mask) | Same NINEA | U |
| Serbia | RS | TA | JMBG `0000000000000` e.g. `1501985710012` | PIB `000000000` e.g. `123456788` | W |
| Seychelles | SC | SRC | TIN `000000000` e.g. `123456789` | Same TIN | U |
| Sierra Leone | SL | NRA | Not found | Not found | — |
| Singapore | SG | IRAS | In API: NRIC/FIN | UEN `00000000a` e.g. `12345678A` (businesses), `000000000a` e.g. `201912345A` (local companies), `a00aa0000a` e.g. `T19LL1234A` rule `/^[RST]\d{2}[A-Z]{2}\d{4}[A-Z]$/` (others) | API, U |
| Slovakia | SK | MF | Rodné číslo `000000/0000` e.g. `855115/1234` | DIČ `0000000000` e.g. `2021234567`; IČO 8 digits | W |
| Slovenia | SI | FARS | Davčna številka `00000000` e.g. `12345678` | Same | W |
| Solomon Islands | SB | IRD | Not found | Not found | — |
| Somalia | SO | IRD | Not found | Not found | — |
| South Africa | ZA | SARS | In API: income tax no., ID number | Same 10-digit tax no.; company reg. `0000/000000/00` e.g. `2019/123456/07` | API, U |
| Spain | ES | AT | In API: NIF (DNI/NIE) | NIF (CIF) `a0000000*` e.g. `B12345678` rule `/^[ABCDEFGHJNPQRSUVW]\d{7}[0-9A-J]$/` | API, W |
| Sri Lanka | LK | IRD | In API: TIN, NIC | Same TIN | API |
| Suriname | SR | MF | FIN `0000000000` e.g. `1234567890` | Same FIN | U |
| Swaziland (Eswatini) | SZ | SRA | Not found | Not found | — |
| Sweden | SE | STA | In API: personnummer | Organisationsnummer `000000-0000` e.g. `556123-4567` | API, W |
| Switzerland | CH | FTA | In API: AHV number | UID `aaa-000.000.000` e.g. `CHE-123.456.789` rule `/^CHE\d{9}$/` | API, W |
| Taiwan | TW | NTB | In API: national ID | Uniform serial no. `00000000` e.g. `12345675` | API, W |
| Tajikistan | TJ | TC | INN `000000000` e.g. `123456789` | Same INN | U |
| Tanzania, United Republic of | TZ | TRA | TIN `000-000-000` e.g. `123-456-789` | Same TIN | U |
| Thailand | TH | TORD | In API: 13-digit ID | TIN `0-0000-00000-00-0` e.g. `0-1055-12345-67-8` | API, U |
| Timor-Leste | TL | MF | Not found | Not found | — |
| Trinidad and Tobago | TT | IRD | Not found | Not found | — |
| Turkey (Türkiye) | TR | RA | T.C. Kimlik No. `00000000000` e.g. `12345678902` | VKN `0000000000` e.g. `1234567890` | W |
| Turks and Caicos Islands | TC | RD | No TIN (no income tax) | Not found | U |
| Uganda | UG | URA | TIN `0000000000` e.g. `1001234567` | Same TIN | U |
| Ukraine | UA | SFSU | RNOKPP `0000000000` e.g. `3123456789` | EDRPOU `00000000` e.g. `12345678`; VAT IPN 12 digits | W, U |
| United Arab Emirates | AE | MF (FTA) | No TIN (in API's `NO_TIN`); Emirates ID `000-0000-0000000-0` e.g. `784-1985-1234567-1` rule `/^784\d{12}$/` | TRN `000000000000000` e.g. `100123456700003` rule `/^1\d{14}$/` | API, W, U |
| United Kingdom | GB | HMRC | In API: NINO, UTR | UTR `00000 00000` e.g. `12345 67890`; company no. `**000000` e.g. `SC123456` rule `/^([A-Z]{2}\|\d{2})\d{6}$/`; VAT `000 0000 00` e.g. `123 4567 89` | API, W, U |
| United States of America | US | IRS | In API: SSN/ITIN | EIN `00-0000000` e.g. `12-3456789` | API, U |
| Uruguay | UY | DGI | CI `0.000.000-0` e.g. `1.234.567-8` | RUT `000000000000` e.g. `211234560018` | W, U |
| Uzbekistan | UZ | MF (Tax Committee) | PINFL `00000000000000` e.g. `31501851234567`; STIR `000000000` e.g. `412345678` rule `/^[4-7]\d{8}$/` | STIR `000000000` e.g. `201234567` rule `/^2\d{8}$/` | W, U |
| Vanuatu | VU | CIR | In API: TIN 6 digits | Same TIN | API |
| Venezuela (Bolivarian Republic of) | VE | SENIAT | RIF `a-00000000-0` e.g. `V-12345678-9` rule `/^[VE]\d{9}$/` | RIF `a-00000000-0` e.g. `J-12345678-9` rule `/^[JGPC]\d{9}$/` | W |
| Vietnam | VN | GDT | In API: citizen ID, tax ID | Tax code `0000000000` e.g. `0101234567`; branch `0000000000-000` e.g. `0101234567-001` | API, U |
| Virgin Islands (British) | VG | IR | No TIN (no income tax) | Not found | U |
| Virgin Islands (U.S.) | VI | VIBIR | US SSN `000-00-0000` e.g. `123-45-6789` | US EIN `00-0000000` e.g. `12-3456789` | U |
| Yemen | YE | IRS (Tax Authority) | Not found | Not found | — |
| Zambia | ZM | ZRA | TPIN `0000000000` e.g. `1001234567` | Same TPIN | U |
| Zimbabwe | ZW | ZRA (ZIMRA) | National ID `00-000000a00` e.g. `12-345678A12` | ZIMRA TIN `0000000000` e.g. `2000123456` | W, U |

## 3. Countries without a named tax authority

Where a territory uses its parent country's tax system, the parent's numbers are given.

| Country | ISO | Listed as | Individual | Business | Src |
|---|---|---|---|---|---|
| Bénin | BJ | Government of Bénin | IFU `0000000000000` e.g. `1201912345678` | Same IFU | U |
| Central African Republic | CF | President's Office | Not found | Not found | — |
| Chad | TD | President's website | Not found | Not found | — |
| Cocos (Keeling) Islands | CC | Australian Government | Australian TFN `000 000 000` e.g. `123 456 782` | Australian ABN `00 000 000 000` e.g. `12 345 678 901` | U |
| Congo | CG | Unable to locate | Not found | Not found | — |
| Equatorial Guinea | GQ | Government website | Not found | Not found | — |
| French Guiana | GF | Public Finances | French SPI `0000000000000` e.g. `0234567890123` | French SIREN `000 000 000` e.g. `123 456 789` | U |
| Guadeloupe | GP | State Services | French SPI `0000000000000` e.g. `0234567890123` | French SIREN `000 000 000` e.g. `123 456 789` | U |
| Guinea | GN | Presidency | Not found | Not found | — |
| Guinea-Bissau | GW | Government website | Not found | Not found | — |
| Kuwait | KW | Kuwait Government Online | No TIN (no personal income tax); Civil ID `000000000000` e.g. `285011512345` | Not found | W, U |
| Mali | ML | Government website | Not found | Not found | — |
| Martinique | MQ | Overseas dept. of France | French SPI `0000000000000` e.g. `0234567890123` | French SIREN `000 000 000` e.g. `123 456 789` | U |
| Mauritania | MR | Government website | Not found | Not found | — |
| Mayotte | YT | Overseas dept. of France | French SPI `0000000000000` e.g. `0234567890123` | French SIREN `000 000 000` e.g. `123 456 789` | U |
| Montserrat | MS | Government website | Not found | Not found | — |
| Nauru | NR | Online legal database | Not found | Not found | — |
| Niger | NE | Government website | Not found | Not found | — |
| Niue | NU | Government website | Not found | Not found | — |
| Norfolk Island | NF | Government website | Australian TFN `000 000 000` e.g. `123 456 782` (Australian tax system since 2016) | Australian ABN `00 000 000 000` e.g. `12 345 678 901` | U |
| Northern Mariana Islands | MP | Government website | US SSN `000-00-0000` e.g. `123-45-6789` | US EIN `00-0000000` e.g. `12-3456789` | U |
| Panama | PA | Government website | Cédula (e.g. 8-123-456; variable length, no mask) | RUC; format not found | W, U |
| Pitcairn | PN | Government website | No TIN | Not found | U |
| Réunion | RE | Government website | French SPI `0000000000000` e.g. `0234567890123` | French SIREN `000 000 000` e.g. `123 456 789` | U |
| Saint Barthelemy | BL | Government website | Own tax code; format not found | French SIREN `000 000 000` e.g. `123 456 789` | U |
| Saint Helena, Ascension and Tristan da Cunha | SH | Government website | Not found | Not found | — |
| Saint Martin (French part) | MF | Government website | Own tax code; format not found | French SIREN `000 000 000` e.g. `123 456 789` | U |
| Saint Pierre and Miquelon | PM | Government website | Own tax code; format not found | French SIREN `000 000 000` e.g. `123 456 789` | U |
| Sao Tome and Principe | ST | Government website | Not found | Not found | — |
| Sint Maarten (Dutch part) | SX | Government website | CRIB `000000000` e.g. `123456789` | Same CRIB | U |
| South Sudan | SS | Government website | Not found | Not found | — |
| Sudan | SD | Government website | Not found | Not found | — |
| Syria | SY | Government portal | Not found | Not found | — |
| Togo | TG | Government website | NIF `0000000000` e.g. `1000123456` | Same NIF | U |
| Tokelau | TK | Government website | Not found | Not found | — |
| Tunisia | TN | Government website | Matricule fiscal `0000000/a/a/a/000` e.g. `1234567/A/P/M/000` | Same matricule fiscal | U |
| Turkmenistan | TM | Government website | Not found | Not found | — |
| Tuvalu | TV | Government addresses | Not found | Not found | — |
| Wallis and Futuna | WF | Government website | No TIN (no income tax) | Not found | U |

## 4. Findings

**Two API masks reject the usual written form.** The check treats separators as optional, but digits must still group the way the mask says. These two masks group them differently from how the numbers are printed:
- **Brazil CPF.** The API mask is `00.000.0000-00` (2-3-4-2). A CPF is printed `000.000.000-00` (3-3-3-2), so `123.456.789-09` is rejected. Only the bare 11 digits pass.
- **Canada SIN.** The API mask is `00000000-0`. A SIN is printed `000-000-000`, so `123-456-782` is rejected. Only the bare 9 digits pass.

The masks probably follow the CRS reference literally. Worth fixing when the table is next changed.

**Corrections to the PDF** (recorded, not changed):
- Outdated names: Swaziland is now Eswatini, Macedonia is North Macedonia, Turkey is Türkiye.
- Doubtful authorities:
  - Libya and Yemen are listed as "IRS".
  - Cyprus is listed as the Ministry of Finance; the Tax Department runs TINs.
  - Greece is listed as "Minister of Finance"; the authority is AADE.
  - India is listed as "Indian Revenue Service", which is a civil service; the Income Tax Department issues PANs.
- Some authority names have changed: Argentina's AFIP is now ARCA, Saudi Arabia's DZIT is now ZATCA, and Namibia's Inland Revenue is now NamRA.
- Text errors: Romania's "Agenția Națională de Administrare Fiscală" is garbled as "National■ … Fiscal■". Mozambique's "Tributéria" should be "Tributária".

**Coverage:**

| | Rows |
|---|---|
| Countries in the PDF | 232 (193 + 39) |
| Already in the API (`API`; 36 in `TABLE` + AE in `NO_TIN`) | 37 |
| Not in the API, format found in Wikipedia (`W`) | 60 |
| Format only from general knowledge (`U`) | 77 |
| No format found (`—`) | 58 |
| Verified against an official source | 0 |

All 242 mask/example pairs in this doc were checked with a copy of the API's `maskPattern` and pass, including their `rule`s.

## 5. Suggested next step

1. **Verify before enforcing.** Open each country's OECD "TIN on a page" sheet in a browser (OECD AEOI portal → Tax identification numbers) and mark each row `Verified`. Prioritise the countries FoxPassport opens first ([international-foxer-applications.md](international-foxer-applications.md), §8 open questions).
2. **Add verified rows to `TABLE`** in `tax-id-formats.ts`. Rows with a fixed prefix (`DE`, `CHE`, `GHA`, `ATU`, `MT`, `NL…B`) need the `rule` given here. Business numbers would need a second field or a label per format, since the table holds one list per country today.
3. **Leave `—` and `U` rows on the 4–20 character fallback** until verified.
4. **Extend `NO_TIN`** only after verification. Candidates: AI, BS, BM, BN, KY, KW, MC, OM, QA, TC, VG, WF, PN. These are individual-only cases: businesses there may still have a number, so `issuesTin` would need to depend on the applicant type.
5. **Fix the BR CPF and CA SIN masks** (section 4).
