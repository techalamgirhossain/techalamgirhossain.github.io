import HomeView from '@/views/HomeView';
import { pageMeta } from '@/lib/meta';

const L = 'en' as const;

export const metadata = pageMeta(L, '/');

export default function Page() {
  return <HomeView locale={L} />;
}
