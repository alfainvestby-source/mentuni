import { useEffect, useRef, type ReactNode } from "react";

/* Paper-cut mountains under a rising sun. The sun starts almost hidden behind the
   ridge and climbs as the page scrolls, while the layers scale up from the bottom
   centre at different rates, so the view seems to fly into the valley.
   Scroll progress is the CSS var --p (0 at the top, 1 once the hero is scrolled past). */

type Shape = { d: string; fill: string };
type LayerDef = { id: string; sc: number; ty: number; sway: number; delay: number; shadow: string; shapes: Shape[] };

const LAYERS: LayerDef[] = [
  {
    id: "a", sc: 0.1, ty: 0, sway: 19, delay: 0, shadow: "0 -3px 8px rgba(90,80,110,.10)",
    shapes: [
      { d: "M0 330 C120 270 200 210 300 205 C380 200 440 250 520 300 C600 345 680 380 800 385 C920 380 1000 340 1080 300 C1160 250 1230 215 1320 225 C1420 240 1500 290 1600 300 L1600 600 L0 600Z", fill: "#f1d3d8" },
      { d: "M980 600 C1000 470 1100 330 1240 238 C1330 228 1420 262 1490 300 C1540 312 1580 332 1600 345 L1600 600Z", fill: "#f9eeee" },
    ],
  },
  {
    id: "b", sc: 0.2, ty: 8, sway: 16, delay: 0.08, shadow: "0 -4px 12px rgba(80,70,110,.16)",
    shapes: [
      { d: "M40 600 L120 524 C190 456 270 384 332 302 L386 214 C400 206 410 210 420 222 L520 322 C580 374 640 412 690 470 L720 600Z", fill: "#9fa2c8" },
      { d: "M386 214 L332 302 C302 342 272 376 236 404 C290 402 330 420 352 452 C380 390 392 300 386 214Z", fill: "#b9bbda" },
      { d: "M386 214 C396 292 412 372 452 432 L650 432 C600 390 540 350 420 222Z", fill: "#7f84ae" },
      { d: "M760 600 L900 500 C980 442 1060 382 1130 324 C1150 306 1166 306 1182 322 L1300 402 C1390 452 1520 500 1600 545 L1600 600Z", fill: "#f1c0a6" },
      { d: "M1166 306 L1210 420 C1230 480 1250 540 1262 600 L1500 600 C1470 520 1380 450 1262 380Z", fill: "#bf8792" },
    ],
  },
  {
    id: "c", sc: 0.34, ty: 18, sway: 14, delay: 0.16, shadow: "0 -5px 14px rgba(60,70,110,.2)",
    shapes: [
      { d: "M0 505 C100 470 220 480 320 522 C400 552 500 562 560 600 L0 600Z", fill: "#86a9c3" },
      { d: "M180 600 C250 540 360 500 470 506 C560 510 624 542 664 600Z", fill: "#47739a" },
      { d: "M320 536 C380 502 456 498 526 514 C476 520 424 536 384 566Z", fill: "#8cc3cc" },
      { d: "M690 600 C800 560 960 502 1120 492 C1300 482 1460 502 1600 472 L1600 600Z", fill: "#55809f" },
      { d: "M1040 506 C1100 482 1170 480 1224 490 C1170 498 1110 508 1052 526Z", fill: "#8cc3cc" },
    ],
  },
  {
    id: "d", sc: 0.52, ty: 30, sway: 12, delay: 0.24, shadow: "0 -6px 16px rgba(70,60,90,.2)",
    shapes: [
      { d: "M0 560 C80 540 180 545 260 570 L300 600 L0 600Z", fill: "#a9c2d8" },
      { d: "M900 600 C1050 562 1250 540 1400 520 C1500 508 1560 505 1600 500 L1600 600Z", fill: "#b392a6" },
      { d: "M640 600 C760 572 920 562 1040 577 C1160 592 1260 590 1340 562 L1600 542 L1600 600Z", fill: "#f1e5ea" },
    ],
  },
  {
    id: "e", sc: 0.78, ty: 44, sway: 10, delay: 0.32, shadow: "0 -7px 18px rgba(80,50,60,.24)",
    shapes: [
      { d: "M0 600 L0 520 C100 500 240 520 360 570 C420 595 460 600 500 600Z", fill: "#e9aaa0" },
      { d: "M120 600 C250 562 420 562 560 600Z", fill: "#f1c3ba" },
      { d: "M1100 600 C1200 572 1360 548 1600 542 L1600 600Z", fill: "#b3736f" },
      { d: "M1250 600 C1350 572 1480 562 1600 572 L1600 600Z", fill: "#e7a29e" },
    ],
  },
  {
    id: "f", sc: 1.1, ty: 64, sway: 9, delay: 0.4, shadow: "0 -8px 20px rgba(70,40,50,.28)",
    shapes: [
      { d: "M0 600 L0 560 C60 582 140 596 220 600Z", fill: "#9c625f" },
      { d: "M1380 600 C1470 582 1550 576 1600 582 L1600 600Z", fill: "#a06a68" },
    ],
  },
];

function Layer({ l, i }: { l: LayerDef; i: number }) {
  return (
    <div
      className="absolute inset-x-[-4%] bottom-0 h-[62%] will-change-transform"
      style={{ transform: `translate3d(0, calc(var(--p, 0) * ${l.ty}px), 0) scale(calc(1 + var(--p, 0) * ${l.sc}))`, transformOrigin: "50% 100%" }}
    >
      <div className="h-full w-full" style={{ animation: `land 1.6s cubic-bezier(.2,.7,.2,1) ${l.delay}s both` }}>
        <div className="h-full w-full" style={{ animation: `sway ${l.sway}s ease-in-out ${-i * 3}s infinite alternate` }}>
          <svg viewBox="0 0 1600 600" preserveAspectRatio="none" className="h-full w-full" style={{ filter: `drop-shadow(${l.shadow})` }} aria-hidden>
            {l.shapes.map((s, k) => <path key={k} d={s.d} fill={s.fill} />)}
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
        const p = Math.min(1, Math.max(0, window.scrollY / (el.offsetHeight * 0.85)));
        el.style.setProperty("--p", p.toFixed(4));
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, []);
  return (
    <div
      ref={ref}
      className={`relative overflow-hidden ${className}`}
      style={{ ["--d" as string]: "clamp(120px, 17vw, 250px)", background: "linear-gradient(180deg, #d4e2ec 0%, #e5e8ee 34%, #f3e4e2 60%, #f8dccd 82%)" }}
    >
      {/* sun: starts with only its top edge above the ridge, ends almost fully visible */}
      <div
        className="pointer-events-none absolute left-1/2 rounded-full"
        style={{
          width: "var(--d)", height: "var(--d)", bottom: "calc(62% * 0.26)",
          marginLeft: "calc(var(--d) / -2)",
          transform: "translateY(calc(var(--d) * (0.70 - var(--p, 0) * 0.80))) scale(calc(1 + var(--p, 0) * 0.12))",
          background: "linear-gradient(180deg, #f8d56e 0%, #f5b255 55%, #f08b50 100%)",
          boxShadow: "0 0 90px 30px rgba(250,196,130,.45), 0 0 200px 80px rgba(250,206,170,.3)",
        }}
      />
      <div className="absolute inset-0">{LAYERS.map((l, i) => <Layer key={l.id} l={l} i={i} />)}</div>
      {children}
    </div>
  );
}
