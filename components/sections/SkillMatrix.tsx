import Link from 'next/link';
import { skillGroups } from '@/content/profile/skills';
import { getProject, projectHref } from '@/lib/content/projects';
import type { SkillContext } from '@/lib/content/types';
import type { Locale } from '@/lib/i18n/config';
import { getMessages } from '@/lib/i18n/messages';
import { localizedPath } from '@/lib/i18n/paths';
import { accentBg } from '../ui/primitives';

const contextMark: Record<SkillContext, string> = {
  professional: 'bg-fg',
  academic: 'border-[1.5px] border-fg bg-transparent',
  developing: 'border-[1.5px] border-dashed border-muted bg-transparent',
};

function ContextMark({ context }: { context: SkillContext }) {
  return <span aria-hidden="true" className={`inline-block h-2.5 w-2.5 shrink-0 rounded-full ${contextMark[context]}`} />;
}

export function SkillLegend({ locale }: { locale: Locale }) {
  const t = getMessages(locale).skills;
  const usedContexts = new Set(skillGroups.flatMap((g) => g.skills.map((s) => s.context)).filter(Boolean) as SkillContext[]);
  const hasUnlabelled = skillGroups.some((g) => g.skills.some((s) => !s.context));
  const entries: { context: SkillContext; label: string; text: string }[] = [
    { context: 'professional' as const, label: t.professional, text: t.professionalText },
    { context: 'academic' as const, label: t.academic, text: t.academicText },
    { context: 'developing' as const, label: t.developing, text: t.developingText },
  ].filter((entry) => usedContexts.has(entry.context));
  return (
    <div className="text-sm text-muted">
      <p className="font-medium text-fg">{t.legendTitle}</p>
      <ul className="mt-2 flex flex-wrap gap-x-6 gap-y-2">
        {entries.map((entry) => (
          <li key={entry.context} className="flex items-center gap-2">
            <ContextMark context={entry.context} />
            <span>
              <span className="text-fg">{entry.label}</span>: {entry.text}
            </span>
          </li>
        ))}
        {hasUnlabelled ? <li className="flex items-center gap-2">{t.unlabelledText}</li> : null}
      </ul>
    </div>
  );
}

export function SkillMatrix({ locale, linkProjects = true, headingLevel = 'h3' }: { locale: Locale; linkProjects?: boolean; headingLevel?: 'h2' | 'h3' }) {
  const t = getMessages(locale);
  const Heading = headingLevel;
  return (
    <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3" data-testid="skill-matrix">
      {skillGroups.map((group) => (
        <section key={group.id} className="bg-surface p-6 md:p-7" aria-labelledby={`skills-${group.id}`}>
          <Heading id={`skills-${group.id}`} className="flex items-center gap-2.5 font-display text-lg font-semibold tracking-tight">
            <span aria-hidden="true" className={`h-2 w-2 ${accentBg[group.accent]}`} />
            {group.title[locale]}
          </Heading>
          <ul className="mt-5 space-y-2.5">
            {group.skills.map((skill) => {
              const related = linkProjects ? (skill.projects ?? []).map((slug) => getProject(slug)).filter((p) => p !== undefined) : [];
              return (
                <li key={skill.name.en} className="flex items-start gap-3">
                  <span className="mt-[0.45rem] flex w-2.5 justify-center">{skill.context ? <ContextMark context={skill.context} /> : null}</span>
                  <span className="min-w-0">
                    <span>{skill.name[locale]}</span>
                    {skill.context ? <span className="sr-only"> ({t.skills[skill.context]})</span> : null}
                    {related.length > 0 ? (
                      <span className="block text-sm text-muted">
                        {t.skills.usedIn}{' '}
                        {related.map((project, index) => (
                          <span key={project.slug}>
                            {index > 0 ? ', ' : ''}
                            <Link href={localizedPath(locale, projectHref(project))} className="text-link text-muted hover:text-fg">
                              {project.title[locale]}
                            </Link>
                          </span>
                        ))}
                      </span>
                    ) : null}
                  </span>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}
