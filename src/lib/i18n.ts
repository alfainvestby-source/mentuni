export const LANGS = ["et", "fi", "en"] as const;
export type Lang = (typeof LANGS)[number];

export const SITE = "https://www.mentuni.com";

export const SLUGS: Record<Lang, string> = {
  en: "ai-workshop-for-ceos",
  et: "tehisintellekti-koolitus-juhtidele",
  fi: "tekoalykoulutus-toimitusjohtajille",
};

export const PRIVACY_SLUGS: Record<Lang, string> = {
  en: "privacy-policy",
  et: "privaatsuspoliitika",
  fi: "tietosuojaseloste",
};
export const privacyPathFor = (l: Lang) => `/${l}/${PRIVACY_SLUGS[l]}`;

export const LOCALE: Record<Lang, string> = { en: "en", et: "et-EE", fi: "fi-FI" };
export const LANG_NAME: Record<Lang, string> = { en: "English", et: "Eesti", fi: "Suomi" };

export const pathFor = (l: Lang) => `/${l}/${SLUGS[l]}`;

export function detectLang(): Lang {
  const pref = typeof navigator !== "undefined" ? navigator.languages ?? [navigator.language] : [];
  for (const p of pref) {
    const code = p.slice(0, 2).toLowerCase();
    if ((LANGS as readonly string[]).includes(code)) return code as Lang;
  }
  return "en";
}
