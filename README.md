# mehrvomgutenleben

Website for Meike Schumann – Heilpraktikerin für Psychotherapie, ADHS-Diagnostik und Coaching.

## Stack
Next.js (App Router), Payload CMS 3 (Postgres, Vercel Blob), TypeScript, Tailwind CSS v4, DaisyUI v5 (custom `therapy` theme in `app/globals.css`), GSAP + ScrollTrigger (`@gsap/react`).

## Dev
```bash
npm install
createdb mehrvomgutenleben   # local Postgres; DATABASE_URL + PAYLOAD_SECRET in .env.local
npm run dev                  # http://localhost:3000 · admin: /admin (login: /login)
npm run seed                 # once: uploads the photos, fills every CMS page with the built-in content
npm run lint && npm test && npm run build
```

## Pages
`/` · `/online-therapie` (+ `/verhaltenstherapie`, `/adhs-therapie`) · `/unternehmen` · `/ueber-mich` · `/termin-buchen` · `/impressum` · `/datenschutz`

## CMS (Payload)
- Admin at `/admin`, branded login at `/login` (Payload's `/admin/login` redirects there). Login with username or e-mail.
- The admin user is created on startup from `USER_ADMIN` / `PW_ADMIN` if it doesn't exist (changing `PW_ADMIN` later does not change the password; do that in the admin).
- One CMS page ("global") per site page, one tab per section: Website & Navigation, Startseite, Online Therapie, Verhaltenstherapie, ADHS-Therapie, Für Unternehmen, Über mich, Termin buchen, Leistungen & Sprechzeiten, Impressum & Datenschutz, Bilder. Images: the "Bilder" page picks or uploads them; the media collection ("Mediathek") itself is hidden from the menu (`admin.hidden`) so it doesn't look like a duplicate. Vercel Blob in production.
- Dashboard: one card widget per page plus heading widgets (`cms/admin/widgets.tsx`, default order Seiten → Allgemein → Verwaltung in `cms/admin/dashboard.ts`). In "Übersicht ▾ → Dashboard bearbeiten" editors drag, resize, add ("Hinzufügen +" → Seiten-Karte / Überschrift) and remove them; the layout is saved per user, "Layout zurücksetzen" restores the default.
- The edit fields are generated from the content in `lib/content/` (`cms/registry.ts` → `cms/schema.ts`), which is also the seed and the fallback until a page is saved (or when there is no database). New content field: add it to `lib/content/`, then `npm run payload -- migrate:create <name>`.
- Pages are prerendered and cached (`'use cache'` + tag `cms`); every publish in the admin clears the tag (`cms/revalidate.ts`).
- Visual editor: the "Live-Vorschau" button in a CMS page opens the site side by side (mobile/tablet/desktop sizes). Edits autosave as a **draft** and show in the preview within a second; the public site changes only on "Änderungen veröffentlichen". The preview runs through `/next/preview` (admins only, turns on Next.js draft mode); "Vorschau beenden" in the banner leaves it.
- Theme: CMS page "Design (Farben & Schriften)" holds the DaisyUI theme colours (palette with the brand colours, or any CSS colour), the body and heading font (10 self-hosted fonts in `app/(frontend)/fonts.ts`, only the chosen ones are downloaded) and corner radii. Defaults and the CSS writer are in `lib/theme.ts`; the layout writes them as CSS variables over the theme in `globals.css`. Colours are checked on publish and again when rendering. More fonts: add one to `FONTS` and `fonts.ts`, then create a migration.
- Roles: `admin` (everything), `user` (own account only). Only admins create users; there is no public sign-up.
- Password reset: "Passwort vergessen?" on `/login` → Payload's `/admin/forgot` → mail with a link to `/admin/reset/<token>` (valid 1 h). Mails go out via Resend (`RESEND_API_KEY`, sender address from `BOOKING_FROM_EMAIL`); without them Payload only logs that a mail was attempted. The user needs an e-mail address in their account (Benutzer → account).
- Payload CLI: `npm run payload -- <cmd>` (preloads `scripts/cli-assets.mjs` so image imports work outside Next.js).

## Social Posts (Instagram)
- Admin → Social Media → **Social Posts**: topic, Content-Säule, format, slides, caption, hashtags, status/plan date. The sidebar shows slide previews (1080×1350 PNGs rendered with `next/og` in the site's current colours and fonts, `lib/social/render.tsx`), *Alle Slides herunterladen (ZIP)* and *Caption + Hashtags kopieren*. Admin-only endpoints under `/api/social-posts/:id/…`.
- **From the Claude skill** `meike-social-posts` (kept outside the repo, in `skill/`): paste its whole answer into *Ausgabe aus Claude einfügen* (tab *Idee*) and save. `lib/social/parseSkill.ts` fills pillar, format, slides (hook first, CTA last, the post's *Vorlage* in between), caption, hashtags, alt texts and the review note.
- **AI draft in the admin** (*Entwurf mit KI erstellen*, from notes and/or a voice memo): runs through [Vercel AI Gateway](https://vercel.com/docs/ai-gateway), Anthropic Messages API for the draft (`anthropic/claude-sonnet-5.5`) and the transcription endpoint for voice memos (`openai/gpt-transcribe`). On Vercel it authenticates with the deployment's OIDC token, so no key is needed; locally set `AI_GATEWAY_API_KEY` or pull `VERCEL_OIDC_TOKEN` (`vercel env pull`, valid 12 h). Override models with `AI_GATEWAY_MODEL` / `AI_GATEWAY_TRANSCRIBE_MODEL`. Billed to the team's AI Gateway credits. Without access the sidebar explains the paste route instead. The prompt in `lib/social/prompt.ts` mirrors the skill; keep both in sync.
- Voice memos are a hidden upload collection (`voice-notes`); uploads go from the browser straight to Vercel Blob (`clientUploads`), for files over 4.5 MB.
- **Publish to Instagram** (*Auf Instagram veröffentlichen*): [Instagram API with Instagram Login](https://developers.facebook.com/docs/instagram-platform/content-publishing) (`lib/social/instagram.ts`), carousel or single image with caption, hashtags and alt texts; sets the post to *Gepostet* with its permalink. Setup: a Business-type Meta app with the Instagram product, the practice's professional account added under *API setup with Instagram business login*, *Generate token*, paste it into the global *Instagram-Verbindung* (checked against `/me` on save). Standard Access, no App Review, as only the own account is used. Instagram downloads the slides itself from `/api/social-posts/:id/ig/:n.jpg`, public only with an HMAC signature (from `PAYLOAD_SECRET`) that expires after 1 h, so publishing works on production only. The 60-day token is refreshed at most once a day, by the Vercel cron in `vercel.json` (`/api/globals/instagram/refresh`) and before each publish. Reels and scheduled auto-posting are not supported.

## Booking (Terminanfrage)
- `/termin-buchen#buchen`: service + time slot + contact form. `POST /api/booking` validates, saves the request in the CMS ("Terminanfragen", status *Angefragt*) and emails Meike via [Resend](https://resend.com) with a link to it. Busy times can come from a public iCloud calendar (below); no other calendar sync (Doctolib etc.).
- Admin → Termine → **Terminanfragen**: open requests with *Annehmen* / *Ablehnen*, and a week calendar (grey = outside Sprechzeiten, green/blue = confirmed, amber = requested). Only *Bestätigt* blocks time: the site then shows the slot as *belegt* (for the service length, e.g. 90 min = two hours) and the API refuses it. Two confirmed appointments can't overlap. Max. 3 open requests per e-mail address.
- Admin → Termine → **Leistungen & Sprechzeiten**: weekly hours and closed days (holidays, vacation). Changes show after *Veröffentlichen*. The form shows the next 6 open days; times outside a day's hours are *nicht verfügbar*, closed days *geschlossen*.
- **Blocked times from iCloud** (calendar → website): Leistungen & Sprechzeiten → *Blockierte Zeiten (iCloud)* takes the link of a public iCloud calendar (e.g. "Praxis blockiert"). Every event in it (recurring ones included, except those marked *free*) blocks those times on the form and in `POST /api/booking`, and shows striped in the admin week calendar (`/api/kalender/blockiert`, admins only), re-read about every 5 minutes (`lib/blockedCalendar.ts`, `getBookingSchedule` in `cms/content.ts`). Only `*.icloud.com` links are accepted. If the calendar can't be read, nothing is blocked (logged). Public link: anyone with it can read the events, so no client names there.
- **Calendar subscription** (one-way, website → Apple Calendar/iPhone/any iCal app): the Leistungen & Sprechzeiten page shows a secret `webcal://…/api/kalender/<token>.ics` link (`app/api/kalender/[file]/route.ts`, `lib/ics.ts`). Confirmed appointments and open requests ("Anfrage: …", tentative) of the last 90 days onwards; each event links back to the request in the admin. The token is derived from `PAYLOAD_SECRET`, so rotating the secret invalidates old subscriptions. The feed contains client names and contact details.
- Hero widget "Nächste Termine" and every service card deep-link into the form (`?service=<id>&slot=<id>`).
- **Hours and closed days are placeholders**: Meike edits them, and the services/prices, in the CMS (Leistungen & Sprechzeiten). Slot length etc.: `SLOT_STEP_MIN` in `lib/schedule.ts`.
- Without a database the API answers 503 and the form falls back to a prefilled e-mail link. Without `RESEND_API_KEY` / `BOOKING_FROM_EMAIL` requests are saved, no mail goes out (see below).


### Booking e-mails
- Every step sends an e-mail via Resend (`cms/mail.ts`, hook `mailOnChange` in `cms/collections/Bookings.ts`): request (to the person + to Meike), confirmed, moved, declined (admin), and change / cancellation by the person. Each sent mail is logged in the booking's *E-Mail-Verlauf*.
- Wording: global *E-Mail-Vorlagen* (registry entry `emails`, defaults in `lib/content/emails.ts`), one tab per mail with live preview at `/email-vorschau/<key>` (sample data). Layout: `lib/email/layout.ts` (logo, top border in the theme's primary colour).
- *E-Mail-Einstellungen* (admin-only global `mail-settings`): on/off switch, test mode (every mail goes only to one address, the real recipient in the subject), Meike's address, BCC.
- People change or cancel without an account at `/termin/<id>-<hmac>` (`lib/email/bookingToken.ts`, from `PAYLOAD_SECRET`); a change goes back to *Angefragt*. API: `POST /api/booking/<token>` with `{ action: "cancel" }` or `{ action: "change", slot }`.
- Env: `RESEND_API_KEY` (sending key "mehrvomgutenleben" in the nomonkey.work Resend account), `BOOKING_FROM_EMAIL` (currently `termine@nomonkey.work`, verified there; switch to a mehrvomgutenleben.de address once that domain is verified in Resend, then turn off test mode).
## Rechnungen (invoices)
- Collection *Rechnungen* (`cms/invoices.ts`): number per year (2026-001 …), recipient, positions (pick a service → title and price from *Leistungen & Sprechzeiten*), VAT per position (19 / 7 / 0 %, default from *Rechnungseinstellungen*). Prices are net; VAT is added per rate on the sum of its positions (`lib/invoice/calc.ts`), the admin shows each position's gross live. Fastest: *Terminanfrage → Rechnung erstellen* (takes name, e-mail, date, service).
- PDF (`lib/invoice/pdf.tsx`, `@react-pdf/renderer`, kept external in `next.config.ts`): laid out like Meike's Word letterhead (logo `public/images/logo-letterhead.png` cut from the letterhead artwork, Josefin Sans from Google Fonts, centred footer with pink separators, punch mark), sender from *Rechnungseinstellungen*, GiroCode with amount and Verwendungszweck (`qrcode`). `GET /api/invoices/:id/pdf`, admin only.
- *Per E-Mail senden*: template *Rechnung* in *E-Mail-Vorlagen*, PDF attached, honours test mode; logged in the invoice.
- Global *Rechnungseinstellungen* (admin-only): sender (defaults from the Impressum), tax number, default VAT, note (e.g. § 4 Nr. 14 UStG), payment term, closing text, bank details, Verwendungszweck with `{rechnungsnummer}` / `{name}`, GiroCode PNG without amount.

## Structure
- `app/(frontend)/` – the site · `app/(payload)/` – admin + REST/GraphQL API (generated by Payload)
- `payload.config.ts`, `cms/` – collections (`Users`, `Media`), globals, content loader (`getContent`, `getSchedule`), seed of the admin user; `migrations/` – DB migrations (run by `vercel-build`)
- `lib/content/` – all German copy as typed constants, one file per page (`index.ts` = home, nav, footer); defaults and seed for the CMS
- `lib/schedule.ts` – opening hours, services, slot generation (tests: `lib/schedule.test.ts`)
- `components/booking/` – `BookingForm`, `NextSlotsPicker`, `HoursChart`, `ServiceCards`
- `lib/gsap.ts` – plugin registration, calm defaults, reduced-motion check
- `components/ui/` – `Reveal` (scroll fade-up), `SectionHeading`, page building blocks (`PageHeader`, `Section`, `ItemGrid`, `PackageCards`, `PriceTable`, `Faq`, …)
- `components/sections/` – `Navbar`, `Hero`, `Welcome`, `BenefitsGrid`, `ServicesGrid`, `ApproachGrid`, `ProcessSteps`, `BusinessStats`, `Testimonials`, `CtaBand`, `Footer`

## Sources
- Photos: `public/images/` from mehrvomgutenleben.de, used with the client's permission (alt texts in `lib/content/`)
- Content: mehrvomgutenleben.de (German copy kept verbatim)
- Design reference: gsapvault.com/demos/dental-clinic-template (layout and animation only, no dental copy)

## Deployment
Vercel (`vercel.json` pins the Next.js preset). `vercel-build` runs `payload migrate` (when `DATABASE_URL` is set) before `next build`.

Functions run in `fra1` (Frankfurt, `vercel.json`), next to the database. Storage (team nomonkeywork, both `fra1`, connected to **Production only**): Prisma Postgres `mehrvomgutenleben-db`, Blob store `mehrvomgutenleben-media`. Preview deployments have no database, so they render the built-in content and `/admin` is unavailable there (a preview DB would stop unmerged migrations from touching production).

Env vars: `DATABASE_URL` (Postgres), `PAYLOAD_SECRET` (`openssl rand -hex 32`), `BLOB_READ_WRITE_TOKEN` (Vercel Blob store), `USER_ADMIN`, `PW_ADMIN`, `NEXT_PUBLIC_SERVER_URL` (e.g. `https://www.mehrvomgutenleben.de`), plus the three booking vars above. Without `DATABASE_URL` the site renders its built-in content and the admin is unavailable. After the first deploy with a database: `DATABASE_URL=… BLOB_READ_WRITE_TOKEN=… npm run seed`.

> Datenschutzerklärung (`lib/content/legal.ts`) is copied verbatim from the old Wix site and does not yet mention Vercel hosting, the booking form/Resend, or that booking requests (name, e-mail, phone, slot) are stored in the CMS database until deleted. Have it updated before launch.
