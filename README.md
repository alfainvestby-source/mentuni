# Mentuni

Landing page for "The AI-Ready CEO", a 6-hour AI workshop for CEOs and founders, in Estonian, Finnish and English.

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
| Per-language SEO, hreflang, JSON-LD, sitemap, share-card meta tags | `scripts/prerender.ts` |
| Social share images (`public/og/{et,fi,en}.jpg` and `privacy-*.jpg`, 1200x630) and icons (`favicon.ico`, `favicon.svg`, `apple-touch-icon.png`, `icon-512.png`) | made by `scripts/og.tsx`, committed in `public/` |
| nginx and Traefik | `deploy/` |

The share images and icons are generated, not built on deploy. After changing the hero headline, the facts chips, the privacy page title, the logo or the mountain scene, run `npx tsx scripts/og.tsx` (needs Playwright with Chromium and the Inter font on your machine) and commit the new files in `public/`. Test a link preview with the Facebook Sharing Debugger or LinkedIn Post Inspector; both cache an image by URL, so re-scrape after changing one.

URLs: `/en/ai-workshop-for-ceos`, `/et/tehisintellekti-koolitus-juhtidele`, `/fi/tekoalykoulutus-toimitusjohtajille`.
`/` redirects by browser language, default English.

## Forms

Booking and checklist forms post JSON to `VITE_FORM_ENDPOINT` when it is set at build time. Without it they open a
`mailto:` to `CONTACT_EMAIL`, so no request is lost. Payment is by invoice only for now; card checkout (Stripe) is a later step (PRD F6).

## Open items

- Trainer photo, bio lines, quote, LinkedIn link (marked TODO in `src/content/en.ts`).
- Testimonials and participant logos after the pilot groups. The section is left out until they exist.
- Terms of sale page (cancellation and transfer policy). The privacy policy exists in all three languages (`src/content/privacy.ts`); the company is `COMPANY` in `src/lib/config.ts`. Add the registry code there. Google Analytics (`src/lib/analytics.ts`, measurement ID `G-2DH7JHLH2V`) loads only after a visitor accepts it in the cookie banner (`src/components/Consent.tsx`); the choice is kept in localStorage and can be changed from the footer. If another tracker, a booking widget or card payments are added, update the policy and the banner first.
- Native review of the Estonian and Finnish copy before launch.
