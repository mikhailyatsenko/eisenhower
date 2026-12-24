import { getPublishedArticles } from '@/entities/article';
import { METHOD_SLUGS } from '../consts';

/** The Articles the home page leads to; a draft isn't among them */
export const getMethodArticles = () => {
  const published = getPublishedArticles();
  return METHOD_SLUGS.flatMap(
    (slug) => published.find((article) => article.slug === slug) ?? [],
  );
};
