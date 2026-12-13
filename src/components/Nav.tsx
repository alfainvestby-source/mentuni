import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import type { Content } from "../content";
import { LANGS, LANG_NAME, pathFor, type Lang } from "../lib/i18n";
import { Btn, Logo } from "./ui";

export function LangSwitch({ lang, dark, pathFn = pathFor }: { lang: Lang; dark?: boolean; pathFn?: (l: Lang) => string }) {
  return (
    <div className={`flex items-center gap-0.5 text-[12px] font-medium ${dark ? "text-white/60" : "text-muted"}`} aria-label="Language">
      {LANGS.map((l) => (
        <a
          key={l}
          href={pathFn(l)}
          hrefLang={l}
          lang={l}
          title={LANG_NAME[l]}
          className={`rounded px-1.5 py-1 uppercase transition-colors ${l === lang ? (dark ? "bg-white/15 text-white" : "bg-mist text-ink") : dark ? "hover:text-white" : "hover:text-ink"}`}
        >
          {l}
        </a>
      ))}
    </div>
  );
}

export default function Nav({ c, lang }: { c: Content; lang: Lang }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 60);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center">
      <div
        className={`pointer-events-auto flex items-center justify-between gap-3 transition-all duration-500 ${
          scrolled
            ? "mt-2.5 w-[min(720px,calc(100%-24px))] rounded-xl border border-black/10 bg-white/95 p-1.5 pl-3 shadow-[0_8px_30px_rgba(15,23,42,0.12)] backdrop-blur"
            : "mt-0 w-full bg-white px-5 py-2.5 md:px-8"
        }`}
      >
        <a href="#top" aria-label="Mentuni"><Logo className={scrolled ? "h-5" : "h-6"} /></a>
        <nav className="hidden items-center gap-5 lg:flex">
          {c.nav.map((n) => (
            <a key={n.href} href={n.href} className="text-[13px] text-ink/60 transition-colors hover:text-ink">{n.label}</a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <LangSwitch lang={lang} />
          <a href="#book" className={`hidden rounded-md px-3.5 py-2 text-[13px] font-medium transition-colors sm:inline-flex ${scrolled ? "bg-ink text-white hover:bg-primary" : "border border-black/10 text-ink hover:bg-mist"}`}>
            {c.ui.reserve}
          </a>
          <button className="rounded-md p-2 lg:hidden" onClick={() => setOpen(!open)} aria-label={c.ui.menu} aria-expanded={open}>
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {open && (
        <div className="pointer-events-auto absolute top-16 w-[calc(100%-24px)] rounded-xl border border-black/10 bg-white p-3 shadow-xl lg:hidden">
          {c.nav.map((n) => (
            <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="block rounded-md px-3 py-2.5 text-sm hover:bg-mist">{n.label}</a>
          ))}
          <Btn href="#book" onClick={() => setOpen(false)} className="mt-2 w-full justify-center">{c.ui.reserve}</Btn>
        </div>
      )}
    </header>
  );
}
