import { SITE_URL } from '@/shared/consts';
import { toDateTime } from '@/shared/lib/toDateTime';
import { AUTHOR } from '../consts';
import type { Article } from '../types';

/** The Article for search engines, from the same fields as the page */
export const getArticleJsonLd = (article: Article) => ({
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: article.h1,
  description: article.description,
  image: `${SITE_URL}${article.image.src}`,
  datePublished: toDateTime(article.published),
  dateModified: toDateTime(article.updated),
  author: { '@type': 'Person', name: AUTHOR.name, url: AUTHOR.url },
  mainEntityOfPage: `${SITE_URL}/${article.slug}`,
});
