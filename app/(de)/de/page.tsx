import { homeMetadata } from '@/views/meta';
import { HomeView } from '@/views/HomeView';

export const metadata = homeMetadata('de');

export default function Page() {
  return <HomeView locale="de" />;
}
