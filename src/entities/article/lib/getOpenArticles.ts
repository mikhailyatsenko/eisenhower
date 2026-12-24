import { getAllArticles } from './getAllArticles';
import { getPublishedArticles } from './getPublishedArticles';
import { isProduction } from './isProduction';

/** What opens by its address: outside production drafts do too */
export const getOpenArticles = () =>
  isProduction() ? getPublishedArticles() : getAllArticles();
