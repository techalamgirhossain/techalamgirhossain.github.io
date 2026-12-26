/**
 * The waterline: the site's neon red surface. Three wave sheets drift at
 * different speeds. Pure SVG and CSS, and still when the visitor prefers
 * reduced motion.
 */
export function Waterline({ className = '' }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`waterline pointer-events-none ${className}`}>
      <svg viewBox="0 0 2880 120" preserveAspectRatio="none" className="wave wave-back">
        <path d="M0 52 C 240 12, 480 12, 720 52 S 1200 92, 1440 52 S 1920 12, 2160 52 S 2640 92, 2880 52 V120 H0 Z" />
      </svg>
      <svg viewBox="0 0 2880 120" preserveAspectRatio="none" className="wave wave-mid">
        <path d="M0 66 C 180 96, 360 96, 540 66 S 1080 36, 1440 66 S 1800 96, 1980 66 S 2520 36, 2880 66 V120 H0 Z" />
      </svg>
      <svg viewBox="0 0 2880 120" preserveAspectRatio="none" className="wave wave-front">
        <path d="M0 84 C 240 60, 480 60, 720 84 S 1200 108, 1440 84 S 1920 60, 2160 84 S 2640 108, 2880 84 V120 H0 Z" />
      </svg>
    </div>
  );
}

/** Rays of light falling through water. Used in the red water sections. */
export function LightRays() {
  return <div aria-hidden="true" className="light-rays pointer-events-none absolute inset-0" />;
}
