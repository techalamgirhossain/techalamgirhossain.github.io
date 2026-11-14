import ResearchView from '@/views/ResearchView';
import { pageMeta } from '@/lib/meta';
import { ui } from '@/lib/i18n';

const L = 'de' as const;

export const metadata = pageMeta(L, '/research/', { title: ui[L].meta.research, description: ui[L].meta.researchDesc });

export default function Page() {
  return <ResearchView locale={L} />;
}
