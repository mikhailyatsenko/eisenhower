import type { Article } from '../types';
import { getPublishedArticles } from './getPublishedArticles';

/** The published Articles this one leads to, in its own order */
export const getRelatedArticles = ({ slug, related }: Article): Article[] => {
  const others = getPublishedArticles().filter((other) => other.slug !== slug);
  if (related === 'all') return others;
  return related.flatMap((name) => others.find((o) => o.slug === name) ?? []);
};
