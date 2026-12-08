/**
 * The AH. monogram: an A and an H joined by one shared crossbar, with a
 * square full stop in the quality accent. Drawn with strokes so it scales
 * from the favicon to the footer. public/icons/logo.svg is the same mark.
 */
export function LogoMark({ size = 32, className = '' }: { size?: number; className?: string }) {
  return (
    <svg
      viewBox="0 0 40 32"
      width={(size * 40) / 32}
      height={size}
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <g fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="square" strokeLinejoin="miter">
        <path d="M3 29 L11 3 L19 29" />
        <path d="M23 3 V29 M34 3 V29" />
        <path d="M6.1 19 H34" />
      </g>
      <rect x="36.4" y="25.6" width="3.6" height="3.6" fill="var(--qa)" />
    </svg>
  );
}
