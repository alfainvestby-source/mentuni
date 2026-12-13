import { CONTACT_EMAIL } from "./config";

export type Lead = Record<string, string>;

// Posts to VITE_FORM_ENDPOINT (JSON) when set. Otherwise opens the visitor's mail
// app with the details filled in, so no request is ever silently lost.
export async function submitLead(kind: "booking" | "checklist", data: Lead): Promise<"sent" | "mailto"> {
  const payload = { kind, ...data, page: location.href, at: new Date().toISOString() };
  const endpoint = import.meta.env.VITE_FORM_ENDPOINT as string | undefined;
  if (endpoint) {
    const r = await fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    if (!r.ok) throw new Error(`form endpoint ${r.status}`);
    return "sent";
  }
  const body = Object.entries(data).map(([k, v]) => `${k}: ${v}`).join("\n");
  const subject = kind === "booking" ? "Workshop booking request" : "CEO AI Setup Checklist request";
  location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  return "mailto";
}

export const validEmail = (s: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s.trim());
