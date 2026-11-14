import CreativeView from '@/views/CreativeView';
import { pageMeta } from '@/lib/meta';
import { ui } from '@/lib/i18n';

const L = 'en' as const;

export const metadata = pageMeta(L, '/creative/', { title: ui[L].meta.creative, description: ui[L].meta.creativeDesc });

export default function Page() {
  return <CreativeView locale={L} />;
}
