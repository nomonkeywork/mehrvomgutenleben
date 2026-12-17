# mehrvomgutenleben

Website for Meike Schumann – Heilpraktikerin für Psychotherapie, ADHS-Diagnostik und Coaching.

## Stack
Next.js (App Router), TypeScript, Tailwind CSS v4, DaisyUI v5 (custom `therapy` theme in `app/globals.css`), GSAP + ScrollTrigger (`@gsap/react`).

## Dev
```bash
npm install
npm run dev   # http://localhost:3000
npm run lint && npm run build
```

## Structure
- `lib/content.ts` – all German copy as typed constants
- `lib/gsap.ts` – plugin registration, calm defaults, reduced-motion check
- `components/ui/` – `Reveal` (scroll fade-up), `SectionHeading`
- `components/sections/` – `Navbar`, `Hero`, `Welcome`, `BenefitsGrid`, `ServicesGrid`, `ApproachGrid`, `ProcessSteps`, `BusinessStats`, `Testimonials`, `CtaBand`, `Footer`

## Sources
- Photos: `public/images/` from mehrvomgutenleben.de, used with the client's permission (alt texts in `lib/content.ts`)
- Content: mehrvomgutenleben.de (German copy kept verbatim)
- Design reference: gsapvault.com/demos/dental-clinic-template (layout and animation only, no dental copy)

## Deployment
Vercel recommended: import the repo, framework preset Next.js, no env vars needed.
