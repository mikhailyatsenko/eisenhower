import Link from 'next/link';
import type { Article } from '../types';

/** The way to an Article: its card from the frontmatter, all of it a link */
export const ArticleCard = ({ slug, card }: Pick<Article, 'slug' | 'card'>) => (
  <div className="relative h-full rounded-xl border border-gray-200 p-4 text-gray-700 hover:border-gray-400 dark:border-gray-700 dark:text-gray-300 dark:hover:border-gray-500">
    <Link
      href={`/${slug}`}
      // Stretched over the card: a screen reader hears only the title
      className="font-medium text-indigo-700 underline underline-offset-2 outline-none after:absolute after:inset-0 after:rounded-xl focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-indigo-700 dark:text-indigo-300 dark:focus-visible:after:outline-indigo-300"
    >
      {card.title}
    </Link>
    <p className="mt-1">{card.text}</p>
  </div>
);
