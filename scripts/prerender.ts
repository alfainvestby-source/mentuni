// After `vite build`: writes one HTML file per language with the right <title>,
// description, canonical, hreflang, Open Graph and JSON-LD already in the head, so
// crawlers and link previews see them without running JavaScript. Also writes sitemap.xml.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { CONTENT } from "../src/content";
import { PRIVACY } from "../src/content/privacy";
import { LANGS, LOCALE, SITE, pathFor, privacyPathFor, type Lang } from "../src/lib/i18n";

const dist = join(process.cwd(), "dist");
const template = readFileSync(join(dist, "index.html"), "utf8");
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const url = (l: Lang) => `${SITE}${pathFor(l)}`;

function head(l: Lang) {
  const c = CONTENT[l];
  const alts = LANGS.map((x) => `<link rel="alternate" hreflang="${LOCALE[x]}" href="${url(x)}" />`).join("\n    ");
  const jsonld = [
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: LOCALE[l],
      mainEntity: c.faq.items.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })),
    },
    { "@context": "https://schema.org", "@type": "Person", name: c.trainer.name, jobTitle: c.trainer.role, worksFor: { "@type": "Organization", name: "Mentuni", url: SITE } },
    { "@context": "https://schema.org", "@type": "Organization", name: "Mentuni", url: SITE },
  ];
  return [
    `<link rel="canonical" href="${url(l)}" />`,
    alts,
    `<link rel="alternate" hreflang="x-default" href="${url("en")}" />`,
    `<meta name="keywords" content="${esc(c.seo.keywords)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="Mentuni" />`,
    `<meta property="og:locale" content="${LOCALE[l].replace("-", "_")}" />`,
    `<meta property="og:url" content="${url(l)}" />`,
    `<meta property="og:title" content="${esc(c.seo.ogTitle)}" />`,
    `<meta property="og:description" content="${esc(c.seo.ogDescription)}" />`,
    `<meta name="twitter:card" content="summary" />`,
    `<meta name="twitter:title" content="${esc(c.seo.ogTitle)}" />`,
    `<meta name="twitter:description" content="${esc(c.seo.ogDescription)}" />`,
    ...jsonld.map((j) => `<script type="application/ld+json">${JSON.stringify(j)}</script>`),
  ].join("\n    ");
}

for (const l of LANGS) {
  const c = CONTENT[l];
  const html = template
    .replace(/<html lang="[^"]*"/, `<html lang="${LOCALE[l].slice(0, 2)}"`)
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(c.seo.title)}</title>`)
    .replace(/<meta name="description"[^>]*>/, `<meta name="description" content="${esc(c.seo.description)}" />`)
    .replace("<!--prerender-head-->", head(l))
    .replace('<div id="root"></div>', `<div id="root"><noscript><h1>${esc((c.hero.h1a + " " + c.hero.h1b).trim())}</h1><p>${esc(c.hero.sub)}</p></noscript></div>`);
  const out = join(dist, pathFor(l), "index.html");
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, html);
}

for (const l of LANGS) {
  const d = PRIVACY[l];
  const purl = `${SITE}${privacyPathFor(l)}`;
  const alts = LANGS.map((x) => `<link rel="alternate" hreflang="${LOCALE[x]}" href="${SITE}${privacyPathFor(x)}" />`).join("\n    ");
  const html = template
    .replace(/<html lang="[^"]*"/, `<html lang="${LOCALE[l].slice(0, 2)}"`)
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(d.metaTitle)}</title>`)
    .replace(/<meta name="description"[^>]*>/, `<meta name="description" content="${esc(d.metaDescription)}" />`)
    .replace("<!--prerender-head-->", `<link rel="canonical" href="${purl}" />\n    ${alts}\n    <link rel="alternate" hreflang="x-default" href="${SITE}${privacyPathFor("en")}" />`)
    .replace('<div id="root"></div>', `<div id="root"><noscript><h1>${esc(d.h1)}</h1></noscript></div>`);
  const out = join(dist, privacyPathFor(l), "index.html");
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, html);
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${LANGS.map((l) => `  <url>
    <loc>${url(l)}</loc>
${LANGS.map((x) => `    <xhtml:link rel="alternate" hreflang="${LOCALE[x]}" href="${url(x)}" />`).join("\n")}
    <xhtml:link rel="alternate" hreflang="x-default" href="${url("en")}" />
  </url>`).join("\n")}
</urlset>
`;
writeFileSync(join(dist, "sitemap.xml"), sitemap);
console.log(`prerendered ${LANGS.length * 2} pages + sitemap.xml`);
