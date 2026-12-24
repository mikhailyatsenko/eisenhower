import type { Article } from '../types';
import { getPublishedArticles } from './getPublishedArticles';

/** The Articles with these slugs, in this order, without those not published */
export const pickPublishedArticles = (slugs: string[]): Article[] => {
  const published = getPublishedArticles();
  return slugs.flatMap(
    (slug) => published.find((article) => article.slug === slug) ?? [],
  );
};
