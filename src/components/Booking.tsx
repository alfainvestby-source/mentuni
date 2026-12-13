import { useState, type FormEvent } from "react";
import { CalendarDays, Check, Loader2 } from "lucide-react";
import type { Content } from "../content";
import { CONTACT_EMAIL, SESSIONS, type City } from "../lib/config";
import { submitLead, validEmail } from "../lib/forms";
import { LOCALE, privacyPathFor, type Lang } from "../lib/i18n";

const fmtDate = (iso: string, lang: Lang) =>
  new Intl.DateTimeFormat(LOCALE[lang], { day: "numeric", month: "long", year: "numeric" }).format(new Date(iso));

export function nextGroupsLine(c: Content, lang: Lang) {
  const open = SESSIONS.filter((s) => s.seatsLeft > 0).slice(0, 3);
  if (!open.length) return c.ui.noDates;
  return `${c.ui.nextGroups} ${open.map((s) => `${c.ui.cities[s.city]}, ${fmtDate(s.date, lang)}`).join(" · ")}. ${c.ui.onlySeats}`;
}

const field = "w-full rounded-md border border-black/15 bg-white px-3 py-2.5 text-[14px] text-ink outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20";

export default function Booking({ c, lang }: { c: Content; lang: Lang }) {
  const f = c.ui.form;
  const [sessionId, setSessionId] = useState<string>("");
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [msg, setMsg] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data: Record<string, string> = {};
    fd.forEach((v, k) => { data[k] = String(v); });
    if (!data.name?.trim() || !validEmail(data.email ?? "")) { setState("error"); setMsg(f.required); return; }
    if (sessionId) {
      const s = SESSIONS.find((x) => x.id === sessionId);
      if (s) data.group = `${s.city} ${s.date} ${s.lang}`;
    }
    data.pageLanguage = lang;
    setState("sending");
    try {
      await submitLead("booking", data);
      setState("done");
    } catch {
      setState("error");
      setMsg(`${f.error} ${CONTACT_EMAIL}`);
    }
  }

  if (state === "done") {
    return (
      <div className="flex items-start gap-3 rounded-xl bg-emerald-50 p-5 text-[14px] text-emerald-900 ring-1 ring-emerald-200">
        <Check className="mt-0.5 h-5 w-5 shrink-0" /> {f.thanks}
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4" noValidate>
      {SESSIONS.length > 0 ? (
        <fieldset>
          <legend className="mb-2 text-[12px] font-medium uppercase tracking-wide text-muted">{c.ui.pickGroup}</legend>
          <div className="grid gap-2 sm:grid-cols-2">
            {SESSIONS.map((s) => (
              <label key={s.id} className={`cursor-pointer rounded-lg border p-3 text-[13px] transition ${sessionId === s.id ? "border-primary bg-primary/5 ring-1 ring-primary" : "border-black/10 hover:border-black/25"}`}>
                <input type="radio" name="session" className="sr-only" checked={sessionId === s.id} onChange={() => setSessionId(s.id)} />
                <div className="flex items-center gap-2 font-medium"><CalendarDays className="h-4 w-4 text-primary" /> {fmtDate(s.date, lang)}</div>
                <div className="mt-1 text-muted">{c.ui.cities[s.city as City]} · {s.lang.toUpperCase()} · {s.seatsLeft > 0 ? c.ui.seatsLeft(s.seatsLeft) : c.ui.full}</div>
              </label>
            ))}
          </div>
        </fieldset>
      ) : (
        <div className="rounded-lg bg-mist p-4">
          <div className="text-[14px] font-medium">{c.ui.noGroupsTitle}</div>
          <p className="mt-1 text-[13px] leading-relaxed text-ink/65">{c.ui.noGroupsText}</p>
        </div>
      )}
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block"><span className="mb-1 block text-[12px] text-muted">{f.name}</span><input name="name" autoComplete="name" required className={field} /></label>
        <label className="block"><span className="mb-1 block text-[12px] text-muted">{f.email}</span><input name="email" type="email" autoComplete="email" required className={field} /></label>
        <label className="block"><span className="mb-1 block text-[12px] text-muted">{f.company}</span><input name="company" autoComplete="organization" className={field} /></label>
        <label className="block"><span className="mb-1 block text-[12px] text-muted">{f.role}</span><input name="role" autoComplete="organization-title" className={field} /></label>
        <label className="block"><span className="mb-1 block text-[12px] text-muted">{f.format}</span>
          <select name="format" className={field} defaultValue="online">
            {(["tallinn", "helsinki", "online"] as const).map((k) => <option key={k} value={k}>{c.ui.cities[k]}</option>)}
          </select>
        </label>
        <label className="block"><span className="mb-1 block text-[12px] text-muted">{f.language}</span>
          <select name="language" className={field} defaultValue={lang}>
            <option value="et">Eesti</option><option value="fi">Suomi</option><option value="en">English</option>
          </select>
        </label>
        <label className="block sm:col-span-2"><span className="mb-1 block text-[12px] text-muted">{f.tool}</span>
          <select name="tool" className={field} defaultValue="help">
            <option value="claude">{f.toolOptions.claude}</option><option value="chatgpt">{f.toolOptions.chatgpt}</option><option value="help">{f.toolOptions.help}</option>
          </select>
        </label>
        <label className="block sm:col-span-2"><span className="mb-1 block text-[12px] text-muted">{f.focus}</span><textarea name="focus" rows={2} className={field} /></label>
      </div>
      <label className="flex items-start gap-2 text-[13px] text-ink/75">
        <input type="checkbox" name="privateGroup" value="yes" className="mt-0.5 h-4 w-4 accent-[rgb(79,70,229)]" /> {f.privateGroup}
      </label>
      <p className="text-[12px] text-muted">{f.privacyNote} <a href={privacyPathFor(lang)} className="underline underline-offset-2 hover:text-ink">{f.privacyLink}</a></p>
      {state === "error" && <p role="alert" className="text-[13px] text-red-600">{msg}</p>}
      <button type="submit" disabled={state === "sending"} className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-[14px] font-medium text-white shadow-sm transition hover:bg-primary-2 disabled:opacity-60">
        {state === "sending" ? (<><Loader2 className="h-4 w-4 animate-spin" /> {f.sending}</>) : f.submit}
      </button>
    </form>
  );
}
