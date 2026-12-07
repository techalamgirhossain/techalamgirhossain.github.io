import { pageMetadata } from '@/views/meta';
import { PrivacyView } from '@/views/PrivacyView';

export const metadata = pageMetadata('en', 'privacy');

export default function Page() {
  return <PrivacyView locale="en" />;
}
