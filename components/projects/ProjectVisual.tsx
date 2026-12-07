import type { Project } from '@/lib/content/types';

/**
 * Original, decorative diagrams used as project thumbnails. They illustrate
 * the kind of work (no screenshots of employer software, no invented data).
 */
export function ProjectVisual({ visual, className = '' }: { visual: Project['visual']; className?: string }) {
  return (
    <svg viewBox="0 0 480 300" className={className} aria-hidden="true" focusable="false" preserveAspectRatio="xMidYMid meet">
      <rect width="480" height="300" fill="var(--bg-2)" />
      <g stroke="var(--grid-line)" strokeWidth="1">
        {Array.from({ length: 11 }, (_, i) => (
          <line key={`v${i}`} x1={i * 48} y1="0" x2={i * 48} y2="300" />
        ))}
        {Array.from({ length: 7 }, (_, i) => (
          <line key={`h${i}`} x1="0" y1={i * 48} x2="480" y2={i * 48} />
        ))}
      </g>
      {visual === 'pipeline' ? <Pipeline /> : null}
      {visual === 'test-run' ? <TestRun /> : null}
      {visual === 'test-plan' ? <TestPlan /> : null}
      {visual === 'signal' ? <Signal /> : null}
    </svg>
  );
}

function Pipeline() {
  return (
    <g>
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${40 + i * 14} ${58 + i * 14})`}>
          <rect width="190" height="140" rx="6" fill="var(--surface)" stroke="var(--line-strong)" />
        </g>
      ))}
      <g transform="translate(68 86)">
        <path d="M20 118 C 50 92, 70 96, 92 70 S 130 40, 150 46" stroke="var(--ai)" strokeWidth="2" strokeDasharray="3 6" fill="none" />
        <rect x="128" y="20" width="42" height="64" stroke="var(--ai)" strokeWidth="2" fill="none" />
        <rect x="128" y="8" width="38" height="12" fill="var(--ai)" />
        <rect x="34" y="62" width="38" height="58" stroke="var(--qa)" strokeWidth="2" fill="none" />
        <rect x="34" y="50" width="34" height="12" fill="var(--qa)" />
      </g>
      <g stroke="var(--muted)" strokeWidth="1.5" fill="none">
        <path d="M290 150 H330" />
        <path d="M324 144 L330 150 L324 156" />
      </g>
      <g>
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x="346" y={88 + i * 34} width="96" height="22" rx="4" fill={i === 2 ? 'var(--ai)' : 'var(--surface)'} stroke="var(--line-strong)" />
        ))}
      </g>
    </g>
  );
}

function TestRun() {
  const rows = [150, 210, 120, 240, 180, 200];
  return (
    <g>
      <rect x="56" y="44" width="368" height="212" rx="10" fill="var(--surface)" stroke="var(--line-strong)" />
      <g fill="var(--line-strong)">
        <circle cx="78" cy="64" r="4" />
        <circle cx="92" cy="64" r="4" />
        <circle cx="106" cy="64" r="4" />
      </g>
      {rows.map((width, i) => (
        <g key={i} transform={`translate(80 ${92 + i * 26})`}>
          <path d="M0 6 L5 11 L14 0" stroke="var(--research)" strokeWidth="2.4" fill="none" />
          <rect x="26" y="0" width={width} height="10" rx="5" fill="var(--line-strong)" />
        </g>
      ))}
      <rect x="80" y="244" width="320" height="3" rx="1.5" fill="var(--line)" />
      <rect x="80" y="244" width="320" height="3" rx="1.5" fill="var(--qa)" />
    </g>
  );
}

function TestPlan() {
  return (
    <g>
      <rect x="64" y="48" width="352" height="204" rx="10" fill="var(--surface)" stroke="var(--line-strong)" />
      <rect x="64" y="48" width="352" height="34" rx="10" fill="var(--card)" />
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i} transform={`translate(84 ${98 + i * 30})`}>
          <rect width="16" height="16" rx="3" fill="none" stroke="var(--qa)" strokeWidth="2" />
          {i < 4 ? <path d="M3.5 8.5 L7 12 L13 4" stroke="var(--qa)" strokeWidth="2" fill="none" /> : null}
          <rect x="30" y="4" width={[180, 140, 210, 160, 120][i]} height="8" rx="4" fill="var(--line-strong)" />
          <rect x="260" y="4" width="48" height="8" rx="4" fill="var(--line)" />
        </g>
      ))}
    </g>
  );
}

function Signal() {
  return (
    <g fill="none">
      <path d="M40 240 H440" stroke="var(--line-strong)" />
      <path d="M40 60 V240" stroke="var(--line-strong)" />
      <path
        d="M40 224 C 90 220, 110 200, 140 150 S 190 70, 220 96 S 270 190, 310 200 S 380 214, 440 218"
        stroke="var(--research)"
        strokeWidth="2.5"
      />
      <path
        d="M40 230 C 100 228, 120 214, 150 182 S 200 120, 230 128 S 280 196, 320 206 S 390 222, 440 224"
        stroke="var(--qa)"
        strokeWidth="2.5"
        strokeDasharray="6 6"
      />
      <g fill="var(--research)">
        <circle cx="220" cy="96" r="4" />
      </g>
      <g fill="var(--qa)">
        <circle cx="230" cy="128" r="4" />
      </g>
    </g>
  );
}
