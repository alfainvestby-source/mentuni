# Mentuni

Landing page for "The AI-Ready CEO", a 4-hour AI workshop for CEOs and founders, in Estonian, Finnish and English.

Stack matches presslio: Vite, React, TypeScript and Tailwind, built to static files and served by an nginx
container behind Traefik on the majengo VPS. Layout follows the `/demo/oas` page in presslio-v001.

## Commands

```bash
npm install
npm run dev        # http://localhost:8080
npm run build      # typecheck, vite build, per-language prerender + sitemap.xml
scripts/deploy-vps.sh
```

## Where things are

| What | Where |
|---|---|
| Page copy (ET, FI, EN) | `src/content/{et,fi,en}.ts` (`en.ts` defines the shape; the others must match it) |
| Brand colours | CSS variables at the top of `src/index.css` |
| Logo (text + mark) | `Logo` in `src/components/ui.tsx`, `public/favicon.svg` |
| Workshop dates and seats | `SESSIONS` in `src/lib/config.ts` (empty = "dates announced soon" + waitlist) |
| Contact address | `CONTACT_EMAIL` in `src/lib/config.ts` |
| Sections | `src/components/Sections.tsx`, page order in `src/pages/Landing.tsx` |
| Per-language SEO, hreflang, JSON-LD, sitemap | `scripts/prerender.ts` |
| nginx and Traefik | `deploy/` |

URLs: `/en/ai-workshop-for-ceos`, `/et/tehisintellekti-koolitus-juhtidele`, `/fi/tekoalykoulutus-toimitusjohtajille`.
`/` redirects by browser language, default English.

## Forms

Booking and checklist forms post JSON to `VITE_FORM_ENDPOINT` when it is set at build time. Without it they open a
`mailto:` to `CONTACT_EMAIL`, so no request is lost. No payment yet: Stripe and invoicing are a next step (see PRD F6).

## Open items

- Trainer photo, bio lines, quote, LinkedIn link (marked TODO in `src/content/en.ts`).
- Testimonials and participant logos after the pilot groups. The section is left out until they exist.
- Privacy policy and terms of sale pages, cookie consent, analytics (PRD section 6).
- Native review of the Estonian and Finnish copy before launch.
- VAT rules for online sessions sold to Finnish companies (PRD Q4).
