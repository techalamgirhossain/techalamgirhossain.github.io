'use client';

import { AnimatePresence, LayoutGroup, LazyMotion, MotionConfig, domMax, m } from 'motion/react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useMemo } from 'react';
import { ProjectCard, type ProjectCardData } from './ProjectCard';

export interface FilterOption {
  id: string;
  label: string;
  count: number;
}

export interface ExplorerLabels {
  filterLabel: string;
  showing: string;
  noResults: string;
  all: string;
}

/** Pure filtering logic, unit tested in tests/unit/projects.test.ts */
export function applyFilter(projects: ProjectCardData[], category: string): ProjectCardData[] {
  if (!category || category === 'all') return projects;
  return projects.filter((project) => project.categories.some((c) => c.id === category));
}

export function ProjectExplorer({
  projects,
  filters,
  labels,
}: {
  projects: ProjectCardData[];
  filters: FilterOption[];
  labels: ExplorerLabels;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const requested = params.get('category') ?? 'all';
  const active = requested === 'all' || filters.some((f) => f.id === requested) ? requested : 'all';
  const visible = useMemo(() => applyFilter(projects, active), [projects, active]);

  const choose = (id: string) => {
    const next = new URLSearchParams(params.toString());
    if (id === 'all') next.delete('category');
    else next.set('category', id);
    const query = next.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  };

  const options: FilterOption[] = [{ id: 'all', label: labels.all, count: projects.length }, ...filters];

  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domMax} strict>
        <div role="group" aria-label={labels.filterLabel} className="flex flex-wrap gap-2" data-testid="project-filters">
          {options.map((option) => {
            const pressed = option.id === active;
            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={pressed}
                onClick={() => choose(option.id)}
                data-filter={option.id}
                className={`relative inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-[0.9375rem] transition-colors ${
                  pressed ? 'border-fg text-bg' : 'border-line text-muted hover:border-line-strong hover:text-fg'
                }`}
              >
                {pressed ? (
                  <m.span layoutId="filter-pill" className="absolute inset-0 -z-0 rounded-full bg-fg" transition={{ type: 'spring', bounce: 0.15, duration: 0.4 }} />
                ) : null}
                <span className="relative">{option.label}</span>
                <span className={`relative font-mono text-xs ${pressed ? 'text-bg/70' : 'text-muted'}`}>{option.count}</span>
              </button>
            );
          })}
        </div>

        <p className="mt-6 text-sm text-muted" role="status" aria-live="polite" data-testid="project-count">
          {labels.showing.replace('{count}', String(visible.length)).replace('{total}', String(projects.length))}
        </p>

        <LayoutGroup>
          <ul className="mt-8 grid gap-6 md:grid-cols-2">
            <AnimatePresence mode="popLayout" initial={false}>
              {visible.map((project, index) => (
                <m.li
                  key={project.slug}
                  layout
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className={index === 0 && active === 'all' ? 'md:col-span-2' : ''}
                >
                  <ProjectCard project={project} size={index === 0 && active === 'all' ? 'large' : 'regular'} headingLevel="h2" />
                </m.li>
              ))}
            </AnimatePresence>
          </ul>
        </LayoutGroup>
        {visible.length === 0 ? <p className="mt-8 text-muted">{labels.noResults}</p> : null}
      </LazyMotion>
    </MotionConfig>
  );
}
