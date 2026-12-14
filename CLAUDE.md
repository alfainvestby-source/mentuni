# Mentuni

Vite + React + Tailwind static site, three languages (ET, FI, EN), self-hosted on the majengo VPS next to presslio.
Deploy with `scripts/deploy-vps.sh`. See `README.md` for where things live.

- All page text lives in `src/content/*.ts`. When you change copy in one language, change the other two in the same commit; `en.ts` defines the type, so a missing key fails `npm run typecheck`.
- Brand colours are only set in `src/index.css`. Use the Tailwind names (`primary`, `accent`, `coral`, `lilac`, `ink`, `dark`, `mist`, `paper`, `muted`), not raw hex values.
- Never use em dashes in copy or docs.
- `npm run build` must pass before any deploy. It also writes the prerendered per-language HTML and `sitemap.xml`.
- Source copy and the PRD are the owner's. Do not copy another company's name, brand or text onto the page.
