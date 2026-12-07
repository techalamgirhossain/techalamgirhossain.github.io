import { pageMetadata } from '@/views/meta';
import { ResearchView } from '@/views/ResearchView';

export const metadata = pageMetadata('de', 'research');

export default function Page() {
  return <ResearchView locale="de" />;
}
