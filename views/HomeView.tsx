import Link from 'next/link';
import {
  about,
  certifications,
  contact,
  creative,
  education,
  experience,
  hero,
  projects,
  site,
  skills,
  thesis,
  videos,
  type Loc,
  type Locale,
} from '@/content/site';
import { getStoryMetas } from '@/lib/stories';
import { asset } from '@/lib/paths';
import { lp, ui } from '@/lib/i18n';
import Section from '@/components/Section';
import ProjectCard from '@/components/ProjectCard';
import StoryCard from '@/components/StoryCard';
import VideoFeature from '@/components/VideoFeature';
import FloatingVideo from '@/components/FloatingVideo';
import Timeline from '@/components/Timeline';
import ContactForm from '@/components/ContactForm';
import { socialLinks } from '@/components/social';

function Check() {
  return (
    <svg className="mt-1.5 shrink-0 text-gold" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M2.5 8.5l3.5 3.5 7.5-8" />
    </svg>
  );
}

function SkillSuite({ title, items, passed }: { title: string; items: string[]; passed: string }) {
  return (
    <div className="border border-line bg-surface p-6">
      <h3 className="text-3xl text-ink">{title}</h3>
      <p className="label">{passed}</p>
      <ul className="mt-4 space-y-2">
        {items.map((item) => (
          <li key={item} className="flex gap-3">
            <Check />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function HomeView({ locale }: { locale: Locale }) {
  const t = ui[locale];
  const stories = getStoryMetas();
  const featuredStory = stories.find((s) => s.featured) ?? stories[0];
  const featuredVideo = videos.find((v) => v.featured);
  const homeProjects = projects.filter((p) => p.featured && p.slug !== thesis.slug);
  const socials = socialLinks();
  const cv = locale === 'de' ? site.cvUrlDe || site.cvUrl : site.cvUrl;

  return (
    <>
      {/* Small floating player in the corner, so visitors see the video first. */}
      {featuredVideo ? <FloatingVideo video={featuredVideo} locale={locale} /> : null}

      {/* ------------------------------------------------------------ hero */}
      <section aria-labelledby="hero-title" className="container-page pt-12 md:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <div>
            <p className="label text-xl">{hero.availability[locale]}</p>
            <h1 id="hero-title" className="mt-3 text-[clamp(2.5rem,7vw,5.25rem)] uppercase leading-[0.98] tracking-[0.02em] text-ink">
              {site.name}
            </h1>
            <p className="mt-5 font-display text-[clamp(1.6rem,3.6vw,2.4rem)] leading-tight text-muted">{site.role[locale]}</p>
            <div className="mt-6 max-w-[62ch] space-y-3 text-lg">
              {hero.summary[locale].map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={lp(locale, '/projects/')} className="btn btn-primary">
                {t.viewProjects}
              </Link>
              {cv ? (
                <a href={asset(cv)} download className="btn btn-quiet">
                  {t.downloadCv}
                </a>
              ) : null}
              <Link href={lp(locale, '/#contact')} className="btn btn-quiet">
                {t.getInTouch}
              </Link>
            </div>
          </div>

          {/* Portrait in a circular gilt frame. */}
          <figure className="mx-auto w-full max-w-[16rem] lg:max-w-none">
            <div className="rounded-full border border-gold p-2">
              <picture>
                <source srcSet={asset(site.photo)} type="image/webp" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={asset(site.photoFallback)}
                  alt={site.photoAlt[locale]}
                  width={720}
                  height={960}
                  fetchPriority="high"
                  className="aspect-square w-full rounded-full object-cover object-[center_22%]"
                />
              </picture>
            </div>
          </figure>
        </div>

        <dl className="mt-14 divide-y divide-line border-y border-line">
          {hero.facts.map((f: { label: Loc; value: Loc; title?: string; href?: string }) => (
            <div key={f.label.en} className="grid gap-x-8 gap-y-1 py-4 sm:grid-cols-[11rem_minmax(0,1fr)]">
              <dt className="label">{f.label[locale]}</dt>
              <dd className="text-ink">
                {f.title && f.href ? (
                  <>
                    <a href={f.href} className="link" rel="noopener" lang="en">
                      {f.title}
                    </a>{' '}
                    <span className="whitespace-nowrap text-muted">({f.value[locale]})</span>
                  </>
                ) : (
                  f.value[locale]
                )}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* ----------------------------------------------------------- about */}
      <Section id="about" title={t.about}>
        <div className="max-w-[68ch] space-y-4 text-lg">
          {about.bio[locale].map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <h3 className="mt-10 text-3xl text-ink">{t.lookingFor}</h3>
        <dl className="mt-4 grid gap-x-10 gap-y-5 sm:grid-cols-2">
          {about.lookingFor.map((item) => (
            <div key={item.label.en} className="border-t border-line pt-3">
              <dt className="label">{item.label[locale]}</dt>
              <dd>{item.value[locale]}</dd>
            </div>
          ))}
        </dl>
      </Section>

      {/* ---------------------------------------------------------- skills */}
      <Section id="skills" title={t.skills} note={t.skillsNote}>
        <div className="grid gap-6 md:grid-cols-2">
          <SkillSuite
            title={skills.testing.title[locale]}
            items={skills.testing.items[locale]}
            passed={t.checksPassed(skills.testing.items[locale].length)}
          />
          <SkillSuite
            title={skills.aiml.title[locale]}
            items={skills.aiml.items[locale]}
            passed={t.checksPassed(skills.aiml.items[locale].length)}
          />
        </div>
        <dl className="mt-8 grid gap-x-10 gap-y-4 sm:grid-cols-2">
          {skills.also.map((s) => (
            <div key={s.label.en}>
              <dt className="label">{s.label[locale]}</dt>
              <dd>{s.value[locale]}</dd>
            </div>
          ))}
        </dl>
      </Section>

      {/* -------------------------------------------------------- projects */}
      <Section id="projects" title={t.projects}>
        <article className="gilt p-6 sm:p-9">
          <p className="label">{thesis.kicker[locale]}</p>
          <h3 className="mt-1 text-[clamp(1.6rem,3vw,2.25rem)] text-ink">{thesis.title[locale]}</h3>
          <p className="mt-4 max-w-[66ch] text-lg">{thesis.summary[locale]}</p>
          <ol className="mt-6 flex flex-wrap gap-x-2 gap-y-2" aria-label={t.pipelineStages}>
            {thesis.pipeline.map((stage, i) => (
              <li key={stage.name.en} className="flex items-center gap-2">
                <span className="tag text-ink">
                  <span className="text-goldtext">{i + 1}.</span> {stage.name[locale]}
                </span>
                {i < thesis.pipeline.length - 1 ? (
                  <span className="text-gold" aria-hidden="true">
                    &rsaquo;
                  </span>
                ) : null}
              </li>
            ))}
          </ol>
          <p className="mt-8">
            <Link href={lp(locale, `/projects/${thesis.slug}/`)} className="btn btn-primary">
              {t.readCaseStudy}
            </Link>
          </p>
        </article>

        <ul className="mt-8 grid gap-6 md:grid-cols-2">
          {homeProjects.map((p) => (
            <li key={p.slug}>
              <ProjectCard project={p} locale={locale} />
            </li>
          ))}
        </ul>
        <p className="mt-8">
          <Link href={lp(locale, '/projects/')} className="link text-lg font-semibold">
            {t.seeAllProjects}
          </Link>
        </p>
      </Section>

      {/* ------------------------------------------- creative: beyond the code */}
      {featuredVideo || featuredStory ? (
        <Section id="creative" title={t.beyondCode}>
          <p className="max-w-[62ch] text-lg text-muted">{creative.intro[locale][0]}</p>
          {featuredVideo ? (
            <div className="mt-8">
              <VideoFeature video={featuredVideo} locale={locale} />
              <p className="mt-6">
                <Link href={lp(locale, `/creative/#${featuredVideo.slug}`)} className="link font-semibold">
                  {t.allVideos}
                </Link>
              </p>
            </div>
          ) : null}
          {featuredStory ? (
            <div className="mt-12">
              <StoryCard story={featuredStory} locale={locale} compact />
            </div>
          ) : null}
          <p className="mt-6">
            <Link href={lp(locale, '/creative/')} className="link font-semibold">
              {t.creativeLink}
            </Link>
          </p>
        </Section>
      ) : null}

      {/* ------------------------------------------------------ experience */}
      <Section id="experience" title={t.experience}>
        <h3 className="mb-6 text-3xl text-ink">{t.work}</h3>
        <Timeline items={experience} locale={locale} />
        <h3 className="mb-6 mt-14 text-3xl text-ink">{t.education}</h3>
        <Timeline items={education} locale={locale} />
        <h3 className="mb-4 mt-14 text-3xl text-ink">{t.certifications}</h3>
        <ul className="list-disc space-y-1 pl-5 marker:text-gold">
          {certifications.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </Section>

      {/* --------------------------------------------------------- contact */}
      <Section id="contact" title={t.contact}>
        <div className="grid gap-12 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
          <div>
            <p className="text-lg">{t.contactLead}</p>
            <p className="mt-4">
              <a href={`mailto:${contact.email}`} className="link break-all font-display text-[1.7rem]">
                {contact.email}
              </a>
            </p>
            {socials.length > 0 ? (
              <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
                {socials.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} className="link" rel="me noopener">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
          <ContactForm locale={locale} />
        </div>
      </Section>
    </>
  );
}
