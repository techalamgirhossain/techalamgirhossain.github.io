import { pageMetadata } from '@/views/meta';
import { ResumeView } from '@/views/ResumeView';

export const metadata = pageMetadata('en', 'resume');

export default function Page() {
  return <ResumeView locale="en" />;
}
