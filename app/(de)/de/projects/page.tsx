import { pageMetadata } from '@/views/meta';
import { ProjectsView } from '@/views/ProjectsView';

export const metadata = pageMetadata('de', 'projects');

export default function Page() {
  return <ProjectsView locale="de" />;
}
