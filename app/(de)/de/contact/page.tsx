import { pageMetadata } from '@/views/meta';
import { ContactView } from '@/views/ContactView';

export const metadata = pageMetadata('de', 'contact');

export default function Page() {
  return <ContactView locale="de" />;
}
