import { AUTHOR } from '@/entities/article';
import { JsonLd } from '@/shared/ui/jsonLd';
import { OpenMatrixLink } from '@/shared/ui/openMatrixLink';
import { TextLink } from '@/shared/ui/textLink';
import { TextPage } from '@/shared/ui/textPage';
import { JOB_TITLE, LINKEDIN_URL, REPOSITORY_URL } from '../consts';
import { getProfileJsonLd } from '../lib';

// Server component: the whole text is in the HTML for readers and search
export const AboutPage = () => (
  <TextPage>
    <JsonLd data={getProfileJsonLd()} />
    <h1 className="mb-8 text-4xl font-bold">About the author</h1>
    <div className="mb-10 flex flex-col items-start gap-8 sm:flex-row">
      {/* next/image would add its JS to a page that has none of its own */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={AUTHOR.photo}
        alt={`${AUTHOR.name}, the author of the app`}
        width={400}
        height={400}
        className="h-40 w-40 shrink-0 rounded-2xl"
      />
      <div className="max-w-prose space-y-4 text-gray-700 dark:text-gray-300">
        <p>
          I’m {AUTHOR.name}, a {JOB_TITLE.toLowerCase()} in Berlin. I have been
          building web apps and SaaS products for more than eight years, with
          React and TypeScript.
        </p>
        <p>
          I made this app for myself, because I like the approach. The
          Eisenhower Matrix asks two plain questions about every task: is it
          urgent, and is it important? For me that is a clearer way to decide
          what to do first than one long list.
        </p>
        <p>
          I use the app myself, and anyone else can too: it is free and works
          without an account. The source code is{' '}
          <TextLink href={REPOSITORY_URL}>on GitHub</TextLink>, and you can find
          me <TextLink href={LINKEDIN_URL}>on LinkedIn</TextLink>.
        </p>
      </div>
    </div>
    <OpenMatrixLink />
  </TextPage>
);
