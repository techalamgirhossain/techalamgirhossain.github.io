import { legacyStoryRoute } from '@/views/routes';

const route = legacyStoryRoute('en');

export const dynamicParams = false;
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
