import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowRight, Check, Layers, FileText, ClipboardCheck, Workflow, CalendarCheck, Mail, Plus, ShieldCheck, Loader2, UserRound, Sparkles, Quote } from "lucide-react";
import type { Content } from "../content";
import { COMPANY, CONTACT_EMAIL } from "../lib/config";
import { privacyPathFor } from "../lib/i18n";
import { submitLead, validEmail } from "../lib/forms";
import type { Lang } from "../lib/i18n";
import { LangSwitch } from "./Nav";
import { nextGroupsLine } from "./Booking";
import Booking from "./Booking";
import { Btn, Eyebrow, GRAIN, headingCls, Logo, Rich } from "./ui";

/* ------------------------------------------------------------------ hero */

export function Hero({ c, lang }: { c: Content; lang: Lang }) {
  return (
    <section id="top" className="px-3 pt-[60px] md:px-6">
      <div className="relative flex min-h-[600px] items-center justify-center overflow-hidden rounded-2xl bg-dark md:h-[calc(100vh-84px)] md:max-h-[780px]">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(60% 70% at 15% 15%, rgba(79,70,229,.85), transparent 70%), radial-gradient(55% 65% at 90% 85%, rgba(251,191,36,.45), transparent 70%), radial-gradient(45% 50% at 75% 10%, rgba(99,102,241,.55), transparent 70%), linear-gradient(180deg, rgba(17,16,51,.9), rgba(17,16,51,.95))",
          }}
        />
        <div className="absolute inset-0 opacity-30 mix-blend-overlay" style={{ backgroundImage: GRAIN }} />
        <div className="relative z-10 mx-auto max-w-4xl px-6 py-24 text-center">
          <div className="mx-auto mb-6 inline-flex rounded-full bg-white/10 px-3.5 py-1.5 text-[12px] text-white/80 ring-1 ring-white/15 backdrop-blur">{c.hero.eyebrow}</div>
          <h1 className={`${headingCls} text-[40px] text-white sm:text-6xl md:text-[76px]`}>
            {c.hero.h1a} <br className="hidden sm:block" /><span className="text-accent">{c.hero.h1b}</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-[15px] leading-relaxed text-white/80 md:text-[16px]">{c.hero.sub}</p>
          <ul className="mx-auto mt-7 flex max-w-2xl flex-wrap justify-center gap-2">
            {c.hero.facts.map((f) => (
              <li key={f} className="rounded-md bg-white/10 px-2.5 py-1 font-mono text-[11px] uppercase tracking-wide text-white/85 ring-1 ring-white/15">{f}</li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Btn href="#book" variant="accent">{c.ui.reserve} <ArrowRight className="h-4 w-4" /></Btn>
            <Btn href="#agenda" variant="light">{c.ui.seeAgenda} ↓</Btn>
          </div>
          <p className="mt-5 text-[12px] text-white/60">{nextGroupsLine(c, lang)}</p>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- marquee */

export function Marquee({ c }: { c: Content }) {
  const row = [...c.ticker, ...c.ticker];
  return (
    <section className="py-10" aria-hidden>
      <div className="relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
        <div className="flex w-max animate-marquee items-center gap-10 hover:[animation-play-state:paused]">
          {row.map((t, i) => (
            <span key={i} className="flex items-center gap-10 whitespace-nowrap text-[15px] font-medium text-ink/45">
              {t} <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- outcome */

const OUTCOME_ICONS = [Layers, FileText, ClipboardCheck, Workflow, CalendarCheck];
const STEP_MS = 6000;

export function Outcome({ c }: { c: Content }) {
  const o = c.outcome;
  const [active, setActive] = useState(0);
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setActive((a) => (a + 1) % o.items.length), STEP_MS);
    return () => clearTimeout(t);
  }, [active, tick, o.items.length]);
  const Icon = OUTCOME_ICONS[active];
  const it = o.items[active];
  return (
    <section id="outcome" className="mx-auto max-w-6xl px-5 py-20 md:py-28">
      <div className="text-center">
        <Eyebrow>{o.eyebrow}</Eyebrow>
        <h2 className={`${headingCls} text-4xl md:text-[52px]`}>{o.h2a} <span className="text-muted">{o.h2b}</span></h2>
      </div>
      <div className="relative mt-12 h-[320px] overflow-hidden rounded-2xl border border-black/[.07] md:h-[380px]" style={{ backgroundImage: "radial-gradient(rgba(15,23,42,.07) 1px, transparent 1px)", backgroundSize: "16px 16px" }}>
        <div className="pointer-events-none absolute -left-20 bottom-0 h-48 w-96 rotate-[-20deg] rounded-full bg-accent/20 blur-3xl" />
        <div className="pointer-events-none absolute -right-10 top-0 h-40 w-80 rotate-[-20deg] rounded-full bg-primary/15 blur-3xl" />
        <div key={active} className="relative flex h-full animate-rise flex-col items-center justify-center gap-6 px-6">
          <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-white shadow-[0_12px_40px_rgba(79,70,229,.25)] ring-1 ring-black/5">
            <Icon className="h-9 w-9 text-primary" />
          </div>
          <div className="flex max-w-xl flex-wrap justify-center gap-2">
            {it.chips.map((ch, i) => (
              <span key={ch} className="animate-float rounded-full bg-white px-3 py-2 text-[12px] font-medium shadow-md ring-1 ring-black/5" style={{ animationDelay: `${i * 0.35}s` }}>
                <Check className="mr-1.5 inline h-3.5 w-3.5 text-emerald-600" strokeWidth={3} />{ch}
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-6 grid gap-6 md:grid-cols-5">
        {o.items.map((f, i) => (
          <button key={f.title} onClick={() => { setActive(i); setTick((t) => t + 1); }} className="group text-left" aria-pressed={i === active}>
            <div className="relative h-px bg-black/10">
              {i === active && <div key={`${active}-${tick}`} className="absolute inset-y-0 left-0 h-px bg-accent" style={{ animation: `progress ${STEP_MS}ms linear forwards` }} />}
            </div>
            <div className={`mt-4 text-[15px] font-medium leading-snug tracking-tight transition-colors ${i === active ? "text-ink" : "text-ink/35 group-hover:text-ink/60"}`}>{f.title}</div>
            <p className={`mt-2 text-[13px] leading-relaxed transition-colors ${i === active ? "text-ink/75" : "text-ink/30"}`}>{f.text}</p>
          </button>
        ))}
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- problem */

export function Problem({ c }: { c: Content }) {
  return (
    <section className="bg-dark text-white">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-[1fr_1.15fr] md:py-28">
        <div className="flex flex-col gap-6">
          <h2 className={`${headingCls} text-4xl md:text-[52px]`}>{c.problem.h2}</h2>
          {c.problem.p.map((p, i) => (
            <p key={i} className={`max-w-md text-[15px] leading-relaxed ${i === 2 ? "font-medium text-accent" : "text-white/65"}`}><Rich text={p} /></p>
          ))}
        </div>
        <div className="grid h-fit grid-cols-2 border-l border-t border-white/10">
          {c.problem.stats.map((s) => (
            <div key={s.label} className="flex min-h-[160px] flex-col justify-between gap-6 border-b border-r border-white/10 p-5 md:min-h-[190px]">
              <div className="text-[12px] leading-snug text-white/55">{s.label}</div>
              <div className={`${headingCls} text-5xl md:text-6xl`}>{s.value}<span className="text-2xl text-white/40 md:text-3xl">{s.suffix}</span></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------- agenda (sticky scroll) */

export function Agenda({ c }: { c: Content }) {
  const a = c.agenda;
  const ref = useRef<HTMLDivElement>(null);
  const [idx, setIdx] = useState(0);
  const [prog, setProg] = useState(0);
  useEffect(() => {
    const on = () => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - window.innerHeight)));
      setProg(p);
      setIdx(Math.min(a.rows.length - 1, Math.floor(p * a.rows.length)));
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); };
  }, [a.rows.length]);
  const r = a.rows[idx];
  return (
    <section id="agenda" className="bg-dark text-white">
      <div ref={ref} className="relative" style={{ height: `${a.rows.length * 80 + 20}vh` }}>
        <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
          <div className="mx-auto w-full max-w-6xl px-5">
            <Eyebrow dark>{a.eyebrow}</Eyebrow>
            <h2 className={`${headingCls} text-center text-4xl md:text-[52px]`}>{a.h2a} <span className="text-white/45">{a.h2b}</span></h2>
            <p className="mx-auto mt-4 hidden max-w-2xl text-center text-[14px] leading-relaxed text-white/60 md:block"><Rich text={a.intro} /></p>
            <div className="mt-8 grid items-center gap-8 md:mt-12 md:grid-cols-[1fr_1.1fr_auto] md:gap-12">
              <div key={`t${idx}`} className="animate-rise md:pr-6">
                <div className="font-mono text-[13px] text-accent">{r.time}</div>
                <h3 className="mt-2 text-2xl font-medium tracking-tight">{r.title}</h3>
                <p className="mt-4 text-[14px] leading-relaxed text-white/65 md:text-[15px]">{r.text}</p>
                {(idx === 2 || idx === 3) && <p className="mt-4 font-mono text-[11px] uppercase tracking-wide text-white/40">{a.breakNote}</p>}
              </div>
              <div key={`i${idx}`} className="relative aspect-[16/9] animate-rise overflow-hidden rounded-2xl sm:aspect-[6/5]">
                <div className="absolute inset-0" style={{ background: "radial-gradient(70% 80% at 20% 15%, rgba(79,70,229,.9), transparent 70%), radial-gradient(60% 70% at 85% 90%, rgba(251,191,36,.5), transparent 70%), rgb(30 27 75)" }} />
                <div className="absolute inset-0 opacity-25 mix-blend-overlay" style={{ backgroundImage: GRAIN }} />
                <div className="absolute inset-0 flex flex-col items-start justify-center gap-3 p-6 sm:p-10">
                  {r.chips.map((ch, i) => (
                    <div key={ch} className="animate-rise rounded-md bg-ink/90 px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-wide shadow-lg ring-1 ring-white/10" style={{ animationDelay: `${0.15 + i * 0.15}s`, marginLeft: `${i * 18}px` }}>
                      <span className="mr-2 inline-flex h-4 w-4 items-center justify-center rounded-sm bg-accent align-middle"><Check className="h-3 w-3 text-ink" strokeWidth={3} /></span>{ch}
                    </div>
                  ))}
                </div>
              </div>
              <div className="hidden flex-col items-center gap-3 font-mono text-[12px] text-white/40 md:flex">
                <span className="text-white">{String(idx + 1).padStart(2, "0")}</span>
                <div className="relative h-56 w-px bg-white/15"><div className="absolute left-0 top-0 w-px bg-white" style={{ height: `${prog * 100}%` }} /></div>
                <span>{String(a.rows.length).padStart(2, "0")}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- quote */

export function QuoteBand({ c }: { c: Content }) {
  return (
    <section className="border-b border-black/[.06] px-5 py-20 text-center md:py-28">
      <Quote className="mx-auto h-8 w-8 rotate-180 fill-accent/30 text-accent" />
      <p className={`${headingCls} mx-auto mt-6 max-w-3xl text-3xl md:text-[48px]`}>
        {c.quote.text} <span className="text-muted">{c.quote.muted}</span>
      </p>
      <p className="mx-auto mt-6 max-w-xl text-[14px] text-ink/60">{c.quote.sub}</p>
    </section>
  );
}

/* -------------------------------------------------------------- audience */

export function Audience({ c }: { c: Content }) {
  const a = c.audience;
  return (
    <section className="mx-auto max-w-6xl px-5 py-20 md:py-28">
      <div className="text-center">
        <Eyebrow>{a.eyebrow}</Eyebrow>
        <h2 className={`${headingCls} text-4xl md:text-[52px]`}>{a.h2a} <span className="text-muted">{a.h2b}</span></h2>
      </div>
      <div className="mt-12 grid gap-4 md:grid-cols-[1.2fr_1fr]">
        <div className="rounded-2xl bg-mist p-7">
          <h3 className="text-xl font-medium tracking-tight">{a.yesTitle}</h3>
          <ul className="mt-5 space-y-3">
            {a.yes.map((t) => (
              <li key={t} className="flex gap-3 text-[14px] leading-relaxed text-ink/75">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500"><Check className="h-3 w-3 text-white" strokeWidth={3} /></span>{t}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-black/10 p-7">
          <h3 className="text-xl font-medium tracking-tight">{a.noTitle}</h3>
          <ul className="mt-5 space-y-3">
            {a.no.map((t) => (
              <li key={t} className="flex gap-3 text-[14px] leading-relaxed text-ink/60">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-ink/10 text-[12px] font-semibold text-ink/50">×</span>{t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- method */

export function Method({ c }: { c: Content }) {
  const m = c.method;
  return (
    <section id="method" className="relative overflow-hidden text-white">
      <div className="absolute inset-0" style={{ background: "radial-gradient(70% 60% at 30% 10%, rgba(79,70,229,.8), transparent 70%), radial-gradient(60% 70% at 80% 90%, rgba(251,191,36,.35), transparent 70%), rgb(17 16 51)" }} />
      <div className="absolute inset-0 opacity-30 mix-blend-overlay" style={{ backgroundImage: GRAIN }} />
      <div className="relative mx-auto max-w-6xl px-5 py-20 md:py-28">
        <Eyebrow dark>{m.eyebrow}</Eyebrow>
        <h2 className={`${headingCls} text-center text-4xl md:text-[60px]`}>{m.h2a} <span className="text-accent">{m.h2b}</span></h2>
        <div className="mt-12 grid gap-3 md:grid-cols-3">
          {m.steps.map((s, i) => (
            <div key={s.t} className="rounded-xl bg-white p-6 text-ink shadow-xl">
              <div className="font-mono text-[12px] text-muted">{String(i + 1).padStart(2, "0")}</div>
              <h3 className="mt-6 text-2xl font-medium tracking-tight">{s.t}</h3>
              <p className="mt-3 text-[14px] leading-relaxed text-ink/65">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ plan */

export function Plan({ c }: { c: Content }) {
  const p = c.plan;
  const [active, setActive] = useState(0);
  return (
    <section id="plan" className="mx-auto max-w-6xl px-5 py-20 md:py-28">
      <div className="text-center">
        <Eyebrow>{p.eyebrow}</Eyebrow>
        <h2 className={`${headingCls} text-4xl md:text-[52px]`}>{p.h2a} <span className="text-muted">{p.h2b}</span></h2>
      </div>
      <div className="mt-12 hidden h-[340px] gap-2 md:flex">
        {p.rows.map((r, i) => {
          const on = i === active;
          return (
            <button key={i} onClick={() => setActive(i)} onMouseEnter={() => setActive(i)} className={`relative overflow-hidden rounded-xl text-left transition-[flex-grow] duration-500 ${on ? "flex-[5] bg-dark text-white" : "flex-1 bg-mist text-ink/70 hover:bg-mist/70"}`}>
              {on ? (
                <div className="flex h-full animate-rise flex-col justify-between p-6">
                  <div className="font-mono text-[12px] text-accent">{p.week} {i + 1}</div>
                  <div>
                    <div className="text-[11px] uppercase tracking-wide text-white/45">{p.focus}</div>
                    <div className="mt-1 text-2xl font-medium leading-snug tracking-tight">{r.focus}</div>
                    <div className="mt-6 text-[11px] uppercase tracking-wide text-white/45">{p.result}</div>
                    <div className="mt-1 flex items-start gap-2 text-[15px] text-white/85"><Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" strokeWidth={3} />{r.result}</div>
                  </div>
                </div>
              ) : (
                <div className="flex h-full flex-col items-center justify-between py-5">
                  <span className="font-mono text-[12px]">{i + 1}</span>
                  <span className="whitespace-nowrap text-[15px] font-medium [writing-mode:vertical-rl] rotate-180">{p.week} {i + 1}</span>
                </div>
              )}
            </button>
          );
        })}
      </div>
      <div className="mt-10 space-y-2 md:hidden">
        {p.rows.map((r, i) => {
          const on = i === active;
          return (
            <div key={i} className="overflow-hidden rounded-xl bg-mist">
              <button onClick={() => setActive(i)} className="flex w-full items-center gap-3 p-4 text-left" aria-expanded={on}>
                <span className="font-mono text-[12px] text-primary">{p.week} {i + 1}</span>
                <span className="flex-1 text-[14px] font-medium">{r.focus}</span>
                <Plus className={`h-4 w-4 transition-transform ${on ? "rotate-45" : ""}`} />
              </button>
              {on && <div className="flex items-start gap-2 px-4 pb-4 text-[13px] text-ink/70"><Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" strokeWidth={3} />{r.result}</div>}
            </div>
          );
        })}
      </div>
      <p className="mt-8 text-center text-[13px] text-ink/60">{p.included}</p>
    </section>
  );
}

/* --------------------------------------------------------------- trainer */

export function Trainer({ c }: { c: Content }) {
  const t = c.trainer;
  return (
    <section id="trainer" className="border-y border-black/[.06] bg-mist/60">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-20 md:grid-cols-[320px_1fr] md:py-28">
        <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-2xl bg-dark">
          <div className="absolute inset-0" style={{ background: "radial-gradient(70% 80% at 20% 15%, rgba(79,70,229,.9), transparent 70%), radial-gradient(60% 70% at 85% 90%, rgba(251,191,36,.5), transparent 70%)" }} />
          <UserRound className="relative h-24 w-24 text-white/80" strokeWidth={1.2} />
        </div>
        <div>
          <Eyebrow left>{t.eyebrow}</Eyebrow>
          <h2 className={`${headingCls} text-4xl md:text-[52px]`}>{t.h2a} <span className="text-muted">{t.h2b}</span></h2>
          <div className="mt-6 text-xl font-medium tracking-tight">{t.name}</div>
          <div className="text-[13px] text-muted">{t.role}</div>
          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-ink/70">{t.bio}</p>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- details */

export function Details({ c, lang }: { c: Content; lang: Lang }) {
  const d = c.details;
  return (
    <section id="book" className="relative overflow-hidden">
      <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
        <div className="text-center">
          <Eyebrow>{d.eyebrow}</Eyebrow>
          <h2 className={`${headingCls} text-4xl md:text-[52px]`}>{d.h2a} <span className="text-muted">{d.h2b}</span></h2>
        </div>
        <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <dl className="divide-y divide-black/[.08] border-y border-black/[.08]">
              {d.rows.map(([k, v]) => (
                <div key={k} className="grid gap-1 py-4 sm:grid-cols-[140px_1fr] sm:gap-6">
                  <dt className="text-[13px] font-medium text-muted">{k}</dt>
                  <dd className="text-[14px] leading-relaxed text-ink/80">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-6 rounded-2xl bg-dark p-6 text-white">
              <div className="text-[12px] uppercase tracking-wide text-white/50">{d.priceLabel}</div>
              <div className={`${headingCls} mt-2 text-6xl`}>{d.price} <span className="text-2xl text-white/50">{d.priceNote}</span></div>
              <div className="mt-2 text-[13px] text-white/60">{d.vat}</div>
              <div className="mt-5 flex items-start gap-2 rounded-lg bg-white/5 p-3 text-[13px] text-white/80 ring-1 ring-white/10"><ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent" />{d.guarantee}</div>
            </div>
          </div>
          <div className="rounded-2xl border border-black/10 bg-white p-6 shadow-sm md:p-8">
            <h3 className="mb-5 text-xl font-medium tracking-tight">{d.bookTitle}</h3>
            <Booking c={c} lang={lang} />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------- FAQ */

export function Faq({ c }: { c: Content }) {
  const f = c.faq;
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="border-t border-black/[.06]">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-[1fr_300px] md:py-28">
        <div>
          <Eyebrow left>{f.eyebrow}</Eyebrow>
          <h2 className={`${headingCls} text-4xl md:text-[52px]`}>{f.h2}</h2>
          <div className="mt-10">
            {f.items.map((it, i) => (
              <div key={it.q} className="border-b border-black/[.08]">
                <button onClick={() => setOpen(open === i ? null : i)} className="flex w-full items-center justify-between gap-6 py-5 text-left" aria-expanded={open === i}>
                  <span className="text-[16px] font-medium md:text-[17px]">{it.q}</span>
                  <Plus className={`h-5 w-5 shrink-0 transition-transform duration-300 ${open === i ? "rotate-45" : ""}`} />
                </button>
                <div className={`grid transition-[grid-template-rows] duration-300 ${open === i ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                  <div className="overflow-hidden"><p className="pb-5 pr-10 text-[14px] leading-relaxed text-ink/65">{it.a}</p></div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <aside className="h-fit rounded-xl bg-mist p-6 md:mt-36">
          <h3 className="text-lg font-medium leading-snug">{f.asideTitle}</h3>
          <p className="mt-3 text-[13px] leading-relaxed text-ink/60">{f.asideText}</p>
          <Btn href={`mailto:${CONTACT_EMAIL}`} className="mt-5"><Mail className="h-4 w-4" />{f.asideCta}</Btn>
        </aside>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------- CTA + footer */

function LeadForm({ c }: { c: Content }) {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validEmail(email)) { setState("error"); return; }
    setState("sending");
    try { await submitLead("checklist", { email, pageLanguage: c.lang }); setState("done"); } catch { setState("error"); }
  }
  if (state === "done") return <p className="flex items-center justify-center gap-2 text-[14px] text-white/80"><Check className="h-4 w-4 text-accent" />{c.final.leadThanks}</p>;
  return (
    <form onSubmit={onSubmit} className="mx-auto flex max-w-md flex-col gap-2 sm:flex-row" noValidate>
      <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder={c.final.leadPlaceholder} aria-label={c.final.leadPlaceholder} className="min-w-0 flex-1 rounded-md border border-white/15 bg-white/5 px-3 py-2.5 text-[14px] text-white placeholder:text-white/40 outline-none focus:border-accent" />
      <button type="submit" disabled={state === "sending"} className="inline-flex items-center justify-center gap-2 rounded-md bg-white px-4 py-2.5 text-[13px] font-medium text-ink transition hover:bg-mist disabled:opacity-60">
        {state === "sending" && <Loader2 className="h-4 w-4 animate-spin" />}{c.final.leadButton}
      </button>
      {state === "error" && <span role="alert" className="sr-only">{c.ui.form.required}</span>}
    </form>
  );
}

export function Footer({ c, lang }: { c: Content; lang: Lang }) {
  const fi = c.final;
  return (
    <footer className="relative overflow-hidden bg-dark text-white">
      <div className="relative mx-auto max-w-6xl px-5 pb-6 pt-24 text-center md:pt-32">
        <h2 className={`${headingCls} mx-auto max-w-3xl text-4xl md:text-[56px]`}>{fi.h2a} <span className="text-accent">{fi.h2b}</span></h2>
        <div className="mt-8 flex justify-center"><Btn href="#book" variant="accent">{fi.cta}</Btn></div>
        <p className="mt-5 text-[12px] text-white/55">{nextGroupsLine(c, lang)}</p>
        <p className="mt-6 text-[13px] text-white/60">{fi.privateText} <a href={`mailto:${CONTACT_EMAIL}?subject=Private%20group`} className="text-white underline underline-offset-4 hover:text-accent">{fi.privateCta}</a></p>
        <div className="mx-auto mt-14 max-w-xl rounded-2xl bg-white/5 p-6 ring-1 ring-white/10">
          <div className="flex items-center justify-center gap-2 text-[15px] font-medium"><Sparkles className="h-4 w-4 text-accent" />{fi.leadTitle}</div>
          <p className="mb-4 mt-2 text-[13px] text-white/65"><Rich text={fi.leadText} /></p>
          <LeadForm c={c} />
        </div>
      </div>
      <div className="relative px-3 pb-3 pt-16 md:px-6 md:pb-6">
        <div className="mx-auto max-w-[1400px] rounded-2xl bg-dark-2 p-6 md:p-10">
          <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
            <div>
              <Logo light className="h-8" />
              <p className="mt-4 max-w-xs text-[13px] leading-relaxed text-white/55">{c.ui.footer.tagline}</p>
            </div>
            <div>
              <div className="text-[10px] font-medium uppercase tracking-[0.14em] text-white/40">{c.ui.footer.workshop}</div>
              <ul className="mt-4 space-y-2.5">
                {c.ui.footer.links.map(([t, h]) => <li key={t}><a href={h} className="text-[13px] text-white/85 hover:text-accent">{t}</a></li>)}
              </ul>
            </div>
            <div>
              <div className="text-[10px] font-medium uppercase tracking-[0.14em] text-white/40">{c.ui.footer.contact}</div>
              <ul className="mt-4 space-y-2.5">
                <li><a href={`mailto:${CONTACT_EMAIL}`} className="text-[13px] text-white/85 hover:text-accent">{CONTACT_EMAIL}</a></li>
                <li className="text-[13px] leading-relaxed text-white/55">{COMPANY.name}<br />{COMPANY.address}</li>
                <li><a href={privacyPathFor(lang)} className="text-[13px] text-white/85 hover:text-accent">{c.ui.footer.privacy}</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-6 text-[12px] text-white/45 md:flex-row md:items-center md:justify-between">
            <span>© {new Date().getFullYear()} {COMPANY.name}</span>
            <LangSwitch lang={lang} dark />
          </div>
        </div>
      </div>
    </footer>
  );
}
