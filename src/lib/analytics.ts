/* Google Analytics 4, loaded only after the visitor accepts it in the cookie banner.
   Until then no Google script is requested and no cookie is set. The choice is kept in
   localStorage under KEY. Google signals and ad personalisation stay off. If you change
   what is collected here, update the privacy policy in src/content/privacy.ts. */

export const GA_ID = "G-2DH7JHLH2V";
const KEY = "mentuni-analytics";
const OPEN_EVENT = "mentuni:consent-open";

export type Choice = "granted" | "denied";

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag: (...args: unknown[]) => void;
    [key: `ga-disable-${string}`]: boolean | undefined;
  }
}

export function getChoice(): Choice | null {
  try {
    const v = localStorage.getItem(KEY);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
}

let loaded = false;

function load() {
  window[`ga-disable-${GA_ID}`] = false;
  if (loaded) return;
  loaded = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag(..._args: unknown[]) {
    // gtag.js expects the arguments object itself, not an array.
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", GA_ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(s);
}

function unload() {
  window[`ga-disable-${GA_ID}`] = true; // stops any further hits on this page
  const names = ["_ga", `_ga_${GA_ID.replace("G-", "")}`];
  const host = location.hostname;
  const domains = [host, `.${host}`, `.${host.split(".").slice(-2).join(".")}`];
  for (const n of names) for (const d of domains) document.cookie = `${n}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=${d}`;
}

/* Call once on startup: starts analytics again for visitors who accepted earlier. */
export function initAnalytics() {
  if (getChoice() === "granted") load();
}

export function setChoice(v: Choice) {
  try {
    localStorage.setItem(KEY, v);
  } catch {
    /* private mode: the choice just lasts for this page view */
  }
  if (v === "granted") load();
  else unload();
}

/* Reopens the banner, for the "Cookie settings" links. */
export const openConsent = () => window.dispatchEvent(new Event(OPEN_EVENT));
export const onOpenConsent = (fn: () => void) => {
  window.addEventListener(OPEN_EVENT, fn);
  return () => window.removeEventListener(OPEN_EVENT, fn);
};
