import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Article } from '../types';
import { isProduction } from './isProduction';
import { parseArticle } from './parseArticle';

const FOLDER = 'content/articles';
const EXTENSION = '.mdx';

/** Every Article there is, drafts too, by slug. Doesn't compile the texts. */
export const getAllArticles = (): Article[] =>
  readdirSync(join(process.cwd(), FOLDER))
    .filter((name) => name.endsWith(EXTENSION))
    .sort()
    .map((name) => {
      const file = `${FOLDER}/${name}`;
      return parseArticle(
        name.slice(0, -EXTENSION.length),
        file,
        readFileSync(join(process.cwd(), file), 'utf8'),
      );
    });

/** What the site lists: the sitemap, cards, related Articles */
export const getPublishedArticles = () =>
  getAllArticles().filter(({ status }) => status === 'published');

/** What opens by its address: outside production drafts do too */
export const getOpenArticles = () =>
  isProduction() ? getPublishedArticles() : getAllArticles();

/** The published Articles this one leads to, in its own order */
export const getRelatedArticles = ({ slug, related }: Article): Article[] => {
  const others = getPublishedArticles().filter((other) => other.slug !== slug);
  if (related === 'all') return others;
  return related.flatMap((name) => others.find((o) => o.slug === name) ?? []);
};
