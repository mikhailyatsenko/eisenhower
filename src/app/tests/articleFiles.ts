import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';

const FRONTMATTER = {
  title: 'Title in search',
  description: 'Description in search',
  h1: 'Heading on the page',
  query: 'target query',
  published: '2026-10-01',
  updated: '2026-10-07',
  status: 'published',
  related: [] as string[] | string,
  image: { src: '/articles/cover.png', alt: 'A filled matrix' },
  card: { title: 'Card title', text: 'Card text' },
};

const BODY = `Read the [guide](/eisenhower-matrix) first.

<Screenshot src="/articles/cover.png" alt="A filled matrix" width={1200} height={630} />
`;

/** The source of a sound Article, changed as the test needs */
export const articleSource = (
  frontmatter: Record<string, unknown> = {},
  body = BODY,
) =>
  // JSON is YAML too
  `---\n${JSON.stringify({ ...FRONTMATTER, ...frontmatter })}\n---\n\n${body}`;

/** A site folder with these Articles instead of the real ones */
export const placeArticles = (articles: Record<string, string>) => {
  const site = mkdtempSync(join(tmpdir(), 'articles-'));
  const files: Record<string, string> = { 'public/articles/cover.png': '' };
  Object.entries(articles).forEach(([slug, source]) => {
    files[`content/articles/${slug}.mdx`] = source;
  });
  Object.entries(files).forEach(([path, content]) => {
    mkdirSync(dirname(join(site, path)), { recursive: true });
    writeFileSync(join(site, path), content);
  });
  jest.spyOn(process, 'cwd').mockReturnValue(site);
  return () => rmSync(site, { recursive: true });
};

/** Runs the test as this kind of build */
export const setBuild = (build: 'production' | 'preview' | 'dev') =>
  jest.replaceProperty(process, 'env', {
    ...process.env,
    NODE_ENV: build === 'dev' ? 'development' : 'production',
    VERCEL_ENV: build === 'dev' ? undefined : build,
  });
