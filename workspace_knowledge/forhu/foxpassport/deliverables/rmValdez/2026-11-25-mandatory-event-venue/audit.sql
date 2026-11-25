-- Read-only audit for the event venue rule. Only SELECTs; no names, emails or dates.
BEGIN TRANSACTION READ ONLY;

-- 1. Packages by status, and how many have no venue
SELECT t.status::text, t."isPublic", (t.id LIKE 'seed%') AS seeded, count(*) AS total,
  count(*) FILTER (WHERE NOT EXISTS (SELECT 1 FROM event_template_venues v WHERE v."templateId" = t.id AND v."venueId" IS NOT NULL)) AS no_venue
FROM event_templates t GROUP BY 1, 2, 3 ORDER BY 1, 2, 3;

-- 2. Events by status: no live venue row, and whether their package names a venue
SELECT e."eventStatus"::text, (e.id LIKE 'seed%') AS seeded, (e."templateId" IS NOT NULL) AS has_package, count(*) AS total,
  count(*) FILTER (WHERE x.no_venue) AS no_venue,
  count(*) FILTER (WHERE x.no_venue AND x.package_venue) AS no_venue_package_names_one
FROM events e CROSS JOIN LATERAL (SELECT
  NOT EXISTS (SELECT 1 FROM event_venue_transactions v WHERE v."eventId" = e.id AND v.included AND v.status NOT IN ('rejected', 'cancelled')) AS no_venue,
  EXISTS (SELECT 1 FROM event_template_venues v WHERE v."templateId" = e."templateId" AND v."venueId" IS NOT NULL) AS package_venue) x
GROUP BY 1, 2, 3 ORDER BY 1, 2, 3;

-- 3. Stamps: no venue, and whether the booking's own approved venue row can restore it
SELECT (b.id LIKE 'seed%') AS seeded_booking, count(*) AS total,
  count(*) FILTER (WHERE s."venueId" IS NULL) AS no_venue,
  count(*) FILTER (WHERE s."venueId" IS NULL AND EXISTS (SELECT 1 FROM event_venue_transactions v WHERE v."bookingId" = s."bookingId" AND v.included AND v.status = 'approved')) AS restorable_from_booking
FROM passport_stamps s JOIN bookings b ON b.id = s."bookingId" GROUP BY 1;

-- 4. Published packages whose venue is not available
SELECT count(DISTINCT t.id) AS published_with_unavailable_venue
FROM event_templates t JOIN event_template_venues v ON v."templateId" = t.id JOIN venues ve ON ve.id = v."venueId"
WHERE t.status = 'published' AND ve.status <> 'available';

-- 5. Records to decide one by one: not seeded and without a venue (ids only)
SELECT 'package' AS kind, t.id, t.status::text FROM event_templates t
WHERE t.id NOT LIKE 'seed%' AND NOT EXISTS (SELECT 1 FROM event_template_venues v WHERE v."templateId" = t.id AND v."venueId" IS NOT NULL)
UNION ALL
SELECT 'event', e.id, e."eventStatus"::text FROM events e
WHERE e.id NOT LIKE 'seed%' AND NOT EXISTS (SELECT 1 FROM event_venue_transactions v WHERE v."eventId" = e.id AND v.included AND v.status NOT IN ('rejected', 'cancelled'));

ROLLBACK;
