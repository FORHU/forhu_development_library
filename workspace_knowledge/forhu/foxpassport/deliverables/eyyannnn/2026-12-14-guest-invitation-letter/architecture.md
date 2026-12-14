# Guest invitation letter (api#573) — architecture

- New `invitation-letter.pdf.ts` draws one A4 page with `pdfkit`: event, date and time, Place, inviting citizen, guest, ticket QR (`qrcode`) and, once attended, the fox stamp drawn in vector.
- `InvitationSvc.letterByToken` (link, works until the booking starts) and `letterAsAccount` (guest or booker, by guest id, works after the event too).
- Routes: `GET /v1/invitations/:token/letter`, `GET /v1/bookings/attendees/:id/invitation/letter` (RBAC allow-list entry; the service checks the caller).
- Stamped = the guest has a `PassportStamp` row (`attendeeId`), so check-in and the passport's verified rules decide it. Nothing is stamped by the letter itself.
- Private Place address only once the guest accepted (the booker always sees it).
- QR carries the guest's personal link (`/u/<personalCode>`), since ticket codes are being retired (api#632). Guests without an account get no QR.
- Not in this change: web and mobile screens, and the link in the invitation email (they open the letter route above).
