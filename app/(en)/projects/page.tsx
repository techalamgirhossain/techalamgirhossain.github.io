import { pageMetadata } from '@/views/meta';
import { ProjectsView } from '@/views/ProjectsView';

export const metadata = pageMetadata('en', 'projects');

export default function Page() {
  return <ProjectsView locale="en" />;
}
