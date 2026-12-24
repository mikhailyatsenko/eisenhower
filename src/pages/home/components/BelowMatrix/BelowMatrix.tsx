import { twMerge } from 'tailwind-merge';
import { ArticleCard, pickPublishedArticles } from '@/entities/article';
import { Questions } from '@/shared/ui/textSection';
import { METHOD_SLUGS, QUESTIONS } from '../../consts';

const TITLE = 'mb-4 text-lg font-semibold text-gray-900 dark:text-gray-100';

/** For who scrolls past the matrix: where to read on and what the app is */
export const BelowMatrix = () => {
  const articles = pickPublishedArticles(METHOD_SLUGS);
  // One or two cards next to a column of questions would leave a hole under
  // them: the questions take the wide side then
  const isFew = articles.length <= 2;

  return (
    <div
      className={twMerge(
        'mx-auto mt-16 grid max-w-5xl gap-10 text-sm',
        isFew ? 'lg:grid-cols-[1fr_2fr]' : 'lg:grid-cols-[2fr_1fr]',
      )}
    >
      <section aria-labelledby="learn-the-method" className="flex flex-col">
        <h2 id="learn-the-method" className={TITLE}>
          Learn the method
        </h2>
        <ul
          className={twMerge(
            'grid gap-3 sm:grid-cols-2',
            // As tall together as the questions
            isFew ? 'lg:grid-cols-1' : 'lg:flex-1 lg:auto-rows-fr',
          )}
        >
          {articles.map(({ slug, card }) => (
            <li
              key={slug}
              className={twMerge(
                // Without a neighbour the last card takes the whole row
                'sm:last:odd:col-span-2',
                isFew && 'lg:last:odd:col-span-1',
              )}
            >
              <ArticleCard slug={slug} card={card} />
            </li>
          ))}
        </ul>
      </section>
      <section aria-labelledby="questions">
        <h2 id="questions" className={TITLE}>
          Free online Eisenhower Matrix: questions
        </h2>
        <div
          className={twMerge(
            'grid gap-x-10 gap-y-3 text-gray-700 sm:grid-cols-2 dark:text-gray-300',
            !isFew && 'lg:grid-cols-1',
          )}
        >
          <Questions questions={QUESTIONS} />
        </div>
      </section>
    </div>
  );
};
