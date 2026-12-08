import { pageMetadata } from '@/views/meta';
import { PrivacyView } from '@/views/PrivacyView';

export const metadata = pageMetadata('de', 'privacy');

export default function Page() {
  return <PrivacyView locale="de" />;
}
