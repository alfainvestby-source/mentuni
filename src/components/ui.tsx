import type { ReactNode } from "react";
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
    <a href={href} onClick={onClick} className={`inline-flex items-center gap-2 rounded-md px-4 py-2.5 text-[13px] font-medium shadow-sm transition ${styles} ${className}`}>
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
