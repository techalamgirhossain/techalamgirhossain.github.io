/* Built only when content/insights/ holds a published note (see next.config.ts). */
import { pageMetadata } from '@/views/meta';
import { InsightsIndexView } from '@/views/InsightsView';

export const metadata = pageMetadata('en', 'insights');

export default function Page() {
  return <InsightsIndexView locale="en" />;
}
