import { Waterline } from '@/components/sections/Sea';

/**
 * Hero backdrop: a spark falls towards a neon red water surface, leaving one
 * ripple. The credentials band below continues the same water. Pure SVG and
 * CSS, no JavaScript; everything rests when the visitor prefers reduced motion.
 */
export function HeroBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="hero-sky absolute inset-0" />
      <div className="spark-lane hidden lg:block">
        <span className="spark" />
        <span className="ripple" />
      </div>
      <Waterline className="absolute inset-x-0 bottom-0" />
    </div>
  );
}
