import { within } from '@testing-library/react';
import { renderToString } from 'react-dom/server.node';
import { SITE_URL } from '@/shared/consts';
import { MATRIX_KEYS, QUADRANTS } from '@/shared/consts/quadrants';
import ArticlePage, {
  dynamicParams,
  generateMetadata,
  generateStaticParams,
} from '../../../app/(site)/[slug]/page';
import sitemap from '../../../app/sitemap';
import { articleSource, setBuild, placeArticles } from './articleFiles';
import { axe } from './axe';

const paramsOf = (slug: string) => ({ params: Promise.resolve({ slug }) });

const showArticle = async (slug: string) => {
  document.body.innerHTML = renderToString(await ArticlePage(paramsOf(slug)));
  return within(document.body);
};

const jsonLd = () =>
  JSON.parse(
    document.querySelector('script[type="application/ld+json"]')!.textContent!,
  );

const sitemapEntry = (slug: string) =>
  sitemap().find(({ url }) => url === `${SITE_URL}/${slug}`);

let removeArticles: (() => void) | undefined;
const articles = (sources: Record<string, string>) => {
  removeArticles = placeArticles(sources);
};

afterEach(() => {
  jest.restoreAllMocks();
  removeArticles?.();
  removeArticles = undefined;
});

describe('/eisenhower-matrix', () => {
  it('keeps its title, description and canonical', async () => {
    const metadata = await generateMetadata(paramsOf('eisenhower-matrix'));

    expect(metadata).toMatchObject({
      title: 'Eisenhower Matrix Explained: Four Quadrants with Examples',
      alternates: { canonical: '/eisenhower-matrix' },
    });
    expect(metadata.description).toMatch(/^How the Eisenhower Matrix sorts/);
    expect(metadata.robots).toBeUndefined();
  });

  it('explains the method and nothing of the app’s instructions', async () => {
    const page = await showArticle('eisenhower-matrix');

    expect(
      page.getAllByRole('heading', { level: 1 }).map((h) => h.textContent),
    ).toEqual([
      'The Eisenhower Matrix: prioritize tasks by urgency and importance',
    ]);
    // No "Go deeper" while there are no other Articles
    expect(
      page.getAllByRole('heading', { level: 2 }).map((h) => h.textContent),
    ).toEqual(['What is the Eisenhower Matrix?', 'The four quadrants', 'FAQ']);
    expect(
      page.getAllByRole('heading', { level: 3 }).map((h) => h.textContent),
    ).toEqual([
      'Do First',
      'Schedule',
      'Delegate',
      'Eliminate',
      'How is urgent different from important?',
      'What if everything feels urgent and important?',
    ]);
    expect(document.body).toHaveTextContent('Keep the balance:');
    document.querySelector('script')!.remove();
    expect(document.body).not.toHaveTextContent(
      /action panel|\+ Add|sign-up|drag/i,
    );
    expect(page.queryByRole('table')).not.toBeInTheDocument();
  });

  it('names every quadrant with its criteria and examples, in matrix order', async () => {
    const page = await showArticle('eisenhower-matrix');
    const cards = within(page.getByRole('list')).getAllByRole('listitem');

    expect(cards).toHaveLength(4);
    MATRIX_KEYS.forEach((key, index) => {
      expect(cards[index]).toHaveTextContent(QUADRANTS[key].title);
      expect(cards[index]).toHaveTextContent(QUADRANTS[key].criteria);
      expect(cards[index]).toHaveTextContent(QUADRANTS[key].examples);
    });
    expect(cards[0]).toHaveTextContent(
      'Tasks that need your immediate attention.',
    );
  });

  it('shows the app in one screenshot', async () => {
    const page = await showArticle('eisenhower-matrix');

    const image = page.getByRole('img');
    expect(image).toHaveAccessibleName(/Do First, Schedule, Delegate/);
    expect(image).toHaveAttribute('width');
    expect(image).toHaveAttribute('height');
  });
});

