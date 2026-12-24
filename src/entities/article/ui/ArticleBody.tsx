import { evaluateSync } from '@mdx-js/mdx';
import * as runtime from 'react/jsx-runtime';
import { TextLink } from '@/shared/ui/textLink';
import { AuthorNote } from '../components/AuthorNote';
import { PartHeading, SectionHeading } from '../components/Heading';
import { BulletList, NumberedList } from '../components/List';
import { Quadrant, Quadrants } from '../components/Quadrants';
import { Screenshot } from '../components/Screenshot';
import type { Article } from '../types';

// What Markdown turns into, and the components a text can use by name
const COMPONENTS = {
  h2: SectionHeading,
  h3: PartHeading,
  a: TextLink,
  // Has no size in Markdown, so it fails: a picture is a <Screenshot>
  img: Screenshot,
  ul: BulletList,
  ol: NumberedList,
  AuthorNote,
  Quadrant,
  Quadrants,
  Screenshot,
};

/** The text of an Article. MDX compiles here, on the server, at build time. */
export const ArticleBody = ({ article }: { article: Article }) => {
  const { default: Content } = evaluateSync(
    { path: article.file, value: article.body },
    runtime,
  );

  return (
    <div className="space-y-3 text-gray-700 dark:text-gray-300">
      <Content components={COMPONENTS} />
    </div>
  );
};
