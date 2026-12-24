import { getAllArticles } from './getAllArticles';

/** What the site lists: the sitemap, cards, related Articles */
export const getPublishedArticles = () =>
  getAllArticles().filter(({ status }) => status === 'published');
