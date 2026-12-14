import { EXT, PAPERS, TILE_H, TILE_W } from "./mountains";

/* The paper-cut scene shared by the animated hero (Landscape.tsx) and the static social
   images (scripts/og.tsx). mountains.ts holds the sheets back to front; each one throws a
   soft shadow onto the sheets behind it. */

export const VB = `${-EXT} -170 ${TILE_W + EXT * 2} ${TILE_H + 180}`;
export const SUN = { x: 347, y: 43, r: 121 };
export const SKY = "linear-gradient(180deg, #d6e3ec 0%, #e5e8ee 36%, #f1e6e4 60%, #f7e4d9 82%, #f6dfd2 100%)";
export const DEPTH_GROUPS = 6;

/* Hidden defs: blur filters plus every sheet's path, gradient and shadow clip. */
export function Defs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden focusable="false">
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

/* Sun gradient and glow, to go inside the svg that draws the sun. */
export function SunDefs() {
  return (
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
  );
}

export function Sun() {
  return (
    <>
      <circle cx={SUN.x} cy={SUN.y} r={SUN.r * 1.5} fill="url(#mtGlow)" />
      <circle cx={SUN.x} cy={SUN.y} r={SUN.r} fill="url(#mtSun)" />
    </>
  );
}

/* The sheets of one depth group, each with its shadow underneath. */
export function Papers({ g }: { g: number }) {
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

/* The whole scene at rest, filling its positioned parent. `sunLift` raises the sun by that
   many scene units. */
export function StaticScene({ sunLift = 0 }: { sunLift?: number }) {
  return (
    <>
      <Defs />
      <svg viewBox={VB} preserveAspectRatio="xMidYMax slice" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} aria-hidden>
        <SunDefs />
        <g transform={`translate(0 ${-sunLift})`}><Sun /></g>
        {Array.from({ length: DEPTH_GROUPS }, (_, g) => <Papers key={g} g={g} />)}
      </svg>
    </>
  );
}
