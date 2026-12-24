import { getAllArticles } from '@/entities/article';
import { articleSource, placeArticles } from './articleFiles';
import { articleProblems } from './articleProblems';

const LINK = '[Hub](/eisenhower-matrix)';
const SHOT =
  '<Screenshot src="/articles/cover.png" alt="A" width={12} height={6} />';

describe('The Articles of the site', () => {
  it('has the hub', () => {
    expect(getAllArticles().map(({ slug }) => slug)).toContain(
      'eisenhower-matrix',
    );
  });

  it.each(getAllArticles().map((article) => [article.slug, article] as const))(
    '%s is in order',
    (_, article) => {
      expect(articleProblems(article)).toEqual([]);
    },
  );
});

describe('The check of an Article', () => {
  let removeArticles: () => void;

  const problemsOf = (
    frontmatter: Record<string, unknown>,
    body?: string,
    slug = 'checked',
  ) => {
    removeArticles = placeArticles({
      'eisenhower-matrix': articleSource({ related: 'all' }),
      ready: articleSource(),
      draft: articleSource({ status: 'draft' }),
      [slug]: articleSource(frontmatter, body),
    });
    return articleProblems(getAllArticles().find((a) => a.slug === slug)!);
  };

  afterEach(() => {
    jest.restoreAllMocks();
    removeArticles();
  });

  it('lets a sound one through', () => {
    expect(
      problemsOf(
        { related: ['ready'] },
        `## Part one\n\n${LINK} [app](/) [part](#part-one) [file](/articles/cover.png) [out](https://example.com)\n\n${SHOT}`,
      ),
    ).toEqual([]);
  });

  it.each([
    [
      'an unwritten Author note',
      {},
      `${LINK}\n\n${SHOT}\n\n<AuthorNote todo="Why?" />`,
      'Author note is not written',
    ],
    ['no Screenshot', {}, LINK, 'no Screenshot'],
    [
      'an unknown related slug',
      { related: ['nowhere'] },
      undefined,
      'related to "nowhere", which is not published',
    ],
    [
      'a draft among related',
      { related: ['ready', 'draft'] },
      undefined,
      'related to "draft", which is not published',
    ],
    [
      'no file of a Screenshot',
      {},
      `${LINK}\n\n${SHOT.replace('cover', 'lost')}`,
      'no image /articles/lost.png',
    ],
    [
      'no file of its image',
      { image: { src: '/articles/lost.png', alt: 'A' } },
      undefined,
      'no image /articles/lost.png',
    ],
    [
      'a link to nowhere',
      {},
      `${LINK} [x](/nowhere)\n\n${SHOT}`,
      'broken link /nowhere',
    ],
    [
      'a link to a draft',
      {},
      `${LINK} [x](/draft)\n\n${SHOT}`,
      'broken link /draft',
    ],
    [
      'a link to a missing part',
      {},
      `${LINK} [x](#gone)\n\n${SHOT}`,
      'broken link #gone',
    ],
    [
      'a link to a folder',
      {},
      `${LINK} [x](/articles)\n\n${SHOT}`,
      'broken link /articles',
    ],
    [
      'itself among related',
      { related: ['checked'] },
      undefined,
      'related to itself',
    ],
    [
      'related: all outside the hub',
      { related: 'all' },
      undefined,
      'related: all is for the hub only',
    ],
    ['no link to the hub', {}, SHOT, 'no link to the hub'],
  ])('stops %s', (_, frontmatter, body, problem) => {
    expect(problemsOf(frontmatter, body)).toEqual([problem]);
  });

  it('takes a link to a part of the hub', () => {
    expect(problemsOf({}, `[Hub](/eisenhower-matrix#faq)\n\n${SHOT}`)).toEqual(
      [],
    );
  });

  it('asks no link to the hub from the hub', () => {
    expect(problemsOf({ related: 'all' }, SHOT, 'eisenhower-matrix')).toEqual(
      [],
    );
  });

  it('lets a draft wait for its Author note and Screenshot', () => {
    expect(
      problemsOf({ status: 'draft' }, `${LINK}\n\n<AuthorNote todo="Why?" />`),
    ).toEqual([]);
  });
});
