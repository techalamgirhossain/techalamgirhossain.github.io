import { Award, BookOpenText, FileDown, Globe2, GraduationCap, MapPin, ScanSearch } from 'lucide-react';
import Link from 'next/link';
import { creativeWorks } from '@/content/creative/creative';
import { experience } from '@/content/experience/experience';
import { contact, profile } from '@/content/profile/profile';
import { publications } from '@/content/publications/publications';
import { thesis } from '@/content/projects/thesis';
import { ProjectCard } from '@/components/projects/ProjectCard';
import { PipelineStrip } from '@/components/research/PipelineStrip';
import { PublicationEntry } from '@/components/research/PublicationEntry';
import { ContactCta } from '@/components/sections/ContactCta';
import { HeroBackground } from '@/components/sections/HeroBackground';
import { LightRays, Waterline } from '@/components/sections/Sea';
import { Portrait } from '@/components/sections/Portrait';
import { SkillLegend, SkillMatrix } from '@/components/sections/SkillMatrix';
import { ExternalLink } from '@/components/ui/ExternalLink';
import { type Accent, ArrowLink, JsonLd, SectionHeading, accentBg, accentText } from '@/components/ui/primitives';
import { toProjectCard } from '@/lib/content/cards';
import { getFeaturedProjects } from '@/lib/content/projects';
import type { Locale } from '@/lib/i18n/config';
import { getMessages } from '@/lib/i18n/messages';
import { localizedPath } from '@/lib/i18n/paths';
import { personSchema, profilePageSchema, websiteSchema } from '@/lib/seo/jsonld';
import { asset } from '@/lib/site';
import { formatRange } from '@/lib/utils/dates';

