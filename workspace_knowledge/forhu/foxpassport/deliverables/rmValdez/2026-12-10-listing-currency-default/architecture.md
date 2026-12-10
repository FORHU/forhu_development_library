---
title: Gear and services default to their country's currency (api#668) - architecture
created_by: rmValdez
updated_by: []
updated: 2026-12-10
---

# Architecture: Gear and services default to their country's currency (api#668)

## Before

`Asset.currency` and `Service.currency` defaulted to `USD` (schema and `create`), while payments are charged in `currencyForCountry(country)` (PHP). The web builder sends no currency, so its listings were refused with `CURRENCY_MISMATCH`. Mobile sends its base currency.

## After

Create defaults to the country's currency; the schema defaults are `PHP`. Existing rows are moved by a backfill script run by a person (not by the migration); prices are not converted, as they were entered in pesos.
