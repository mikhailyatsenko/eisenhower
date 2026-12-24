import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Article } from '../types';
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
