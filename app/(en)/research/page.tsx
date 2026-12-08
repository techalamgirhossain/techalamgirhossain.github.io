import { pageMetadata } from '@/views/meta';
import { ResearchView } from '@/views/ResearchView';

export const metadata = pageMetadata('en', 'research');

export default function Page() {
  return <ResearchView locale="en" />;
}
