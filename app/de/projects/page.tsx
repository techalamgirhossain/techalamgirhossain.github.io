import ProjectsView from '@/views/ProjectsView';
import { pageMeta } from '@/lib/meta';
import { ui } from '@/lib/i18n';

const L = 'de' as const;

export const metadata = pageMeta(L, '/projects/', { title: ui[L].meta.projects, description: ui[L].meta.projectsDesc });

export default function Page() {
  return <ProjectsView locale={L} />;
}
