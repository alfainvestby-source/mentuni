import { useEffect, useRef, type ReactNode } from "react";

/* Painted, grainy landscape. Three layers drift on their own and, as the page
   scrolls, rise and grow towards the viewer (CSS var --p, 0 at top to 1). */

type Shape = { d: string; fill: string; o?: number };
const LAYERS: { id: string; ty: number; sc: number; sway: number; delay: number; shapes: Shape[] }[] = [
  {
    id: "far", ty: 0, sc: 0.22, sway: 17, delay: 0,
    shapes: [
      { d: "M0 108 C300 92 600 98 900 108 S1400 98 1600 112 L1600 520 L0 520Z", fill: "#b7aee0" },
      { d: "M0 68 C400 52 1200 52 1600 68 L1600 132 L0 132Z", fill: "#f3a3b6" },
      { d: "M380 124 C520 72 760 72 900 106 C1000 130 1000 152 900 178 L380 178Z", fill: "#4e9a78" },
      { d: "M1000 142 C1150 82 1400 72 1600 102 L1600 230 L1000 230Z", fill: "#f29a6b" },
      { d: "M0 132 C120 92 300 96 420 142 L420 270 L0 270Z", fill: "#2f7d55" },
    ],
  },
  {
    id: "mid", ty: 0, sc: 0.5, sway: 13, delay: 0.12,
    shapes: [
      { d: "M420 190 C620 150 900 150 1080 200 L1060 340 C880 306 640 314 440 346Z", fill: "#e29b16" },
      { d: "M1000 520 C1040 300 1180 150 1380 130 C1500 120 1560 150 1600 180 L1600 520Z", fill: "#f28c5e" },
      { d: "M1120 330 C1280 290 1460 290 1600 320 L1600 404 C1450 382 1280 392 1180 424Z", fill: "#b8ab96" },
      { d: "M0 150 C180 140 380 190 520 280 C560 310 540 350 480 372 L0 372Z", fill: "#17704a" },
      { d: "M0 244 C200 218 420 252 560 302 L520 342 C380 302 200 292 0 322Z", fill: "#e24d1b" },
    ],
  },
  {
    id: "near", ty: 0, sc: 0.95, sway: 10, delay: 0.24,
    shapes: [
      { d: "M240 520 C330 380 520 300 760 290 C920 285 1010 330 1090 380 C1200 440 1290 480 1340 520Z", fill: "#f7c61a" },
      { d: "M1020 360 C1120 330 1260 350 1420 420 C1500 455 1560 490 1600 520 L1280 520 C1210 450 1110 400 1020 360Z", fill: "#b79be3" },
      { d: "M1050 382 C1120 360 1180 370 1232 402 C1180 412 1110 412 1050 382Z", fill: "#ef9fc6" },
      { d: "M0 300 C200 290 460 330 640 390 C720 420 740 450 700 482 C520 502 200 492 0 482Z", fill: "#10a56b" },
      { d: "M0 470 C260 455 540 465 800 520 L0 520Z", fill: "#2d4a2b" },
      { d: "M1250 520 C1330 440 1480 410 1600 440 L1600 520Z", fill: "#19b26b" },
    ],
  },
];

function Layer({ l, i }: { l: (typeof LAYERS)[number]; i: number }) {
  const fid = `grain-${l.id}`;
  return (
    <div
      className="absolute inset-x-[-5%] bottom-0 h-[44%] will-change-transform"
      style={{ transform: `translate3d(0, calc(var(--p, 0) * ${l.ty}px), 0) scale(calc(1 + var(--p, 0) * ${l.sc}))`, transformOrigin: "50% 100%" }}
    >
      <div className="h-full w-full" style={{ animation: `land 1.5s cubic-bezier(.2,.7,.2,1) ${l.delay}s both` }}>
        <div className="h-full w-full" style={{ animation: `sway ${l.sway}s ease-in-out ${-i * 4}s infinite alternate` }}>
          <svg viewBox="0 0 1600 520" preserveAspectRatio="none" className="h-full w-full" aria-hidden>
            <defs>
              <filter id={fid} x="-2%" y="-2%" width="104%" height="104%" colorInterpolationFilters="sRGB">
                <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="2" seed={3 + i} result="warp" />
                <feDisplacementMap in="SourceGraphic" in2="warp" scale="14" xChannelSelector="R" yChannelSelector="G" result="shape" />
                <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={9 + i} result="fine" />
                <feDisplacementMap in="shape" in2="fine" scale="5" xChannelSelector="G" yChannelSelector="B" result="rough0" />
                <feGaussianBlur in="rough0" stdDeviation="1.1" result="rough" />
                <feTurbulence type="fractalNoise" baseFrequency="1.3" numOctaves="1" seed={21 + i} result="sp" />
                <feColorMatrix in="sp" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 11 -6.2" result="light" />
                <feColorMatrix in="sp" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -11 5.6" result="dark" />
                <feComposite in="light" in2="rough" operator="in" result="l2" />
                <feComposite in="dark" in2="rough" operator="in" result="d2" />
                <feColorMatrix in="l2" type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 .2 0" result="l3" />
                <feColorMatrix in="d2" type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 .12 0" result="d3" />
                <feMerge><feMergeNode in="rough" /><feMergeNode in="l3" /><feMergeNode in="d3" /></feMerge>
              </filter>
            </defs>
            <g filter={`url(#${fid})`}>
              {l.shapes.map((s, k) => <path key={k} d={s.d} fill={s.fill} opacity={s.o ?? 1} />)}
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}

export default function Landscape({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const update = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = ref.current;
        if (!el) return;
        const p = Math.min(1, Math.max(0, window.scrollY / (el.offsetHeight * 0.9)));
        el.style.setProperty("--p", p.toFixed(4));
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, []);
  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`} style={{ background: "linear-gradient(180deg, #4f8fd6 0%, #6aa4de 30%, #a9c9ec 52%, #f5d9cc 66%)" }}>
      <div className="absolute inset-0">{LAYERS.map((l, i) => <Layer key={l.id} l={l} i={i} />)}</div>
      {children}
    </div>
  );
}
