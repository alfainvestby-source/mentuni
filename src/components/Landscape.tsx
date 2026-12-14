import { useEffect, useRef, type ReactNode } from "react";
import { EXT, PAPERS, TILE_H, TILE_W } from "./mountains";

/* Paper-cut mountains under a rising sun. Every ridge is its own sheet of paper that
   throws a soft shadow onto the sheets behind it (see mountains.ts, drawn back to front).
   The sheets sit in six depth groups. On load the sun climbs out from behind the ridge;
   while scrolling it keeps rising and the groups scale up from the bottom centre at
   different rates, so the camera seems to fly into the valley.
   Scroll progress is the CSS var --p (0 at the top, 1 once the hero is scrolled past). */

const VB = `${-EXT} -170 ${TILE_W + EXT * 2} ${TILE_H + 180}`;
const SUN = { x: 347, y: 43, r: 121 };

/* scroll growth and downward drift per depth group, back to front */
const GROUPS = [
  { sc: 0.05, ty: 0, delay: 0 },
  { sc: 0.12, ty: 2, delay: 0.1 },
  { sc: 0.24, ty: 8, delay: 0.2 },
  { sc: 0.4, ty: 20, delay: 0.3 },
  { sc: 0.62, ty: 36, delay: 0.4 },
  { sc: 0.95, ty: 60, delay: 0.5 },
];

function Defs() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden focusable="false">
      <defs>
        <filter id="mtT" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.3" /></filter>
        <filter id="mtW" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="7" /></filter>
        {PAPERS.map((p, k) => (
          <g key={k}>
            <path id={`mp${k}`} d={p.d} />
            <linearGradient id={`mg${k}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={p.c0} />
              <stop offset=".5" stopColor={p.c1} />
              <stop offset="1" stopColor={p.c2} />
            </linearGradient>
            {p.clip && <clipPath id={`mc${k}`}><path d={p.clip} /></clipPath>}
          </g>
        ))}
      </defs>
    </svg>
  );
}

function Papers({ g }: { g: number }) {
  return (
    <>
      {PAPERS.map((p, k) =>
        p.g !== g ? null : (
          <g key={k}>
            {p.clip && (
              <g clipPath={`url(#mc${k})`}>
                <use href={`#mp${k}`} transform="translate(-1 -4)" fill="#46365e" fillOpacity=".34" filter="url(#mtW)" />
                <use href={`#mp${k}`} transform="translate(-.6 -1.6)" fill="#46365e" fillOpacity=".3" filter="url(#mtT)" />
              </g>
            )}
            <use href={`#mp${k}`} fill={`url(#mg${k})`} fillRule="evenodd" />
          </g>
        ),
      )}
    </>
  );
}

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
      style={{ background: "linear-gradient(180deg, #d6e3ec 0%, #e5e8ee 36%, #f1e6e4 60%, #f7e4d9 82%, #f6dfd2 100%)" }}
    >
      <Defs />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[47%] md:h-[60%]">
        {/* sun: opens behind the ridge, rises on load, keeps rising with the scroll */}
        <svg viewBox={VB} preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full" aria-hidden>
          <defs>
            <linearGradient id="mtSun" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#f7d472" />
              <stop offset=".55" stopColor="#f2a95c" />
              <stop offset="1" stopColor="#ea7a4b" />
            </linearGradient>
            <radialGradient id="mtGlow">
              <stop offset="0" stopColor="#fbd9b0" stopOpacity=".75" />
              <stop offset="1" stopColor="#fbd9b0" stopOpacity="0" />
            </radialGradient>
          </defs>
          <g style={{ animation: "sunrise 3s cubic-bezier(.25,.7,.25,1) .7s both" }}>
            <g style={{ transform: "translateY(calc(var(--p, 0) * -60px))" }}>
              <circle cx={SUN.x} cy={SUN.y} r={SUN.r * 1.5} fill="url(#mtGlow)" />
              <circle cx={SUN.x} cy={SUN.y} r={SUN.r} fill="url(#mtSun)" />
            </g>
          </g>
        </svg>
        {GROUPS.map((_, g) => <Layer key={g} g={g} />)}
      </div>
      {children}
    </div>
  );
}
