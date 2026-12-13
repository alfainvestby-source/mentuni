import { useEffect, useRef, useState, type ReactNode } from "react";
import { X } from "lucide-react";

export const GRAIN =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)' opacity='.55'/></svg>\")";

export const headingCls = "font-medium tracking-[-0.045em] leading-[1.05]";

// Tiny inline markup: *italic* and **bold**.
export function Rich({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g).filter(Boolean);
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith("**") ? <strong key={i} className="font-medium text-inherit">{p.slice(2, -2)}</strong>
        : p.startsWith("*") ? <em key={i}>{p.slice(1, -1)}</em>
        : <span key={i}>{p}</span>,
      )}
    </>
  );
}

export function Eyebrow({ children, dark, left }: { children: ReactNode; dark?: boolean; left?: boolean }) {
  return (
    <div className={`mb-3 flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.14em] ${left ? "" : "justify-center"} ${dark ? "text-white/60" : "text-muted"}`}>
      <X className="h-3 w-3 text-accent" strokeWidth={3} />
      {children}
    </div>
  );
}

export function Btn({ href, children, variant = "dark", className = "", onClick }: { href: string; children: ReactNode; variant?: "dark" | "light" | "primary" | "accent"; className?: string; onClick?: () => void }) {
  const styles = {
    dark: "bg-ink text-white hover:bg-primary",
    light: "bg-white text-ink hover:bg-mist",
    primary: "bg-primary text-white hover:bg-primary-2",
    accent: "bg-accent text-ink hover:brightness-95",
  }[variant];
  return (
    <a href={href} onClick={onClick} className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[13px] font-medium shadow-sm transition ${styles} ${className}`}>
      {children}
    </a>
  );
}

export function Logo({ light, className = "h-7" }: { light?: boolean; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 font-semibold tracking-[-0.04em] ${light ? "text-white" : "text-ink"}`}>
      <svg viewBox="0 0 64 64" className={className} aria-hidden>
        <rect width="64" height="64" rx="14" fill={light ? "#fbbf24" : "#1e1b4b"} />
        <path d="M14 46V20l18 18 18-18v26" fill="none" stroke={light ? "#1e1b4b" : "#fbbf24"} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="text-[19px] leading-none">mentuni</span>
    </span>
  );
}

/* Serif eyebrow used above section headings. */
export function Kicker({ children, dark }: { children: ReactNode; dark?: boolean }) {
  return <div className={`mb-4 text-center font-serif text-[16px] ${dark ? "text-white/70" : "text-ink/80"}`}>{children}</div>;
}

/* Fades and lifts its children in the first time they scroll into view. */
export function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setShown(true); io.disconnect(); } }, { rootMargin: "0px 0px -8% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} style={{ transitionDelay: `${delay}ms` }} className={`transition duration-700 ease-out ${shown ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"} ${className}`}>
      {children}
    </div>
  );
}

/* Deterministic torn-paper edge as a CSS clip-path. */
function torn(seed: number, edge: "top" | "bottom", steps = 46, amp = 3.2) {
  let s = seed;
  const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const pts: string[] = [];
  if (edge === "bottom") {
    pts.push("0 0", "100% 0");
    for (let i = steps; i >= 0; i--) pts.push(`${((i / steps) * 100).toFixed(2)}% ${(100 - r() * amp).toFixed(2)}%`);
  } else {
    for (let i = 0; i <= steps; i++) pts.push(`${((i / steps) * 100).toFixed(2)}% ${(r() * amp).toFixed(2)}%`);
    pts.push("100% 100%", "0 100%");
  }
  return `polygon(${pts.join(",")})`;
}
export const TORN_BOTTOM = [torn(11, "bottom"), torn(29, "bottom")];
export const TORN_TOP = torn(7, "top", 70, 1.6);

/* Low-poly crumpled paper ball (decorative). */
export function PaperBall({ className = "" }: { className?: string }) {
  let s = 5;
  const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const O = 8;
  const outer = Array.from({ length: O }, (_, i) => { const a = (i / O) * Math.PI * 2 + 0.3; const k = 80 + r() * 18; return [100 + Math.cos(a) * k, 100 + Math.sin(a) * k] as const; });
  const inner = Array.from({ length: O }, (_, i) => { const a = (i / O) * Math.PI * 2 + 0.6; const k = 38 + r() * 18; return [100 + Math.cos(a) * k, 100 + Math.sin(a) * k] as const; });
  const tri: [readonly [number, number], readonly [number, number], readonly [number, number]][] = [];
  for (let i = 0; i < O; i++) {
    const j = (i + 1) % O;
    tri.push([outer[i], outer[j], inner[i]], [outer[j], inner[i], inner[j]], [[100, 100], inner[i], inner[j]]);
  }
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden>
      {tri.map((t, i) => {
        const l = Math.round(58 + r() * 40);
        return <polygon key={i} points={t.map((p) => p.map((n) => n.toFixed(1)).join(",")).join(" ")} fill={`hsl(240 6% ${l}%)`} stroke={`hsl(240 6% ${l}%)`} strokeWidth=".6" />;
      })}
    </svg>
  );
}
