import type { ReactNode } from 'react';

/** Title block at the top of every inner page. */
export default function PageHeader({ kicker, title, children }: { kicker?: string; title: string; children?: ReactNode }) {
  return (
    <header className="container-page pt-12 md:pt-20">
      {kicker ? <p className="label text-xl">{kicker}</p> : null}
      <h1
        className={`mt-2 tracking-tight text-ink ${
          // Long titles (such as the full thesis title) get a smaller size.
          title.length > 60 ? 'max-w-[34ch] text-[clamp(1.9rem,4vw,3rem)] leading-[1.1]' : 'max-w-[18ch] text-[clamp(2.6rem,7vw,4.75rem)] leading-[1]'
        }`}
      >
        {title}
      </h1>
      {children ? <div className="mt-6 max-w-[66ch] space-y-3 text-lg">{children}</div> : null}
    </header>
  );
}
