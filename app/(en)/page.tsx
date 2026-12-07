import { homeMetadata } from '@/views/meta';
import { HomeView } from '@/views/HomeView';

export const metadata = homeMetadata('en');

export default function Page() {
  return <HomeView locale="en" />;
}