export function HomeView({ locale }: { locale: Locale }) {
  const t = getMessages(locale);
  const to = (path: string) => localizedPath(locale, path);

  return (
    <>
      <JsonLd nodes={[personSchema(locale), websiteSchema(locale), profilePageSchema(locale, '/')]} />

      {/* 1. Hero */}
      <section aria-labelledby="hero-title" className="relative isolate overflow-hidden">
        <HeroBackground />
        <div className="container-page grid-12 relative min-h-[calc(100svh-4rem)] content-center gap-y-12 pb-32 pt-12 md:pb-40 md:pt-16 lg:min-h-[min(calc(100svh-4rem),920px)]">
          <div className="col-span-4 md:col-span-12 lg:col-span-8 lg:self-center">
            <h1 id="hero-title">
              <span className="block font-display text-xl font-semibold tracking-tight text-fg md:text-2xl">{profile.name}</span>
              <span lang="en" className="display-xl mt-5 block">
                <span className="block">{profile.statement[0]}</span>
                <span className="block text-[color:var(--neon)]">{profile.statement[1]}</span>
              </span>
            </h1>
            <p className="mt-7 flex flex-col gap-1 font-display text-lg font-medium text-fg md:text-xl">
              {profile.specializations[locale].map((line, index) => (
                <span key={line} className="flex items-start gap-3">
                  <span aria-hidden="true" className={`mt-[0.6em] h-2 w-2 shrink-0 ${index === 0 ? 'bg-qa' : 'bg-ai'}`} />
                  {line}
                </span>
              ))}
            </p>
            <p className="lede mt-6 max-w-[58ch] text-[1.0625rem] md:text-lg">{profile.intro[locale]}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={to('/projects/')} className="btn btn-primary" data-testid="hero-explore">
                {t.home.exploreWork}
              </Link>
              <a href={asset(profile.cv[locale])} download className="btn btn-ghost" data-testid="hero-cv">
                <FileDown aria-hidden="true" size={16} />
                {t.nav.downloadCv}
              </a>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[0.9375rem] text-muted">
              <li className="flex items-center gap-2">
                <MapPin aria-hidden="true" size={16} />
                {profile.location[locale]}
              </li>
              <li className="flex items-center gap-2" data-testid="hero-availability">
                <span aria-hidden="true" className="relative flex h-2.5 w-2.5">
                  <span className="absolute inset-0 rounded-full bg-research" />
                </span>
                {profile.availability.short[locale]}
              </li>
            </ul>
            <ul className="mt-5 flex flex-wrap gap-2" aria-label={t.a11y.socialLinks}>
              {[
                { label: 'LinkedIn', href: contact.linkedin },
                { label: 'GitHub', href: contact.github },
                { label: 'Google Scholar', href: contact.scholar },
              ].map((item) => (
                <li key={item.href}>
                  <ExternalLink href={item.href} newTabLabel={t.a11y.external} className="chip min-h-10 px-3.5 text-[0.875rem] text-fg hover:border-line-strong">
                    {item.label}
                  </ExternalLink>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-4 md:col-span-6 md:col-start-4 lg:col-span-4 lg:col-start-9 lg:self-center">
            <div className="mx-auto max-w-[22rem] pt-8 lg:ml-auto lg:mr-0 lg:max-w-[23rem]">
              <Portrait locale={locale} priority animate sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 80vw" />
            </div>
          </div>
        </div>
        <a
          href="#credentials"
          className="no-print absolute bottom-32 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs text-muted hover:text-fg [@media(min-height:760px)]:lg:flex"
        >
          {t.home.scroll}
          <span aria-hidden="true" className="h-8 w-px bg-gradient-to-b from-muted to-transparent" />
        </a>
      </section>

      {/* 2. Credibility */}
      <section id="credentials" aria-label={t.home.credibilityLabel} className="sea">
        <ul className="container-page grid gap-px py-0 sm:grid-cols-2 lg:grid-cols-5" data-testid="credibility">
          {[
            { icon: Award, text: t.home.credibility.istqb, accent: 'qa' },
            { icon: BookOpenText, text: t.home.credibility.ieee, accent: 'research' },
            { icon: GraduationCap, text: t.home.credibility.masters, accent: 'research' },
            { icon: Globe2, text: t.home.credibility.germany, accent: 'qa' },
            { icon: ScanSearch, text: t.home.credibility.research, accent: 'ai' },
          ].map(({ icon: Icon, text, accent }) => (
            <li key={text} className="flex items-start gap-3 py-6 text-[0.9375rem] leading-snug lg:border-l lg:border-line lg:px-5 lg:first:border-l-0 lg:first:pl-0">
              <Icon aria-hidden="true" size={18} className={`mt-0.5 shrink-0 ${accentText[accent as Accent]}`} />
              <span>{text}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 3. Pillars */}
      <Pillars locale={locale} />

      {/* 4. Selected work */}
      <section aria-labelledby="work-title" className="section border-t border-line">
        <div className="container-page">
          <SectionHeading id="work-title" title={t.home.projects.title} lede={t.home.projects.lede} action={<ArrowLink href={to('/projects/')}>{t.home.projects.all}</ArrowLink>} />
          <ul className="mt-12 grid gap-6 md:grid-cols-2">
            {getFeaturedProjects().map((project, index) => (
              <li key={project.slug} className={index === 0 ? 'md:col-span-2' : ''}>
                <ProjectCard project={toProjectCard(project, locale)} size={index === 0 ? 'large' : 'regular'} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5. Experience preview */}
      <section aria-labelledby="experience-title" className="section-tight border-t border-line bg-bg-2">
        <div className="container-page grid-12 gap-y-10">
          <div className="col-span-4 md:col-span-12 lg:col-span-4">
            <h2 id="experience-title" className="heading-2">
              {t.home.experience.title}
            </h2>
            <p className="lede mt-4">{t.home.experience.lede}</p>
            <ArrowLink href={to('/experience/')} className="mt-6">
              {t.home.experience.all}
            </ArrowLink>
          </div>
          <ol className="col-span-4 md:col-span-12 lg:col-span-8">
            {experience
              .filter((entry) => entry.track === 'engineering')
              .map((entry) => (
                <li key={entry.id} className="grid gap-2 border-t border-line py-6 first:border-t-0 first:pt-0 md:grid-cols-[11rem_1fr] md:gap-8">
                  <p className="font-mono text-[0.8125rem] text-muted">{formatRange(entry.start, entry.end, locale, t.common.present)}</p>
                  <div>
                    <h3 className="font-display text-xl font-semibold tracking-tight">{entry.role[locale]}</h3>
                    <p className="mt-1 text-muted">
                      {entry.organization}, {entry.location[locale]}
                    </p>
                    <p className="mt-3">{entry.summary[locale]}</p>
                  </div>
                </li>
              ))}
          </ol>
        </div>
      </section>

      {/* 6. Flagship research */}
      <section aria-labelledby="thesis-title" className="relative bg-bg-2">
        <Waterline className="relative" />
        <div className="sea relative overflow-hidden pb-[clamp(4rem,9vw,8rem)] pt-10">
          <LightRays />
        <div className="container-page relative">
          <p className="kicker flex items-center gap-2.5">
            <span aria-hidden="true" className="h-2 w-2 bg-ai" />
            {t.home.thesis.kicker}
          </p>
          <div className="mt-5 grid gap-8 lg:grid-cols-12">
            <h2 id="thesis-title" className="display-lg lg:col-span-7">
              {thesis.shortTitle[locale]}
            </h2>
            <div className="lg:col-span-5 lg:pt-3">
              <p className="lede">{thesis.summary[locale]}</p>
              <p className="mt-5 inline-flex items-center gap-2 text-sm text-muted">
                <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-ai" />
                {thesis.details.at(-1)!.value[locale]}
              </p>
            </div>
          </div>
          <PipelineStrip locale={locale} label={t.home.thesis.pipelineLabel} />
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link href={to(`/projects/${thesis.slug}/`)} className="btn btn-primary">
              {t.home.thesis.cta}
            </Link>
            <ul className="flex flex-wrap gap-2 font-mono text-[0.8125rem] text-muted">
              {['Python', 'YOLO', 'DeepSORT', 'OpenCV', '3D-CNN'].map((item) => (
                <li key={item} className="chip font-mono">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
        </div>
      </section>

      {/* 7. Technical expertise */}
      <section aria-labelledby="expertise-title" className="section border-t border-line bg-bg-2">
        <div className="container-page">
          <SectionHeading id="expertise-title" title={t.home.expertise.title} lede={t.home.expertise.lede} action={<ArrowLink href={to('/about/#expertise')}>{t.home.expertise.all}</ArrowLink>} />
          <div className="mt-10">
            <SkillLegend locale={locale} />
          </div>
          <div className="mt-6">
            <SkillMatrix locale={locale} linkProjects={false} />
          </div>
        </div>
      </section>

      {/* 8. Research */}
      <section aria-labelledby="research-title" className="section border-t border-line">
        <div className="container-page grid-12 gap-y-10">
          <div className="col-span-4 md:col-span-12 lg:col-span-4">
            <h2 id="research-title" className="heading-2">
              {t.home.research.title}
            </h2>
            <p className="lede mt-4">{t.home.research.lede}</p>
            <ArrowLink href={to('/research/')} className="mt-6">
              {t.home.research.all}
            </ArrowLink>
          </div>
          <div className="col-span-4 space-y-6 md:col-span-12 lg:col-span-8">
            {publications.map((pub) => (
              <PublicationEntry key={pub.slug} pub={pub} locale={locale} />
            ))}
            <Link href={to(`/projects/${thesis.slug}/`)} className="frame-hover card group relative block p-6 md:p-8">
              <span aria-hidden="true" className="reticle [--reticle-color:var(--ai)] [--reticle-inset:8px] [--reticle-size:14px]" />
              <p className="flex flex-wrap items-center gap-3 text-sm text-muted">
                <span className="chip border-ai/40 text-ai">{t.research.mastersThesis}</span>
                <span>Hochschule Rhein-Waal, 2026</span>
              </p>
              <h3 className="mt-4 font-display text-xl font-semibold leading-snug tracking-tight md:text-2xl">{thesis.officialTitle}</h3>
              <p className="mt-3 text-muted">{thesis.statusNote[locale]}</p>
            </Link>
          </div>
        </div>
      </section>

      {/* 9. Creative Studio */}
      <section aria-labelledby="creative-title" className="section border-t border-line bg-bg-2">
        <div className="container-page">
          <SectionHeading
            id="creative-title"
            title={t.home.creative.title}
            lede={t.home.creative.lede}
            action={<ArrowLink href={to('/creative/')}>{t.home.creative.all}</ArrowLink>}
          />
          <ul className="mt-12 grid gap-6 md:grid-cols-2">
            {creativeWorks.map((work) => (
              <li key={work.slug}>
                <Link href={to(`/creative/${work.slug}/`)} className="group block">
                  <div className="relative overflow-hidden rounded-2xl border border-line">
                    <img
                      src={asset(work.video.poster)}
                      srcSet={`${asset(work.video.poster.replace('.webp', '-640.webp'))} 640w, ${asset(work.video.poster)} 1280w`}
                      sizes="(min-width: 768px) 45vw, 100vw"
                      alt=""
                      width={work.video.posterWidth}
                      height={work.video.posterHeight}
                      loading="lazy"
                      decoding="async"
                      className="aspect-video w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                    />
                    <span className="absolute bottom-3 right-3 rounded-md bg-black/70 px-2 py-0.5 font-mono text-xs text-white">{work.video.duration}</span>
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-semibold tracking-tight group-hover:underline">{work.title[locale]}</h3>
                  <p className="mt-2 text-muted">{work.summary[locale]}</p>
                  <p className="mt-3 flex items-center gap-2 text-sm text-creative">
                    <span aria-hidden="true" className="h-2 w-2 bg-creative" />
                    {work.aiDisclosure[locale]}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 10. Contact */}
      <ContactCta locale={locale} />
    </>
  );
}

function Pillars({ locale }: { locale: Locale }) {
  const t = getMessages(locale);
  const to = (path: string) => localizedPath(locale, path);
  const pillars: { key: 'qa' | 'ai' | 'research' | 'creative'; href: string; span: string; diagram: React.ReactNode }[] = [
    { key: 'qa', href: to('/projects/?category=quality-assurance'), span: 'lg:col-span-7', diagram: <QaDiagram /> },
    { key: 'ai', href: to('/projects/shoplifting-detection/'), span: 'lg:col-span-5', diagram: <AiDiagram /> },
    { key: 'research', href: to('/research/'), span: 'lg:col-span-5', diagram: <ResearchDiagram /> },
    { key: 'creative', href: to('/creative/'), span: 'lg:col-span-7', diagram: <CreativeDiagram /> },
  ];
  return (
    <section aria-labelledby="pillars-title" className="section">
      <div className="container-page">
        <SectionHeading id="pillars-title" title={t.home.pillars.title} lede={t.home.pillars.lede} />
        <ul className="mt-12 grid gap-5 lg:grid-cols-12" data-testid="pillars">
          {pillars.map(({ key, href, span, diagram }) => {
            const copy = t.home.pillars[key];
            return (
              <li key={key} className={span}>
                <article className="frame-hover card group relative flex h-full flex-col overflow-hidden p-7 md:p-9" style={{ ['--reticle-color' as string]: `var(--${key})` }}>
                  <span aria-hidden="true" className="reticle [--reticle-inset:10px]" style={{ ['--reticle-color' as string]: `var(--${key})` }} />
                  <div className="flex items-start justify-between gap-6">
                    <h3 className="font-display text-2xl font-semibold tracking-tight md:text-[1.75rem]">
                      <Link href={href} className="after:absolute after:inset-0 after:content-['']">
                        {copy.title}
                      </Link>
                    </h3>
                    <span aria-hidden="true" className={`mt-2 h-2.5 w-2.5 shrink-0 ${accentBg[key]}`} />
                  </div>
                  <div className="mt-6 h-28 md:h-32" aria-hidden="true">
                    {diagram}
                  </div>
                  <p className="mt-6 max-w-[52ch] text-muted">{copy.text}</p>
                  <ul className="mt-6 flex flex-wrap gap-1.5">
                    {copy.items.map((item) => (
                      <li key={item} className="chip">
                        {item}
                      </li>
                    ))}
                  </ul>
                  <p className={`mt-auto pt-7 text-sm font-medium ${accentText[key]}`}>{copy.link}</p>
                </article>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* Small original diagrams for the four pillars. Decorative. */

function QaDiagram() {
  return (
    <svg viewBox="0 0 360 120" className="h-full w-full" preserveAspectRatio="xMinYMid meet">
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <g key={i} transform={`translate(${i * 44} 0)`}>
          <rect x="0" y="34" width="34" height="34" rx="6" fill="none" stroke="var(--line-strong)" />
          {i < 6 ? <path d="M9 51 L15 57 L26 44" stroke="var(--qa)" strokeWidth="2.4" fill="none" /> : null}
          {i === 6 ? <path d="M11 45 L23 57 M23 45 L11 57" stroke="var(--creative)" strokeWidth="2.4" /> : null}
          {i === 7 ? <circle cx="17" cy="51" r="3" fill="var(--muted)" /> : null}
        </g>
      ))}
      <path d="M0 96 H348" stroke="var(--line)" strokeWidth="2" />
      <path d="M0 96 H262" stroke="var(--qa)" strokeWidth="2" />
    </svg>
  );
}

function AiDiagram() {
  const layers = [3, 5, 5, 2];
  return (
    <svg viewBox="0 0 260 120" className="h-full w-full" preserveAspectRatio="xMinYMid meet">
      {layers.map((count, li) =>
        Array.from({ length: count }, (_, ni) => {
          const x = 20 + li * 70;
          const y = 60 + (ni - (count - 1) / 2) * 22;
          const next = layers[li + 1];
          return (
            <g key={`${li}-${ni}`}>
              {next
                ? Array.from({ length: next }, (_, nj) => (
                    <line key={nj} x1={x} y1={y} x2={x + 70} y2={60 + (nj - (next - 1) / 2) * 22} stroke="var(--ai)" strokeOpacity="0.22" />
                  ))
                : null}
              <circle cx={x} cy={y} r="5" fill={li === layers.length - 1 && ni === 0 ? 'var(--ai)' : 'var(--bg)'} stroke="var(--ai)" strokeWidth="1.5" />
            </g>
          );
        }),
      )}
    </svg>
  );
}

function ResearchDiagram() {
  return (
    <svg viewBox="0 0 260 120" className="h-full w-full" preserveAspectRatio="xMinYMid meet">
      <path d="M10 110 H250 M10 110 V10" stroke="var(--line-strong)" />
      {[
        [40, 84],
        [70, 70],
        [96, 76],
        [124, 54],
        [150, 58],
        [176, 40],
        [204, 34],
        [230, 22],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="4" fill="var(--research)" fillOpacity={0.35 + i * 0.08} />
      ))}
      <path d="M30 92 L240 18" stroke="var(--research)" strokeWidth="1.5" strokeDasharray="4 5" />
    </svg>
  );
}

function CreativeDiagram() {
  return (
    <svg viewBox="0 0 360 120" className="h-full w-full" preserveAspectRatio="xMinYMid meet">
      <rect x="0" y="22" width="352" height="76" rx="8" fill="none" stroke="var(--line-strong)" />
      {Array.from({ length: 16 }, (_, i) => (
        <g key={i}>
          <rect x={8 + i * 22} y="28" width="10" height="7" rx="2" fill="var(--line-strong)" />
          <rect x={8 + i * 22} y="85" width="10" height="7" rx="2" fill="var(--line-strong)" />
        </g>
      ))}
      <path
        d="M10 62 C 30 40, 46 80, 66 60 S 100 44, 120 62 S 156 78, 176 58 S 214 40, 234 60 S 270 80, 290 60 S 330 46, 344 60"
        stroke="var(--creative)"
        strokeWidth="2"
        fill="none"
      />
    </svg>
  );
}

