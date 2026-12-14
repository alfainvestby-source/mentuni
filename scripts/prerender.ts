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

const ogImage = (name: string) => `${SITE}/og/${name}.jpg`; // made by scripts/og.tsx, 1200x630

// Open Graph and Twitter card tags, with the share image, for any page.
function social(o: { title: string; description: string; url: string; image: string; alt: string; locale: string }) {
  return [
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="Mentuni" />`,
    `<meta property="og:locale" content="${o.locale.replace("-", "_")}" />`,
    `<meta property="og:url" content="${o.url}" />`,
    `<meta property="og:title" content="${esc(o.title)}" />`,
    `<meta property="og:description" content="${esc(o.description)}" />`,
    `<meta property="og:image" content="${o.image}" />`,
    `<meta property="og:image:type" content="image/jpeg" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${esc(o.alt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(o.title)}" />`,
    `<meta name="twitter:description" content="${esc(o.description)}" />`,
    `<meta name="twitter:image" content="${o.image}" />`,
    `<meta name="twitter:image:alt" content="${esc(o.alt)}" />`,
  ];
}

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
    { "@context": "https://schema.org", "@type": "Organization", name: "Mentuni", url: SITE, logo: `${SITE}/icon-512.png` },
  ];
  return [
    `<link rel="canonical" href="${url(l)}" />`,
    alts,
    `<link rel="alternate" hreflang="x-default" href="${url("en")}" />`,
    `<meta name="keywords" content="${esc(c.seo.keywords)}" />`,
    ...social({ title: c.seo.ogTitle, description: c.seo.ogDescription, url: url(l), image: ogImage(l), alt: c.seo.ogTitle, locale: LOCALE[l] }),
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
    .replace(
      "<!--prerender-head-->",
      [
        `<link rel="canonical" href="${purl}" />`,
        alts,
        `<link rel="alternate" hreflang="x-default" href="${SITE}${privacyPathFor("en")}" />`,
        ...social({ title: d.metaTitle, description: d.metaDescription, url: purl, image: ogImage(`privacy-${l}`), alt: d.metaTitle, locale: LOCALE[l] }),
      ].join("\n    "),
    )
    .replace('<div id="root"></div>', `<div id="root"><noscript><h1>${esc(d.h1)}</h1></noscript></div>`);
  const out = join(dist, privacyPathFor(l), "index.html");
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, html);
}

// The root URL and any unknown path get the SPA shell, which redirects by browser language.
// Link previews do not run that script, so the shell carries the English tags and image.
{
  const c = CONTENT.en;
  const html = template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(c.seo.title)}</title>`)
    .replace(/<meta name="description"[^>]*>/, `<meta name="description" content="${esc(c.seo.description)}" />`)
    .replace(
      "<!--prerender-head-->",
      social({ title: c.seo.ogTitle, description: c.seo.ogDescription, url: `${SITE}/`, image: ogImage("en"), alt: c.seo.ogTitle, locale: LOCALE.en }).join("\n    "),
    );
  writeFileSync(join(dist, "index.html"), html);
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
