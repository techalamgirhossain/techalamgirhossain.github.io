/* Built only when content/insights/ holds a published note (see next.config.ts). */
import { insightRoute } from '@/views/routes';

const route = insightRoute('de');

export const dynamicParams = false;
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
