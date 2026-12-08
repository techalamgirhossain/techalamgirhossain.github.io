/**
 * Hero backdrop: an engineering grid with three faint tracking trajectories,
 * each ending in a small bounding box, as a multi-object tracker would draw
 * them. Pure SVG and CSS, no JavaScript. The trails drift very slowly and stop
 * when the visitor prefers reduced motion.
 */
export function HeroBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="blueprint absolute inset-0 [mask-image:radial-gradient(ellipse_at_70%_40%,black_20%,transparent_75%)]" />
      <svg
        className="absolute inset-0 hidden h-full w-full opacity-60 md:block dark:opacity-70"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <g stroke="var(--qa)" strokeOpacity="0.28" strokeWidth="1.25" strokeDasharray="2 10" strokeLinecap="round">
          <path className="animate-drift" d="M760 960 C 820 880, 900 840, 880 760 S 820 640, 884 560" />
          <path className="animate-drift" d="M1500 40 C 1420 120, 1320 60, 1262 130 S 1200 210, 1196 150" />
          <path className="animate-drift" d="M620 -40 C 660 40, 760 60, 790 130 S 760 230, 800 250" />
        </g>
        <g strokeWidth="1.5">
          <rect x="860" y="500" width="48" height="56" stroke="var(--qa)" strokeOpacity="0.4" />
          <rect x="1172" y="96" width="44" height="52" stroke="var(--ai)" strokeOpacity="0.38" />
          <rect x="776" y="190" width="44" height="50" stroke="var(--research)" strokeOpacity="0.38" />
        </g>
        <g fontFamily="var(--font-jetbrains-mono), monospace" fontSize="11" fill="var(--muted)" fillOpacity="0.55">
          <text x="860" y="492">id 07</text>
          <text x="1172" y="88">id 12</text>
          <text x="776" y="182">id 03</text>
        </g>
      </svg>
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-bg" />
    </div>
  );
}
