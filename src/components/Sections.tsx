import { useEffect, useState, type FormEvent } from "react";
import {
  ArrowRight, Briefcase, CalendarCheck, CalendarDays, Check, ClipboardCheck, Cog, Compass, FileText, Layers, Lightbulb,
  Loader2, Mail, Plus, ShieldCheck, SlidersHorizontal, Sparkles, UsersRound, Workflow,
} from "lucide-react";
import type { Content } from "../content";
import { COMPANY, CONTACT_EMAIL } from "../lib/config";
import { privacyPathFor, type Lang } from "../lib/i18n";
import Booking, { nextGroupsLine } from "./Booking";
import Landscape from "./Landscape";
import { openConsent } from "../lib/analytics";
import { LangSwitch } from "./Nav";
import { Btn, Eyebrow, headingCls, Kicker, Logo, PaperBall, Reveal, Rich, TORN_BOTTOM, TORN_TOP } from "./ui";

/* ------------------------------------------------------------------ hero */

export function Hero({ c, lang }: { c: Content; lang: Lang }) {
  return (
    <section id="top" className="px-3 pt-[60px] md:px-6">
      <Landscape className="mx-auto flex min-h-[840px] max-w-[1760px] justify-center rounded-3xl md:h-[calc(100vh-84px)] md:min-h-[740px] md:max-h-[820px]">
        <div className="relative z-10 mx-auto max-w-4xl px-6 pt-14 text-center md:pt-16">
          <h1 className={`${headingCls} text-[42px] text-ink sm:text-6xl md:text-[72px]`}>
            {c.hero.h1a}{c.hero.h1b && <> <br className="hidden sm:block" />{c.hero.h1b}</>}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-relaxed text-ink/85 md:text-[16px]">{c.hero.sub}</p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Btn href="#book" variant="dark">{c.ui.reserve} <ArrowRight className="h-4 w-4" /></Btn>
            <a href="#agenda" className="rounded-full px-4 py-2.5 text-[13px] font-medium text-ink/80 transition hover:bg-white/40">{c.ui.seeAgenda} ↓</a>
          </div>
          <p className="mt-4 text-[12px] text-ink/60">{nextGroupsLine(c, lang)}</p>
        </div>
      </Landscape>
      <ul className="mx-auto mt-5 flex max-w-4xl flex-wrap justify-center gap-2 px-2">
        {c.hero.facts.map((f) => (
          <li key={f} className="rounded-full bg-mist px-3.5 py-1.5 text-[12px] font-medium text-ink/70">{f}</li>
        ))}
      </ul>
    </section>
  );
}

/* ----------------------------------------------------------------- strip */

