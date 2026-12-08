import { legacyStoryRoute } from '@/views/routes';

const route = legacyStoryRoute('de');

export const dynamicParams = false;
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