describe('An Article', () => {
  it('is signed by the author, with the day of the update', async () => {
    articles({ one: articleSource() });
    const page = await showArticle('one');

    expect(page.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Heading on the page',
    );
    expect(document.body).toHaveTextContent(
      'By Mykhailo Yatsenko · Updated October 7, 2026',
    );
    expect(
      page.getByRole('link', { name: 'Mykhailo Yatsenko' }),
    ).toHaveAttribute('href', '/about');
    // The name is next to it: a screen reader hears it once
    expect(
      document.querySelector('img[src="/about/mykhailo-yatsenko.jpg"]'),
    ).toHaveAttribute('alt', '');
  });

  it('ends with its related Articles and the way to the matrix', async () => {
    articles({
      one: articleSource({ related: ['three', 'two'] }),
      two: articleSource({ card: { title: 'Second', text: 'About two' } }),
      three: articleSource({ card: { title: 'Third', text: 'About three' } }),
    });
    const page = await showArticle('one');

    const related = within(page.getByRole('region', { name: 'Related' }));
    expect(
      related
        .getAllByRole('link')
        .map((link) => [link.textContent, link.getAttribute('href')]),
    ).toEqual([
      ['Third', '/three'],
      ['Second', '/two'],
    ]);
    expect(related.getAllByRole('listitem')[0]).toHaveTextContent(
      'About three',
    );
    const last = page.getAllByRole('link').at(-1);
    expect(last).toHaveTextContent('Open the matrix');
    expect(last).toHaveAttribute('href', '/');
  });

  it('with related: all goes deeper into every other published one', async () => {
    articles({
      hub: articleSource({ related: 'all' }),
      two: articleSource({ card: { title: 'Second', text: 'About two' } }),
      three: articleSource({ status: 'draft' }),
    });
    const page = await showArticle('hub');

    const deeper = within(page.getByRole('region', { name: 'Go deeper' }));
    expect(
      deeper.getAllByRole('link').map((link) => link.getAttribute('href')),
    ).toEqual(['/two']);
    expect(page.queryByText('Related')).not.toBeInTheDocument();
  });

  it('describes itself to search as its frontmatter does', async () => {
    articles({ one: articleSource({ h1: 'Tags </script> stay text' }) });
    await showArticle('one');

    expect(jsonLd()).toEqual({
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: 'Tags </script> stay text',
      description: 'Description in search',
      image: `${SITE_URL}/articles/cover.png`,
      datePublished: '2026-10-01T00:00:00Z',
      dateModified: '2026-10-07T00:00:00Z',
      author: {
        '@type': 'Person',
        name: 'Mykhailo Yatsenko',
        url: `${SITE_URL}/about`,
      },
      mainEntityOfPage: `${SITE_URL}/one`,
    });
    expect(sitemapEntry('one')?.lastModified).toBe('2026-10-07');
  });

  it('is previewed with the picture of its frontmatter', async () => {
    articles({ one: articleSource() });
    const { openGraph } = await generateMetadata(paramsOf('one'));

    expect(openGraph?.images).toMatchObject([
      { url: '/articles/cover.png', alt: 'A filled matrix' },
    ]);
  });

  it('has no axe violations with everything a text can have', async () => {
    articles({
      one: articleSource(
        { related: ['two'] },
        [
          '## Section',
          'See [the hub](/two).',
          '- point',
          '1. step',
          '### Part',
          '<AuthorNote todo="Why?" />',
          '<AuthorNote>Because.</AuthorNote>',
          '<Screenshot src="/a.png" alt="A" width={12} height={6} />',
        ].join('\n\n'),
      ),
      two: articleSource(),
    });
    await showArticle('one');
    document.body.innerHTML = `<main>${document.body.innerHTML}</main>`;

    expect(await axe(document.body)).toHaveNoViolations();
  });

  it('has an anchor at every section', async () => {
    articles({ one: articleSource({}, '## What’s “urgent”?\n\n### Do First') });
    const page = await showArticle('one');

    expect(
      page.getByRole('heading', { name: 'What’s “urgent”?' }),
    ).toHaveAttribute('id', 'whats-urgent');
    expect(page.getByRole('heading', { name: 'Do First' })).toHaveAttribute(
      'id',
      'do-first',
    );
  });

  it.each(['alt=""', 'alt="A matrix" width={1200}'])(
    'does not build with a Screenshot that has only %s',
    async (attributes) => {
      articles({
        one: articleSource({}, `<Screenshot src="/a.png" ${attributes} />`),
      });

      await expect(showArticle('one')).rejects.toThrow(/Screenshot.*\/a\.png/);
    },
  );
});

