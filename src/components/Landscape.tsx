import { useEffect, useRef, type ReactNode } from "react";
import { Defs, Papers, SKY, Sun, SunDefs, VB } from "./paperscene";

/* Paper-cut mountains under a rising sun. Every ridge is its own sheet of paper that
   throws a soft shadow onto the sheets behind it (see mountains.ts, drawn back to front).
   The sheets sit in six depth groups. On load the sun climbs out from behind the ridge;
   while scrolling it keeps rising and the groups scale up from the bottom centre at
   different rates, so the camera seems to fly into the valley.
   Scroll progress is the CSS var --p (0 at the top, 1 once the hero is scrolled past). */

/* scroll growth and downward drift per depth group, back to front */
const GROUPS = [
  { sc: 0.05, ty: 0, delay: 0 },
  { sc: 0.12, ty: 2, delay: 0.1 },
  { sc: 0.24, ty: 8, delay: 0.2 },
  { sc: 0.4, ty: 20, delay: 0.3 },
  { sc: 0.62, ty: 36, delay: 0.4 },
  { sc: 0.95, ty: 60, delay: 0.5 },
];

function Layer({ g }: { g: number }) {
  const { sc, ty, delay } = GROUPS[g];
  const big = 1 + sc;
  return (
    <div
      className="pointer-events-none absolute bottom-0 will-change-transform"
      style={{
        width: `${big * 100}%`, height: `${big * 100}%`, left: `${-sc * 50}%`,
        transform: `translate3d(0, calc(var(--p, 0) * ${ty}px), 0) scale(calc((1 + var(--p, 0) * ${sc}) / ${big}))`,
        transformOrigin: "50% 100%",
      }}
    >
      <div className="h-full w-full" style={{ animation: `landrise 1.5s cubic-bezier(.2,.7,.2,1) ${delay}s both` }}>
        <svg viewBox={VB} preserveAspectRatio="xMidYMax slice" className="h-full w-full" aria-hidden>
          <Papers g={g} />
        </svg>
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
      style={{ background: SKY }}
    >
      <Defs />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[47%] md:h-[60%]">
        {/* sun: opens behind the ridge, rises on load, keeps rising with the scroll */}
        <svg viewBox={VB} preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full" aria-hidden>
          <SunDefs />
          <g style={{ animation: "sunrise 3s cubic-bezier(.25,.7,.25,1) .7s both" }}>
            <g style={{ transform: "translateY(calc(var(--p, 0) * -84px))" }}>
              <Sun />
            </g>
          </g>
        </svg>
        {GROUPS.map((_, g) => <Layer key={g} g={g} />)}
      </div>
      {children}
    </div>
  );
}
