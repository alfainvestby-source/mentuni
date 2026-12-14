import { useEffect } from "react";
import { CONTENT } from "../content";
import Consent from "../components/Consent";
import Nav from "../components/Nav";
import { Agenda, Audience, Details, Faq, FloatingCta, Footer, Hero, Marquee, Method, Outcome, Plan, Problem, Trainer } from "../components/Sections";
import { LOCALE, type Lang } from "../lib/i18n";

export default function Landing({ lang }: { lang: Lang }) {
  const c = CONTENT[lang];
  useEffect(() => {
    document.documentElement.lang = LOCALE[lang].slice(0, 2);
    document.title = c.seo.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", c.seo.description);
  }, [lang, c]);
  return (
    <div className="min-h-screen bg-white font-sans text-ink antialiased">
      <Nav c={c} lang={lang} />
      <main>
        <Hero c={c} lang={lang} />
        <Marquee c={c} />
        <Problem c={c} />
        <Outcome c={c} />
        <Agenda c={c} />
        <Method c={c} />
        <Audience c={c} />
        <Plan c={c} />
        <Trainer c={c} />
        <Details c={c} lang={lang} />
        <Faq c={c} />
      </main>
      <Footer c={c} lang={lang} />
      <FloatingCta c={c} />
      <Consent lang={lang} />
    </div>
  );
}
