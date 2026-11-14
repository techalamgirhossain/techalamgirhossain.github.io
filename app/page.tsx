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
} from '@/content/site';
import { getStoryMetas } from '@/lib/stories';
import { asset } from '@/lib/paths';
import Section from '@/components/Section';
import ProjectCard from '@/components/ProjectCard';
import StoryCard from '@/components/StoryCard';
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

function SkillSuite({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="border border-line bg-surface p-6">
      <h3 className="text-3xl text-ink">{title}</h3>
      <p className="label">
        {items.length} of {items.length} checks passed
      </p>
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

export default function HomePage() {
  const stories = getStoryMetas();
  const featuredStory = stories.find((s) => s.featured) ?? stories[0];
  const homeProjects = projects.filter((p) => p.featured && p.slug !== thesis.slug);
  const socials = socialLinks();

  return (
    <>
      {/* ------------------------------------------------------------ hero */}
      <section aria-labelledby="hero-title" className="container-page pt-12 md:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <div>
            <p className="label text-xl">{site.location}. Available from January 2027.</p>
            <h1 id="hero-title" className="mt-3 text-[clamp(3rem,9vw,6.25rem)] leading-[0.95] tracking-tight text-ink">
              Md Alamgir Hossain
            </h1>
            <p className="mt-5 font-display text-[clamp(1.6rem,3.6vw,2.4rem)] leading-tight text-muted">{site.role}</p>
            <div className="mt-6 max-w-[62ch] space-y-3 text-lg">
              {hero.summary.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/projects/" className="btn btn-primary">
                View projects
              </Link>
              {site.cvUrl ? (
                <a href={asset(site.cvUrl)} download className="btn btn-quiet">
                  Download CV
                </a>
              ) : null}
              <Link href="/#contact" className="btn btn-quiet">
                Get in touch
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
                  alt={site.photoAlt}
                  width={720}
                  height={960}
                  fetchPriority="high"
                  className="aspect-square w-full rounded-full object-cover object-[center_22%]"
                />
              </picture>
            </div>
            <figcaption className="label mt-3 text-center">{hero.portraitCaption}</figcaption>
          </figure>
        </div>

        <dl className="mt-14 grid gap-x-8 gap-y-6 border-y border-line py-8 sm:grid-cols-2 lg:grid-cols-4">
          {hero.facts.map((f) => (
            <div key={f.label}>
              <dt className="label">{f.label}</dt>
              <dd className="mt-1 text-ink">{f.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* ----------------------------------------------------------- about */}
      <Section id="about" title="About">
        <div className="max-w-[68ch] space-y-4 text-lg">
          {about.bio.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <h3 className="mt-10 text-3xl text-ink">What I am looking for</h3>
        <dl className="mt-4 grid gap-x-10 gap-y-5 sm:grid-cols-2">
          {about.lookingFor.map((item) => (
            <div key={item.label} className="border-t border-line pt-3">
              <dt className="label">{item.label}</dt>
              <dd>{item.value}</dd>
            </div>
          ))}
        </dl>
      </Section>

      {/* ---------------------------------------------------------- skills */}
      <Section id="skills" title="Skills" note="Two disciplines, one habit of checking">
        <div className="grid gap-6 md:grid-cols-2">
          <SkillSuite title={skills.testing.title} items={skills.testing.items} />
          <SkillSuite title={skills.aiml.title} items={skills.aiml.items} />
        </div>
        <dl className="mt-8 grid gap-x-10 gap-y-4 sm:grid-cols-2">
          {skills.also.map((s) => (
            <div key={s.label}>
              <dt className="label">{s.label}</dt>
              <dd>{s.value}</dd>
            </div>
          ))}
        </dl>
      </Section>

      {/* -------------------------------------------------------- projects */}
      <Section id="projects" title="Projects">
        <article className="gilt p-6 sm:p-9">
          <p className="label">{thesis.kicker}</p>
          <h3 className="mt-1 text-[clamp(2rem,4.5vw,3rem)] text-ink">{thesis.title}</h3>
          <p className="mt-4 max-w-[66ch] text-lg">{thesis.summary}</p>
          <ol className="mt-6 flex flex-wrap gap-x-2 gap-y-2" aria-label="Pipeline stages">
            {thesis.pipeline.map((stage, i) => (
              <li key={stage.name} className="flex items-center gap-2">
                <span className="tag text-ink">
                  <span className="text-goldtext">{i + 1}.</span> {stage.name}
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
            <Link href={`/projects/${thesis.slug}/`} className="btn btn-primary">
              Read the case study
            </Link>
          </p>
        </article>

        <ul className="mt-8 grid gap-6 md:grid-cols-2">
          {homeProjects.map((p) => (
            <li key={p.slug}>
              <ProjectCard project={p} />
            </li>
          ))}
        </ul>
        <p className="mt-8">
          <Link href="/projects/" className="link text-lg font-semibold">
            See all projects
          </Link>
        </p>

        {/* Creative teaser: one piece, kept small. */}
        {featuredStory ? (
          <aside aria-labelledby="creative-teaser-title" className="mt-16 border-t border-line pt-10">
            <h3 id="creative-teaser-title" className="text-3xl text-ink">
              Beyond the code
            </h3>
            <p className="mt-2 max-w-[62ch] text-muted">{creative.intro[0]}</p>
            <div className="mt-6">
              <StoryCard story={featuredStory} compact />
            </div>
            <p className="mt-6">
              <Link href="/creative/" className="link font-semibold">
                Stories, recitations and AI-animated videos
              </Link>
            </p>
          </aside>
        ) : null}
      </Section>

      {/* ------------------------------------------------------ experience */}
      <Section id="experience" title="Experience">
        <h3 className="mb-6 text-3xl text-ink">Work</h3>
        <Timeline items={experience} />
        <h3 className="mb-6 mt-14 text-3xl text-ink">Education</h3>
        <Timeline items={education} />
        <h3 className="mb-4 mt-14 text-3xl text-ink">Certifications</h3>
        <ul className="list-disc space-y-1 pl-5 marker:text-gold">
          {certifications.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </Section>

      {/* --------------------------------------------------------- contact */}
      <Section id="contact" title="Contact">
        <div className="grid gap-12 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
          <div>
            <p className="text-lg">Hiring for QA, test automation or computer vision? Write to me.</p>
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
          <ContactForm />
        </div>
      </Section>
    </>
  );
}
