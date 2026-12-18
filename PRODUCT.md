# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Visitors**: adults looking for psychotherapy, ADHD diagnostics or coaching, often people who feel "too sensitive, too much, too different". They read the site in German, book a free first conversation (Erstgespräch) or a paid session without an account, and manage the appointment via an e-mail link.
- **Meike Schumann** (Heilpraktikerin für Psychotherapie, solo practice in Wedemark and online) runs the practice through the Payload admin at `/admin`. She edits page texts and photos, answers booking requests, sends invoices and prepares Instagram posts. She checks booking requests on her phone on the go as well as at the desk (confirmed).
- **nomonkey.work** (Frederick Kuhrt) builds and maintains the site and uses the same admin.

## Product Purpose

The website presents the practice and turns visitors into booked first conversations. The admin lets one non-technical person run the practice's online side alone: content, appointments, e-mails, invoices and social posts. Success for the admin: Meike sees at a glance what needs her reply and gets there in one tap, without help.

## Positioning

A solo practice with a personal, warm voice (du-form, Meike's own story as someone with ADHD), where booking needs no registration and the whole appointment flow (request, confirm, change, cancel, invoice) runs by e-mail.

## Operating Context

- Admin is Payload CMS 3 inside the Next.js app; editing forms, lists and the live preview are Payload's own and must keep working exactly as they do (confirmed).
- Booking requests arrive from the website; Meike confirms or declines them in the admin, which triggers the e-mails. Appointments sync to her iCloud calendar via a feed.
- Invoices are created from bookings and sent as PDF by e-mail.

## Capabilities and Constraints

- Terminology (admin, German): Terminanfragen, Leistungen & Sprechzeiten, E-Mail-Vorlagen, Rechnungen, Social Posts, Bilder, Design.
- Booking statuses: angefragt (needs a reply), bestaetigt, abgesagt, storniert.
- Site colours and fonts are editable on the CMS page "Design"; defaults live in `lib/theme.ts`.
- The admin is light-only; dark mode is not needed (confirmed by not objecting to losing it).

## Brand Commitments

- Name "Mehr vom guten Leben", brain logo (`public/images/logo-brain.png`).
- Corporate teal (secondary) and the pink CTA colour were chosen by the client. Pink is for the main action on a screen only, never decoration (confirmed for the admin). In the admin the pink is darkened to #dc006a so white button text passes AA (approved 2026-12-18).
- German copy is kept verbatim from the original site; no gendered forms in Meike's own job title ("Heilpraktikerin").
- Voice: warm, calm, du-form.

## Evidence on Hand

- Real photos of Meike in `public/images/` and the CMS media library.
- No testimonials, reviews or statistics may be invented.

## Product Principles

1. Nothing in the admin should need explaining: what needs attention comes first, everything else is one tap away.
2. Calm over clever: a therapy practice's tool, businesslike and quiet.
3. Familiar controls beat custom ones; the brand shows in colour, type and detail, not in reinvented widgets.
4. Works on the phone as well as at the desk.
