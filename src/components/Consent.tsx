import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { CONTENT } from "../content";
import { getChoice, initAnalytics, onOpenConsent, setChoice, type Choice } from "../lib/analytics";
import { privacyPathFor, type Lang } from "../lib/i18n";

/* Analytics consent banner. Accept and Decline carry the same weight. It shows until the
   visitor has chosen, and again when a "Cookie settings" link is used. */
export default function Consent({ lang }: { lang: Lang }) {
  const t = CONTENT[lang].ui.consent;
  const [open, setOpen] = useState(() => getChoice() === null);
  useEffect(() => {
    initAnalytics();
    return onOpenConsent(() => setOpen(true));
  }, []);
  if (!open) return null;
  const choose = (v: Choice) => {
    setChoice(v);
    setOpen(false);
  };
  const btn = "rounded-full px-5 py-2.5 text-[13px] font-medium transition";
  return (
    <div
      role="dialog"
      aria-label={t.settings}
      className="fixed inset-x-3 bottom-3 z-50 rounded-2xl bg-white p-5 text-ink shadow-[0_18px_60px_rgba(31,36,51,.25)] ring-1 ring-black/[.06] md:inset-x-auto md:bottom-5 md:left-5 md:w-[400px]"
    >
      <p className="text-[13px] leading-relaxed text-ink/80">
        {t.text}{" "}
        <Link to={privacyPathFor(lang)} className="underline underline-offset-2 hover:text-primary">{t.privacy}</Link>
      </p>
      <div className="mt-4 flex gap-2">
        <button type="button" onClick={() => choose("granted")} className={`${btn} bg-ink text-white hover:bg-ink/85`}>{t.accept}</button>
        <button type="button" onClick={() => choose("denied")} className={`${btn} bg-mist text-ink hover:bg-paper`}>{t.decline}</button>
      </div>
    </div>
  );
}
