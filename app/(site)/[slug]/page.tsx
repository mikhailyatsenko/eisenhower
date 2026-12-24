export {
  ArticlePage as default,
  generateMetadata,
  generateStaticParams,
} from '@/pages/article';

// Any other address is a 404
export const dynamicParams = false;
