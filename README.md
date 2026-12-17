# mehrvomgutenleben

Website for Meike Schumann – Heilpraktikerin für Psychotherapie, ADHS-Diagnostik und Coaching.

## Stack
Next.js (App Router), TypeScript, Tailwind CSS v4, DaisyUI v5 (custom `therapy` theme in `app/globals.css`), GSAP + ScrollTrigger (`@gsap/react`).

## Dev
```bash
npm install
npm run dev   # http://localhost:3000
npm run lint && npm test && npm run build
```

## Pages
`/` · `/online-therapie` (+ `/verhaltenstherapie`, `/adhs-therapie`) · `/unternehmen` · `/ueber-mich` · `/termin-buchen` · `/impressum` · `/datenschutz`

## Booking (Terminanfrage)
- `/termin-buchen#buchen`: service + time slot + contact form. `POST /api/booking` validates and emails the request to Meike via [Resend](https://resend.com); she confirms manually. Slots are **not** synced with any calendar (Doctolib etc.).
- Hero widget "Nächste Termine" and every service card deep-link into the form (`?service=<id>&slot=<id>`).
- **Hours, slot length and closed days are placeholders**: edit `weeklyHours`, `closedDates`, `SLOT_STEP_MIN` in `lib/schedule.ts`. Services/prices live there too.
- Env vars (Vercel → Settings → Environment Variables, see `.env.example`): `RESEND_API_KEY`, `BOOKING_TO_EMAIL`, `BOOKING_FROM_EMAIL` (sender on a domain verified in Resend). Without them the API answers 503 and the form falls back to a prefilled e-mail link.

## Structure
- `lib/content/` – all German copy as typed constants, one file per page (`index.ts` = home, nav, footer)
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
Vercel (`vercel.json` pins the Next.js preset). Set the three booking env vars above for the form to send mail.

> Datenschutzerklärung (`lib/content/legal.ts`) is copied verbatim from the old Wix site and does not yet mention Vercel hosting or the booking form/Resend. Have it updated before launch.
