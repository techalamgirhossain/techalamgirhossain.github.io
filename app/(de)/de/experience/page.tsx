import { pageMetadata } from '@/views/meta';
import { ExperienceView } from '@/views/ExperienceView';

export const metadata = pageMetadata('de', 'experience');

export default function Page() {
  return <ExperienceView locale="de" />;
}
