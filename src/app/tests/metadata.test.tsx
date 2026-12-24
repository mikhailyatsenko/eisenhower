import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Metadata } from 'next';
import { renderToString } from 'react-dom/server.node';
import { SITE_URL } from '@/shared/consts';
import HomePage, { metadata as home } from '../../../app/(app)/page';
import ArticlePage, { generateMetadata } from '../../../app/(site)/[slug]/page';
import AboutPage, { metadata as about } from '../../../app/(site)/about/page';
import HelpPage, { metadata as help } from '../../../app/(site)/help/page';
import PrivacyPage, {
  metadata as privacy,
} from '../../../app/(site)/privacy/page';
import { metadata as root } from '../../../app/layout';
import sitemap from '../../../app/sitemap';

// External boundary: no real Firebase on the server render
jest.mock('@/shared/config/firebaseConfig', () => ({ app: {} }));

// External boundary: the Next app router isn't mounted outside Next
jest.mock('next/navigation', () => ({
  useRouter: () => ({ replace: jest.fn(), push: jest.fn() }),
  useSearchParams: () => new URLSearchParams(),
  usePathname: () => '/',
}));

interface Route {
  metadata: Metadata;
  page: React.ReactElement;
  /** Types of its structured data */
  jsonLd: string[];
}

const ROUTES: Record<string, Route> = {
  '/': { metadata: home, page: <HomePage />, jsonLd: ['WebSite'] },
  '/help': { metadata: help, page: <HelpPage />, jsonLd: [] },
  '/about': { metadata: about, page: <AboutPage />, jsonLd: ['ProfilePage'] },
  '/privacy': { metadata: privacy, page: <PrivacyPage />, jsonLd: [] },
};

const PATHS = sitemap().map(({ url }) => url.slice(SITE_URL.length));

/** Any address of the sitemap that has no route of its own is an Article */
const openRoute = async (path: string): Promise<Route> => {
  if (ROUTES[path]) return ROUTES[path];
  const props = { params: Promise.resolve({ slug: path.slice(1) }) };
  return {
    metadata: await generateMetadata(props),
    page: await ArticlePage(props),
    jsonLd: ['Article'],
  };
};

/** As Next does it: a field of the page replaces the root's one whole */
const metadataOf = async (path: string) => ({
  ...root,
  ...(await openRoute(path)).metadata,
});

const jsonLdOf = async (path: string) => {
  document.body.innerHTML = renderToString((await openRoute(path)).page);
  return [
    ...document.querySelectorAll('script[type="application/ld+json"]'),
  ].map((script) => JSON.parse(script.textContent!));
};

const pngSize = (src: string) => {
  const file = readFileSync(join(process.cwd(), 'public', src));
  expect(file.toString('latin1', 1, 4)).toBe('PNG');
  return [file.readUInt32BE(16), file.readUInt32BE(20)];
};

describe('The home page in search', () => {
  it('says that the matrix is free and needs no sign-up', () => {
    expect(home.title).toBe('Eisenhower Matrix Online — Free, No Sign-Up');
    expect(home.description).toBe(
      'Sort tasks into Do First, Schedule, Delegate and Eliminate. Free, works in your browser, no account needed. Print it or save as PDF.',
    );
  });

  it('gives the name of the site', async () => {
    expect(await jsonLdOf('/')).toEqual([
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'Eisenhower Matrix',
        alternateName: 'Howereisen',
        url: 'https://howereisen.com/',
      },
    ]);
  });
});

describe('The pages of the sitemap', () => {
  it.each(['title', 'description'] as const)(
    'have a %s of their own',
    async (field) => {
      const values = await Promise.all(
        PATHS.map(async (path) => (await openRoute(path)).metadata[field]),
      );

      values.forEach((value) => expect(value).toBeTruthy());
      expect(new Set(values).size).toBe(PATHS.length);
    },
  );

  it.each(PATHS)('%s has a canonical and a link preview', async (path) => {
    const { title, description, alternates, openGraph, twitter } =
      await metadataOf(path);
    const image = { url: expect.any(String), alt: expect.any(String) };

    expect(alternates?.canonical).toBe(path);
    expect(openGraph).toMatchObject({
      siteName: 'Eisenhower Matrix',
      title,
      description,
      url: path,
      images: [{ ...image, width: 1200, height: 630 }],
    });
    expect(twitter).toMatchObject({
      card: 'summary_large_image',
      title,
      description,
      images: [image],
    });
  });

  it.each(PATHS)('%s shows an existing 1200×630 picture', async (path) => {
    const { openGraph, twitter } = await metadataOf(path);
    const [{ url, alt }] = openGraph!.images as { url: string; alt: string }[];

    expect(alt).toBeTruthy();
    expect(pngSize(url)).toEqual([1200, 630]);
    expect(twitter!.images).toEqual([{ url, alt }]);
  });

  it('share the picture of the matrix, and an Article has its own', async () => {
    const pictures = await Promise.all(
      ['/', '/help', '/about', '/privacy', '/eisenhower-matrix'].map(
        async (path) => (await metadataOf(path)).openGraph!.images,
      ),
    );

    expect(pictures).toMatchObject([
      ...Array(4).fill([{ url: '/link-preview.png' }]),
      [{ url: '/articles/eisenhower-matrix/preview.png' }],
    ]);
  });

  it.each(PATHS)('%s has only its own structured data', async (path) => {
    const types = (await jsonLdOf(path)).map((data) => data['@type']);

    expect(types).toEqual((await openRoute(path)).jsonLd);
  });
});
