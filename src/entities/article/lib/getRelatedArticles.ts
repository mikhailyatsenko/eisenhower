import type { Article } from '../types';
import { getPublishedArticles } from './getPublishedArticles';
import { pickPublishedArticles } from './pickPublishedArticles';

/** The published Articles this one leads to, in its own order */
export const getRelatedArticles = ({ slug, related }: Article): Article[] =>
  (related === 'all'
    ? getPublishedArticles()
    : pickPublishedArticles(related)
  ).filter((other) => other.slug !== slug);
