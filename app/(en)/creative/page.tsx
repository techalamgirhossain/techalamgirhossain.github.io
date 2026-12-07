import { pageMetadata } from '@/views/meta';
import { CreativeView } from '@/views/CreativeView';

export const metadata = pageMetadata('en', 'creative');

export default function Page() {
  return <CreativeView locale="en" />;
}
