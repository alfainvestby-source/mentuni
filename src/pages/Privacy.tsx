import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { PRIVACY } from "../content/privacy";
import Consent from "../components/Consent";
import { LangSwitch } from "../components/Nav";
import { Logo, headingCls } from "../components/ui";
import { openConsent } from "../lib/analytics";
import { LOCALE, pathFor, privacyPathFor, type Lang } from "../lib/i18n";

// Turns bare URLs into links.
function Linked({ text }: { text: string }) {
  return (
    <>
      {text.split(/(https?:\/\/[^\s)]+)/g).map((p, i) =>
        /^https?:\/\//.test(p) ? <a key={i} href={p} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2">{p}</a> : <span key={i}>{p}</span>,
      )}
    </>
  );
}

export default function Privacy({ lang }: { lang: Lang }) {
  const d = PRIVACY[lang];
  useEffect(() => {
    document.documentElement.lang = LOCALE[lang].slice(0, 2);
    document.title = d.metaTitle;
    document.querySelector('meta[name="description"]')?.setAttribute("content", d.metaDescription);
    window.scrollTo(0, 0);
  }, [lang, d]);
  return (
    <div className="min-h-screen bg-white text-ink antialiased">
      <header className="border-b border-black/[.06]">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-5 py-3">
          <Link to={pathFor(lang)} aria-label="Mentuni"><Logo className="h-6" /></Link>
          <LangSwitch lang={lang} pathFn={privacyPathFor} />
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-5 py-12 md:py-20">
        <Link to={pathFor(lang)} className="mb-8 inline-flex items-center gap-1.5 text-[13px] text-muted hover:text-ink"><ArrowLeft className="h-4 w-4" />{d.back}</Link>
        <h1 className={`${headingCls} text-4xl md:text-5xl`}>{d.h1}</h1>
        <p className="mt-3 text-[13px] text-muted">{d.updated}</p>
        {d.sections.map((s) => (
          <section key={s.h} className="mt-10">
            <h2 className="text-xl font-medium tracking-tight">{s.h}</h2>
            {s.p?.map((t, i) => <p key={i} className="mt-3 text-[15px] leading-relaxed text-ink/75"><Linked text={t} /></p>)}
            {s.ul && (
              <ul className="mt-3 list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-ink/75">
                {s.ul.map((t) => <li key={t}>{t}</li>)}
              </ul>
            )}
            {s.after?.map((t, i) => <p key={`a${i}`} className="mt-4 text-[15px] leading-relaxed text-ink/75"><Linked text={t} /></p>)}
            {s.consentButton && (
              <button type="button" onClick={openConsent} className="mt-4 rounded-full bg-mist px-5 py-2.5 text-[13px] font-medium text-ink transition hover:bg-paper">{d.cookieSettings}</button>
            )}
          </section>
        ))}
      </main>
      <Consent lang={lang} />
    </div>
  );
}
