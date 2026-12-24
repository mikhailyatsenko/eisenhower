import { evaluateSync } from '@mdx-js/mdx';
import * as runtime from 'react/jsx-runtime';
import { TextLink } from '@/shared/ui/textLink';
import { AuthorNote } from '../components/AuthorNote';
import { PartHeading, SectionHeading } from '../components/Heading';
import { Quadrant, Quadrants } from '../components/Quadrants';
import { Screenshot } from '../components/Screenshot';
import type { Article } from '../types';

// What Markdown turns into, and the components a text can use by name
const COMPONENTS = {
  h2: SectionHeading,
  h3: PartHeading,
  a: TextLink,
  ul: ({ children }: { children?: React.ReactNode }) => (
    <ul className="list-disc space-y-2 pl-5">{children}</ul>
  ),
  ol: ({ children }: { children?: React.ReactNode }) => (
    <ol className="list-decimal space-y-2 pl-5">{children}</ol>
  ),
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
