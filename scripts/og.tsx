// Renders the social share images (public/og/*.jpg, one per language for the landing page
// and the privacy policy) and the icon set (favicon.ico, apple-touch-icon.png, icon-512.png)
// with headless Chromium. Run it by hand after changing hero copy, the logo or the scene:
//
//   npx tsx scripts/og.tsx
//
// Playwright with Chromium and the Inter font must be installed on the machine; neither is a
// project dependency. The results are committed, so `npm run build` and the deploy do not
// need any of this. Text comes from src/content, colours from src/index.css.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { join } from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { StaticScene, SKY } from "../src/components/paperscene";
import { CONTENT } from "../src/content";
import { PRIVACY } from "../src/content/privacy";
import { COMPANY } from "../src/lib/config";
import { LANGS, type Lang } from "../src/lib/i18n";

const root = process.cwd();
const pub = join(root, "public");
const W = 1200;
const H = 630;
const SCENE_H = 340; // height of the mountain scene at the bottom of the card
const SUN_LIFT = 14; // scene units; a little above the hero's resting position so the sun reads in thumbnails

const css = readFileSync(join(root, "src/index.css"), "utf8");
const tok = (name: string, alpha = 1) => {
  const m = css.match(new RegExp(`--${name}:\\s*(\\d+) (\\d+) (\\d+)`));
  if (!m) throw new Error(`colour token --${name} not found in src/index.css`);
  return `rgb(${m[1]} ${m[2]} ${m[3]} / ${alpha})`;
};

// The three logo shapes, read from the favicon so there is one copy to maintain.
const favicon = readFileSync(join(pub, "favicon.svg"), "utf8");
const markPaths = [...favicon.matchAll(/<path d="([^"]+)" fill="([^"]+)"/g)].map((m) => `<path d="${m[1]}" fill="${m[2]}"/>`).join("");
if (!markPaths) throw new Error("no logo paths found in public/favicon.svg");
const mark = (h: number) => `<svg viewBox="108 123 772 312" height="${h}" xmlns="http://www.w3.org/2000/svg">${markPaths}</svg>`;

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function card(body: string) {
  const scene = renderToStaticMarkup(<StaticScene sunLift={SUN_LIFT} />);
  return `<!doctype html><html><head><meta charset="utf-8"><style>
  * { box-sizing: border-box; }
  html, body { margin: 0; }
  body { width: ${W}px; height: ${H}px; position: relative; overflow: hidden; background: ${SKY};
    font-family: Inter, system-ui, sans-serif; color: ${tok("ink")}; -webkit-font-smoothing: antialiased; }
  .scene { position: absolute; left: 0; right: 0; bottom: 0; height: ${SCENE_H}px; }
  .bar { position: absolute; top: 46px; left: 64px; right: 64px; display: flex; align-items: center; justify-content: space-between; }
  .brand { display: flex; align-items: center; gap: 12px; font-size: 33px; font-weight: 600; letter-spacing: -0.03em; }
  .url { font-size: 22px; font-weight: 500; color: ${tok("muted")}; }
  .copy { position: absolute; left: 0; right: 0; top: 116px; text-align: center; }
  .kicker { display: inline-block; margin-bottom: 18px; font-size: 20px; font-weight: 600; letter-spacing: .14em; text-transform: uppercase; color: ${tok("primary")}; }
  h1 { margin: 0; font-weight: 500; letter-spacing: -0.045em; line-height: 1.05; white-space: nowrap; }
  .pills { display: flex; justify-content: center; gap: 12px; margin-top: 30px; }
  .pill { background: ${tok("mist", 0.85)}; border-radius: 999px; padding: 9px 20px; font-size: 21px; font-weight: 500; color: ${tok("ink", 0.72)}; }
  .line { margin-top: 26px; font-size: 24px; font-weight: 500; color: ${tok("muted")}; }
</style></head><body>
<div class="scene">${scene}</div>
<div class="bar"><div class="brand">${mark(30)}<span>mentuni</span></div><div class="url">mentuni.com</div></div>
<div class="copy">${body}</div>
<script>
  // Shrink the headline until it fits on one line.
  (() => {
    const h = document.querySelector("h1"), span = h.firstElementChild;
    let s = 98; h.style.fontSize = s + "px";
    while (span.offsetWidth > 1040 && s > 52) { s -= 2; h.style.fontSize = s + "px"; }
  })();
</script></body></html>`;
}

function landing(l: Lang) {
  const f = CONTENT[l].hero.facts;
  const pills = [f[0], f[1], f[2], f[4]].map((t) => `<span class="pill">${esc(t)}</span>`).join("");
  const c = CONTENT[l].hero;
  return card(`<h1><span style="display:inline-block">${esc((c.h1a + " " + c.h1b).trim())}</span></h1><div class="pills">${pills}</div>`);
}

function privacy(l: Lang) {
  const d = PRIVACY[l];
  const kicker = d.metaTitle.split(" | ")[0];
  return card(`<div class="kicker">${esc(kicker)}</div><h1><span style="display:inline-block">${esc(d.h1)}</span></h1><div class="line">${esc(COMPANY.name)}</div>`);
}

// Icon: logo on the blush paper colour, full bleed so Google's round crop and iOS's rounded
// mask both look right. public/favicon.svg draws the same thing.
const iconSvg = readFileSync(join(pub, "favicon.svg"));
const iconHtml = (px: number) =>
  `<!doctype html><body style="margin:0"><img width="${px}" height="${px}" style="display:block" src="data:image/svg+xml;base64,${iconSvg.toString("base64")}"></body>`;

function ico(images: { size: number; data: Buffer }[]) {
  const head = Buffer.alloc(6);
  head.writeUInt16LE(1, 2);
  head.writeUInt16LE(images.length, 4);
  let offset = 6 + 16 * images.length;
  const dir = images.map(({ size, data }) => {
    const e = Buffer.alloc(16);
    e[0] = size; e[1] = size;
    e.writeUInt16LE(1, 4); e.writeUInt16LE(32, 6);
    e.writeUInt32LE(data.length, 8); e.writeUInt32LE(offset, 12);
    offset += data.length;
    return e;
  });
  return Buffer.concat([head, ...dir, ...images.map((i) => i.data)]);
}

async function main() {
  const { chromium } = createRequire(import.meta.url)("playwright");
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: W, height: H } });
  page.on("pageerror", (e: Error) => console.error("page error:", e.message));
  mkdirSync(join(pub, "og"), { recursive: true });

  for (const l of LANGS) {
    for (const [name, html] of [[l, landing(l)], [`privacy-${l}`, privacy(l)]] as const) {
      await page.setViewportSize({ width: W, height: H });
      await page.setContent(html);
      await page.evaluate(() => document.fonts.ready);
      writeFileSync(join(pub, "og", `${name}.jpg`), await page.screenshot({ type: "jpeg", quality: 92 }));
      console.log("og", name);
    }
  }

  const shot = async (px: number) => {
    await page.setViewportSize({ width: px, height: px });
    await page.setContent(iconHtml(px));
    return (await page.screenshot({ type: "png" })) as Buffer;
  };
  writeFileSync(join(pub, "apple-touch-icon.png"), await shot(180));
  writeFileSync(join(pub, "icon-512.png"), await shot(512));
  const sizes: { size: number; data: Buffer }[] = [];
  for (const size of [16, 32, 48]) sizes.push({ size, data: await shot(size) });
  writeFileSync(join(pub, "favicon.ico"), ico(sizes));
  console.log("icons");
  await browser.close();
}

main();
