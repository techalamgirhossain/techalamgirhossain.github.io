'use client';

import { useState } from 'react';
import type { Category, Locale, Project } from '@/content/site';
import { ui } from '@/lib/i18n';
import ProjectCard from './ProjectCard';

type Filter = 'all' | Category;

export default function ProjectGrid({ projects, locale }: { projects: Project[]; locale: Locale }) {
  const t = ui[locale];
  const [filter, setFilter] = useState<Filter>('all');
  const shown = projects.filter((p) => filter === 'all' || p.category === filter);
  const filters: Filter[] = ['all', 'testing', 'aiml'];

  return (
    <div>
      <div role="group" aria-label={t.filterLabel} className="flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
            className="min-h-[2.75rem] rounded-sm border border-line px-4 text-base text-ink transition-colors hover:border-gold aria-pressed:border-btn aria-pressed:bg-btn aria-pressed:text-white"
          >
            {t.filters[f]}
          </button>
        ))}
      </div>
      <p className="mt-4 text-muted" aria-live="polite">
        {t.showing(shown.length, projects.length)}
      </p>
      <ul className="mt-6 grid gap-6 md:grid-cols-2">
        {shown.map((p) => (
          <li key={p.slug}>
            <ProjectCard project={p} locale={locale} />
          </li>
        ))}
      </ul>
    </div>
  );
}