export function Marquee({ c }: { c: Content }) {
  const row = [...c.ticker, ...c.ticker];
  return (
    <section className="mx-auto flex max-w-6xl items-center gap-6 px-5 py-9" aria-hidden>
      <div className="w-24 shrink-0 text-[13px] font-semibold leading-tight text-ink md:w-32">{c.tickerLabel}</div>
      <div className="relative flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
        <div className="flex w-max animate-marquee items-center gap-12 hover:[animation-play-state:paused]">
          {row.map((t, i) => <span key={i} className="whitespace-nowrap font-serif text-[18px] text-ink/60">{t}</span>)}
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- outcome */

const OUTCOME_ICONS = [Layers, FileText, ClipboardCheck, Workflow, CalendarCheck];
const STEP_MS = 7000;

export function Outcome({ c }: { c: Content }) {
  const o = c.outcome;
  const [active, setActive] = useState(0);
  const [tick, setTick] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % o.items.length), STEP_MS);
    return () => clearTimeout(t);
  }, [active, tick, paused, o.items.length]);
  return (
    <section id="outcome" className="bg-mist">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-[1fr_1.15fr] md:py-28">
        <Reveal className="md:pt-6">
          <h2 className={`${headingCls} text-4xl text-ink md:text-[48px]`}>
            {o.h2a} <span className="text-primary">{o.h2b}</span>
          </h2>
          <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-ink/65">{o.intro}</p>
        </Reveal>
        <div className="space-y-2" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          {o.items.map((it, i) => {
            const on = i === active;
            const Icon = OUTCOME_ICONS[i];
            return (
              <button
                key={it.title}
                onClick={() => { setActive(i); setTick((t) => t + 1); }}
                aria-expanded={on}
                className={`relative w-full overflow-hidden rounded-xl text-left transition-all duration-500 ${on ? "bg-primary text-white shadow-[0_14px_40px_rgba(63,105,143,.3)]" : "bg-white/70 text-ink ring-1 ring-black/[.05] hover:bg-white"}`}
              >
                <div className="flex items-center gap-3 px-4 py-3.5">
                  <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${on ? "bg-white/15" : "bg-mist"}`}><Icon className={`h-4 w-4 ${on ? "text-white" : "text-ink/55"}`} /></span>
                  <span className="text-[15px] font-medium leading-snug">{it.title}</span>
                </div>
                <div className={`grid transition-[grid-template-rows] duration-500 ${on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                  <div className="overflow-hidden">
                    <p className="px-4 pb-3 pl-[60px] text-[13px] leading-relaxed text-white/80">{it.text}</p>
                    <div className="flex flex-wrap gap-1.5 px-4 pb-4 pl-[60px]">
                      {it.chips.map((ch) => <span key={ch} className="rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-medium">{ch}</span>)}
                    </div>
                  </div>
                </div>
                {on && !paused && <div key={`${active}-${tick}`} className="absolute bottom-0 left-0 h-0.5 bg-accent" style={{ animation: `progress ${STEP_MS}ms linear forwards` }} />}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- problem */

export function Problem({ c }: { c: Content }) {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-80 opacity-70 blur-3xl" style={{ background: "radial-gradient(40% 70% at 20% 0%, rgba(154,157,194,.5), transparent 70%), radial-gradient(40% 70% at 80% 0%, rgba(244,176,74,.35), transparent 70%), radial-gradient(40% 70% at 50% 0%, rgba(229,139,120,.35), transparent 70%)" }} />
      <div className="relative mx-auto max-w-3xl px-5 pt-24 text-center md:pt-32">
        <Reveal>
          <h2 className={`${headingCls} text-4xl text-ink md:text-[52px]`}>{c.problem.h2}</h2>
          {c.problem.p.map((p, i) => (
            <p key={i} className={`mx-auto mt-4 max-w-2xl text-[15px] leading-relaxed ${i === 2 ? "font-medium text-ink" : "text-ink/65"}`}><Rich text={p} /></p>
          ))}
        </Reveal>
      </div>
      <div className="relative mx-auto grid max-w-6xl gap-3 px-5 pb-20 pt-12 sm:grid-cols-3 md:pb-28">
        {c.problem.stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 80}>
            <div className="flex h-full min-h-[190px] flex-col justify-between gap-6 rounded-2xl bg-mist p-5">
              <div className={`${headingCls} text-6xl text-ink`}>{s.value}<span className="text-2xl text-ink/45">{s.suffix}</span></div>
              <div className="text-[13px] leading-snug text-ink/60">{s.label}</div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- agenda */

const AGENDA_ICONS = [Compass, SlidersHorizontal, Lightbulb, Briefcase, Cog, UsersRound];

export function Agenda({ c }: { c: Content }) {
  const a = c.agenda;
  return (
    <section id="agenda">
      <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
        <Reveal className="text-center">
          <Kicker>{a.eyebrow}</Kicker>
          <h2 className={`${headingCls} text-4xl text-ink md:text-[52px]`}>{a.h2a} <span className="text-ink/45">{a.h2b}</span></h2>
          <p className="mx-auto mt-5 max-w-2xl text-[15px] leading-relaxed text-ink/65"><Rich text={a.intro} /></p>
        </Reveal>
        <div className="mt-14 space-y-6 md:space-y-4">
          {a.rows.map((r, i) => {
            const Icon = AGENDA_ICONS[i];
            return (
              <div key={r.title}>
                {i === 3 && <div className="mb-6 flex items-center gap-4 text-[12px] text-ink/45 md:mb-4"><span className="h-px flex-1 bg-black/10" />{a.breakNote}<span className="h-px flex-1 bg-black/10" /></div>}
                <Reveal className="grid items-center gap-6 md:grid-cols-[1fr_1.1fr] md:gap-12 md:py-8">
                  <div className="md:pr-10">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10"><Icon className="h-4 w-4 text-primary" /></span>
                    <h3 className="mt-4 text-[26px] font-medium leading-tight tracking-tight">{r.title}</h3>
                    <p className="mt-3 max-w-md text-[14px] leading-relaxed text-ink/65">{r.text}</p>
                    <div className="mt-4 text-[13px] font-medium text-ink">{r.time}</div>
                  </div>
                  <div className="rounded-2xl bg-white p-4 shadow-[0_2px_30px_rgba(17,17,19,.06)] ring-1 ring-black/[.04] md:p-5">
                    <div className="mb-3 flex items-center justify-between border-b border-black/[.06] pb-3 text-[12px]">
                      <span className="font-medium">{r.title}</span>
                      <span className="rounded-full bg-mist px-2 py-0.5 font-mono text-ink/55">{r.time}</span>
                    </div>
                    <ul className="space-y-2">
                      {r.chips.map((ch, k) => (
                        <li key={ch} className={`flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-[13px] ${k === 0 ? "bg-primary text-white" : "bg-mist text-ink/75"}`}>
                          <span className={`flex h-4 w-4 items-center justify-center rounded-full ${k === 0 ? "bg-white/25" : "bg-primary/15"}`}><Check className={`h-2.5 w-2.5 ${k === 0 ? "text-white" : "text-primary"}`} strokeWidth={3.5} /></span>
                          {ch}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- method */

export function Method({ c }: { c: Content }) {
  const m = c.method;
  return (
    <section id="method" className="bg-mist">
    <div className="mx-auto max-w-6xl px-5 py-20 text-center md:py-28">
      <Reveal>
        <Kicker>{m.eyebrow}</Kicker>
        <h2 className={`${headingCls} text-4xl text-ink md:text-[52px]`}>{m.h2a} <span className="text-primary">{m.h2b}</span></h2>
        <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-relaxed text-ink/65">{c.quote.text} {c.quote.muted} {c.quote.sub}</p>
      </Reveal>
      <div className="mx-auto mt-14 flex max-w-4xl flex-col items-center gap-10 md:flex-row md:items-start md:justify-between md:gap-4">
        {m.steps.map((s, i) => (
          <div key={s.t} className="flex flex-col items-center md:flex-1 md:flex-row md:items-start">
            <Reveal delay={i * 120} className="flex w-56 flex-col items-center">
              <div className={`flex h-36 w-36 items-center justify-center rounded-full text-xl font-semibold tracking-tight shadow-[0_8px_40px_rgba(17,17,19,.08)] ring-1 ring-black/[.06] ${i === 2 ? "bg-primary text-white" : "bg-white text-ink"}`}>{s.t}</div>
              <p className="mt-5 text-[13px] leading-relaxed text-ink/60">{s.text}</p>
            </Reveal>
            {i < m.steps.length - 1 && <ArrowRight className="mx-4 mt-[62px] hidden h-5 w-5 shrink-0 text-ink/30 md:block" />}
          </div>
        ))}
      </div>
    </div>
    </section>
  );
}

/* -------------------------------------------------------------- audience */

export function Audience({ c }: { c: Content }) {
  const a = c.audience;
  return (
    <section>
      <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
        <Reveal className="text-center">
          <Kicker>{a.eyebrow}</Kicker>
          <h2 className={`${headingCls} text-4xl text-ink md:text-[52px]`}>{a.h2a} <span className="text-ink/45">{a.h2b}</span></h2>
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-[1.2fr_1fr]">
          {[
            { title: a.yesTitle, items: a.yes, yes: true, clip: TORN_BOTTOM[0] },
            { title: a.noTitle, items: a.no, yes: false, clip: TORN_BOTTOM[1] },
          ].map((col, n) => (
            <Reveal key={col.title} delay={n * 100}>
              <div className="bg-paper px-7 pb-14 pt-8" style={{ clipPath: col.clip }}>
                <h3 className="text-xl font-medium tracking-tight">{col.title}</h3>
                <ul className="mt-5 space-y-3.5">
                  {col.items.map((t) => (
                    <li key={t} className={`flex gap-3 text-[14px] leading-relaxed ${col.yes ? "text-ink/80" : "text-ink/60"}`}>
                      <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[12px] font-semibold ${col.yes ? "bg-primary text-white" : "bg-ink/10 text-ink/50"}`}>{col.yes ? <Check className="h-3 w-3" strokeWidth={3} /> : "×"}</span>{t}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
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
    <section id="plan" className="bg-mist"><div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
      <Reveal className="text-center">
        <Kicker>{p.eyebrow}</Kicker>
        <h2 className={`${headingCls} text-4xl text-ink md:text-[52px]`}>{p.h2a} <span className="text-primary">{p.h2b}</span></h2>
      </Reveal>
      <div className="mt-12 hidden h-[330px] gap-2 md:flex">
        {p.rows.map((r, i) => {
          const on = i === active;
          return (
            <button key={i} onClick={() => setActive(i)} onMouseEnter={() => setActive(i)} className={`relative overflow-hidden rounded-2xl text-left transition-[flex-grow] duration-500 ${on ? "flex-[5] bg-primary text-white" : "flex-1 bg-white text-ink/70 hover:bg-white/60"}`}>
              {on ? (
                <div className="flex h-full animate-rise flex-col justify-between p-6">
                  <div className="font-mono text-[12px] text-accent">{p.week} {i + 1}</div>
                  <div>
                    <div className="text-[11px] uppercase tracking-wide text-white/55">{p.focus}</div>
                    <div className="mt-1 text-2xl font-medium leading-snug tracking-tight">{r.focus}</div>
                    <div className="mt-6 text-[11px] uppercase tracking-wide text-white/55">{p.result}</div>
                    <div className="mt-1 flex items-start gap-2 text-[15px] text-white/90"><Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" strokeWidth={3} />{r.result}</div>
                  </div>
                </div>
              ) : (
                <div className="flex h-full flex-col items-center justify-between py-5">
                  <span className="font-mono text-[12px]">{i + 1}</span>
                  <span className="whitespace-nowrap rotate-180 text-[15px] font-medium [writing-mode:vertical-rl]">{p.week} {i + 1}</span>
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
            <div key={i} className={`overflow-hidden rounded-xl ${on ? "bg-primary text-white" : "bg-white"}`}>
              <button onClick={() => setActive(i)} className="flex w-full items-center gap-3 p-4 text-left" aria-expanded={on}>
                <span className={`font-mono text-[12px] ${on ? "text-accent" : "text-primary"}`}>{p.week} {i + 1}</span>
                <span className="flex-1 text-[14px] font-medium">{r.focus}</span>
                <Plus className={`h-4 w-4 transition-transform ${on ? "rotate-45" : ""}`} />
              </button>
              {on && <div className="flex items-start gap-2 px-4 pb-4 text-[13px] text-white/90"><Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" strokeWidth={3} />{r.result}</div>}
            </div>
          );
        })}
      </div>
      <p className="mt-8 text-center text-[13px] text-ink/60">{p.included}</p>
    </div></section>
  );
}

/* --------------------------------------------------------------- trainer */

export function Trainer({ c }: { c: Content }) {
  const t = c.trainer;
  const initials = t.name.split(" ").map((w) => w[0]).join("").slice(0, 2);
  return (
    <section id="trainer">
      <div className="mx-auto max-w-4xl px-5 py-20 md:py-28">
        <Reveal className="text-center">
          <Kicker>{t.eyebrow}</Kicker>
          <h2 className={`${headingCls} text-4xl text-ink md:text-[52px]`}>{t.h2a} <span className="text-ink/45">{t.h2b}</span></h2>
        </Reveal>
        <Reveal className="relative mt-14">
          <div className="absolute -top-3 left-6 right-24 h-10 -rotate-[0.6deg] bg-paper" style={{ clipPath: TORN_TOP }} />
          <div className="relative rounded-2xl bg-white p-7 shadow-[0_10px_50px_rgba(17,17,19,.08)] md:p-10">
            <div className="absolute -left-3 -top-5 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-[17px] font-semibold text-white shadow-lg ring-4 ring-white">{initials}</div>
            <div className="pt-4 md:pl-8">
              <div className="text-2xl font-medium tracking-tight">{t.name}</div>
              <div className="font-serif text-[15px] text-ink/60">{t.role}</div>
              <p className="mt-5 max-w-2xl text-[16px] leading-relaxed text-ink/75">{t.bio}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- details */

export function Details({ c, lang }: { c: Content; lang: Lang }) {
  const d = c.details;
  return (
    <section id="book" className="bg-mist">
      <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
        <Reveal className="text-center">
          <Kicker>{d.eyebrow}</Kicker>
          <h2 className={`${headingCls} text-4xl text-ink md:text-[52px]`}>{d.h2a} <span className="text-ink/45">{d.h2b}</span></h2>
        </Reveal>
        <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <dl className="divide-y divide-black/[.08] border-y border-black/[.08]">
              {d.rows.map(([k, v]) => (
                <div key={k} className="grid gap-1 py-4 sm:grid-cols-[140px_1fr] sm:gap-6">
                  <dt className="text-[13px] font-medium text-ink/50">{k}</dt>
                  <dd className="text-[14px] leading-relaxed text-ink/80">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-6 rounded-2xl bg-dark p-6 text-white">
              <div className="text-[12px] uppercase tracking-wide text-white/50">{d.priceLabel}</div>
              <div className={`${headingCls} mt-2 text-6xl`}>{d.price}</div>
                            <div className="mt-5 flex items-start gap-2 rounded-lg bg-white/5 p-3 text-[13px] text-white/80 ring-1 ring-white/10"><ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent" />{d.guarantee}</div>
            </div>
          </div>
          <div className="rounded-2xl bg-white p-6 md:p-8">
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
    <section id="faq">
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
        <aside className="h-fit rounded-2xl bg-mist p-6 md:mt-36">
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
    const { submitLead, validEmail } = await import("../lib/forms");
    if (!validEmail(email)) { setState("error"); return; }
    setState("sending");
    try { await submitLead("checklist", { email, pageLanguage: c.lang }); setState("done"); } catch { setState("error"); }
  }
  if (state === "done") return <p className="flex items-center gap-2 text-[14px] text-white/80"><Check className="h-4 w-4 text-accent" />{c.final.leadThanks}</p>;
  return (
    <form onSubmit={onSubmit} className="flex max-w-md flex-col gap-2 sm:flex-row" noValidate>
      <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder={c.final.leadPlaceholder} aria-label={c.final.leadPlaceholder} className="min-w-0 flex-1 rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-[14px] text-white outline-none placeholder:text-white/40 focus:border-accent" />
      <button type="submit" disabled={state === "sending"} className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-2.5 text-[13px] font-medium text-ink transition hover:bg-mist disabled:opacity-60">
        {state === "sending" && <Loader2 className="h-4 w-4 animate-spin" />}{c.final.leadButton}
      </button>
      {state === "error" && <span role="alert" className="sr-only">{c.ui.form.required}</span>}
    </form>
  );
}

export function Footer({ c, lang }: { c: Content; lang: Lang }) {
  const fi = c.final;
  return (
    <footer className="-mt-px bg-white">
      <div className="bg-dark pt-16 text-white md:pt-24" style={{ clipPath: TORN_TOP }}>
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 pb-16 pt-6 md:grid-cols-[1.5fr_1fr] md:pb-24">
          <div>
            <h2 className={`${headingCls} max-w-2xl text-4xl md:text-[56px]`}>{fi.h2a} <span className="text-accent">{fi.h2b}</span></h2>
            <div className="mt-8"><Btn href="#book" variant="light">{fi.cta}</Btn></div>
            <p className="mt-5 text-[12px] text-white/55">{nextGroupsLine(c, lang)}</p>
            <p className="mt-3 text-[13px] text-white/60">{fi.privateText} <a href={`mailto:${CONTACT_EMAIL}?subject=Private%20group`} className="text-white underline underline-offset-4 hover:text-accent">{fi.privateCta}</a></p>
          </div>
          <PaperBall className="mx-auto hidden w-64 -rotate-6 drop-shadow-[0_20px_40px_rgba(0,0,0,.5)] md:block" />
        </div>
        <div className="mx-auto max-w-6xl px-5 pb-12">
          <div className="rounded-2xl bg-white/5 p-6 ring-1 ring-white/10 md:flex md:items-center md:justify-between md:gap-8">
            <div className="mb-4 md:mb-0">
              <div className="flex items-center gap-2 text-[15px] font-medium"><Sparkles className="h-4 w-4 text-accent" />{fi.leadTitle}</div>
              <p className="mt-1 text-[13px] text-white/65"><Rich text={fi.leadText} /></p>
            </div>
            <LeadForm c={c} />
          </div>
        </div>
        <div className="mx-auto max-w-6xl px-5 pb-8">
          <div className="grid gap-10 border-t border-white/10 pt-10 md:grid-cols-[1.4fr_1fr_1fr]">
            <div>
              <Logo light className="h-7" />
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
                <li><button type="button" onClick={openConsent} className="text-[13px] text-white/85 hover:text-accent">{c.ui.consent.settings}</button></li>
              </ul>
            </div>
          </div>
          <div className="mt-10 flex flex-col gap-4 border-t border-white/10 pt-6 text-[12px] text-white/45 md:flex-row md:items-center md:justify-between">
            <span>© {new Date().getFullYear()} {COMPANY.name}</span>
            <LangSwitch lang={lang} dark />
          </div>
        </div>
      </div>
    </footer>
  );
}

/* --------------------------------------------------- floating reserve pill */

export function FloatingCta({ c }: { c: Content }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    let atBook = false;
    const on = () => setShow(window.scrollY > 480 && !atBook);
    const el = document.getElementById("book");
    const io = el ? new IntersectionObserver(([e]) => { atBook = e.isIntersecting; on(); }) : null;
    if (el && io) io.observe(el);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => { io?.disconnect(); window.removeEventListener("scroll", on); };
  }, []);
  return (
    <a href="#book" aria-label={c.ui.reserve} className={`fixed bottom-4 right-4 z-40 flex items-center gap-1 rounded-full bg-ink px-4 py-2.5 text-white shadow-[0_10px_40px_rgba(0,0,0,.35)] transition duration-500 ${show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"}`}>
      <span className="flex flex-col items-center px-1 text-[10px] leading-tight text-white/85"><CalendarDays className="h-4 w-4" />{c.ui.bookShort}</span>
    </a>
  );
}
