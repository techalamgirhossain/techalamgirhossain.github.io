'use client';

import { useState } from 'react';
import type { Category, Project } from '@/content/site';
import ProjectCard from './ProjectCard';

type Filter = 'all' | Category;

const FILTERS: { value: Filter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'testing', label: 'Testing' },
  { value: 'aiml', label: 'AI/ML' },
];

export default function ProjectGrid({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Filter>('all');
  const shown = projects.filter((p) => filter === 'all' || p.category === filter);

  return (
    <div>
      <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f.value}
            type="button"
            aria-pressed={filter === f.value}
            onClick={() => setFilter(f.value)}
            className="min-h-[2.75rem] rounded-sm border border-line px-4 text-base text-ink transition-colors hover:border-gold aria-pressed:border-btn aria-pressed:bg-btn aria-pressed:text-white"
          >
            {f.label}
          </button>
        ))}
      </div>
      <p className="mt-4 text-muted" aria-live="polite">
        Showing {shown.length} of {projects.length} projects
      </p>
      <ul className="mt-6 grid gap-6 md:grid-cols-2">
        {shown.map((p) => (
          <li key={p.slug}>
            <ProjectCard project={p} />
          </li>
        ))}
      </ul>
    </div>
  );
}
