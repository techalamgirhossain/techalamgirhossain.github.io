import ThesisView from '@/views/ThesisView';
import { pageMeta } from '@/lib/meta';
import { thesis } from '@/content/site';

const L = 'de' as const;

export const metadata = pageMeta(L, `/projects/${thesis.slug}/`, { title: thesis.title[L], description: thesis.summary[L], type: 'article' });

export default function Page() {
  return <ThesisView locale={L} />;
}