describe('A Markdown image', () => {
  it('does not build: only a Screenshot has a size', async () => {
    articles({ one: articleSource({}, '![A matrix](/a.png)') });

    await expect(showArticle('one')).rejects.toThrow(/Screenshot.*\/a\.png/);
  });
});

describe('Author note', () => {
  const body =
    '<AuthorNote todo="Why this app?" />\n\n<AuthorNote>I plan on Sundays.</AuthorNote>';

  it('shows the place for it to the author', async () => {
    articles({ one: articleSource({}, body) });
    setBuild('preview');
    await showArticle('one');

    expect(document.body).toHaveTextContent('Why this app?');
    expect(document.body).toHaveTextContent('I plan on Sundays.');
  });

  it('keeps an unwritten one out of production', async () => {
    articles({ one: articleSource({}, body) });
    setBuild('production');
    await showArticle('one');

    expect(document.body).not.toHaveTextContent('Why this app?');
    expect(document.body).toHaveTextContent('I plan on Sundays.');
  });
});

describe('A draft', () => {
  beforeEach(() =>
    articles({
      hub: articleSource({ related: 'all' }),
      ready: articleSource({ related: ['draft'] }),
      draft: articleSource({ status: 'draft' }),
    }),
  );

  it('is nowhere in production', async () => {
    setBuild('production');

    expect(dynamicParams).toBe(false);
    expect(generateStaticParams()).toEqual([
      { slug: 'hub' },
      { slug: 'ready' },
    ]);
    await expect(ArticlePage(paramsOf('draft'))).rejects.toThrow(/404/);
    expect(sitemapEntry('draft')).toBeUndefined();
    expect(sitemapEntry('ready')).toBeDefined();
    const page = await showArticle('ready');
    expect(page.queryByText('Related')).not.toBeInTheDocument();
  });

  it.each(['dev', 'preview'] as const)(
    'opens by its address in %s, out of the index and the lists',
    async (build) => {
      setBuild(build);

      expect(generateStaticParams()).toContainEqual({ slug: 'draft' });
      const page = await showArticle('draft');
      expect(page.getByRole('heading', { level: 1 })).toBeInTheDocument();
      expect((await generateMetadata(paramsOf('draft'))).robots).toEqual({
        index: false,
      });
      expect(
        (await generateMetadata(paramsOf('ready'))).robots,
      ).toBeUndefined();
      expect(sitemapEntry('draft')).toBeUndefined();
    },
  );
});

describe('Invalid frontmatter', () => {
  it.each([
    ['updated', { updated: 'October 7, 2026' }],
    ['updated', { updated: '2026-09-30' }],
    ['published', { published: '2026-02-30' }],
    ['status', { status: 'ready' }],
    ['title', { title: '' }],
    ['related', { related: 'some' }],
    ['related', { related: ['a', 'b', 'c', 'd'] }],
    ['image.alt', { image: { src: '/articles/cover.png' } }],
    ['card', { card: undefined }],
    ['updatd', { updatd: '2026-10-07' }],
  ])('names the file and the field: %s', (field, frontmatter) => {
    articles({ sound: articleSource(), broken: articleSource(frontmatter) });

    expect(() => generateStaticParams()).toThrow(
      expect.objectContaining({
        message: expect.stringMatching(
          new RegExp(`content/articles/broken\\.mdx.*\\b${field}\\b`, 's'),
        ),
      }),
    );
  });

  it('is missed when there is none', () => {
    articles({ broken: 'Just text' });

    expect(() => generateStaticParams()).toThrow(
      /content\/articles\/broken\.mdx.*frontmatter/,
    );
  });

  it('is found without compiling the text', () => {
    articles({ one: articleSource({}, '<Unclosed') });

    expect(generateStaticParams()).toEqual([{ slug: 'one' }]);
  });
});
