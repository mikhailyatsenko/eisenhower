import { screen, within } from '@testing-library/react';
import { renderToString } from 'react-dom/server.node';
import ArticlePage from '../../../app/(site)/[slug]/page';
import AboutPage from '../../../app/(site)/about/page';
import HelpPage from '../../../app/(site)/help/page';
import SiteLayout from '../../../app/(site)/layout';
import PrivacyPage from '../../../app/(site)/privacy/page';
import * as rootLayout from '../../../app/layout';
import NotFound, { metadata as notFoundMetadata } from '../../../app/not-found';
import { axe } from './axe';

// The guard of the light pages: whatever they or their layouts import, a
// Firebase client among it fails this whole file.
jest.mock('@/shared/api/cloudMatrix/client', () => {
  throw new Error('A site page loads the Firestore client');
});
jest.mock('@/shared/api/auth/client', () => {
  throw new Error('A site page loads the Firebase Auth client');
});
jest.mock('@/shared/config/firebaseConfig', () => {
  throw new Error('A site page loads the Firebase app');
});

// Next prefetches a link only in a production build: show what it is told
jest.mock('next/link', () => {
  const Link = jest.requireActual('next/link').default;
  return {
    __esModule: true,
    default: (props: { prefetch?: boolean }) => (
      <Link {...props} data-prefetch={String(props.prefetch)} />
    ),
  };
});

type Page = React.ReactElement | Promise<React.ReactElement>;

const show = async (page: Page) => {
  document.body.innerHTML = renderToString(await page);
};

const showHub = async () => (
  <SiteLayout>
    {await ArticlePage({
      params: Promise.resolve({ slug: 'eisenhower-matrix' }),
    })}
  </SiteLayout>
);

const PAGES: [string, Page][] = [
  ['/eisenhower-matrix', showHub()],
  [
    '/help',
    <SiteLayout key="help">
      <HelpPage />
    </SiteLayout>,
  ],
  [
    '/about',
    <SiteLayout key="about">
      <AboutPage />
    </SiteLayout>,
  ],
  [
    '/privacy',
    <SiteLayout key="privacy">
      <PrivacyPage />
    </SiteLayout>,
  ],
  ['404', <NotFound key="404" />],
];

describe('Site pages', () => {
  it('would not get past the guard with the app layout', () => {
    expect(() =>
      jest.isolateModules(() => {
        jest.requireActual('../../../app/(app)/layout');
      }),
    ).toThrow(/A site page loads/);
  });

  describe.each(PAGES)('%s', (_, page) => {
    it('has a header with the logo, the theme and the way to the matrix only', async () => {
      await show(page);
      const header = within(screen.getByRole('banner'));

      expect(
        header.getAllByRole('link').map((link) => link.textContent),
      ).toEqual(['Eisenhower Matrix', 'Open the matrix']);
      header
        .getAllByRole('link')
        .forEach((link) => expect(link).toHaveAttribute('href', '/'));
      expect(
        header.getByRole('button', { name: 'Switch theme' }),
      ).toBeInTheDocument();
      // No account and no view tabs
      expect(header.getAllByRole('button')).toHaveLength(1);
      expect(header.queryByRole('tablist')).not.toBeInTheDocument();
      expect(
        screen.queryByRole('status', { name: 'Sync status' }),
      ).not.toBeInTheDocument();
    });

    it('does not load the app ahead of a click', async () => {
      await show(page);

      const toMatrix = screen
        .getAllByRole('link')
        .filter((link) => link.getAttribute('href') === '/');

      expect(toMatrix.length).toBeGreaterThanOrEqual(2);
      toMatrix.forEach((link) =>
        expect(link).toHaveAttribute('data-prefetch', 'false'),
      );
    });

    it('has the footer, without the hint for the matrix keys', async () => {
      await show(page);
      // Testing Library counts the "Last updated" footer inside main too
      const footer = screen.getAllByRole('contentinfo').at(-1)!;

      expect(screen.getByRole('main')).not.toContainElement(footer);
      expect(
        within(footer).getByRole('link', { name: 'Privacy' }),
      ).toHaveAttribute('href', '/privacy');
      expect(document.body).not.toHaveTextContent('Quick add');
    });

    it('has no axe violations', async () => {
      await show(page);

      expect(await axe(document.body)).toHaveNoViolations();
    });
  });

  it('404 says so and leads to the matrix from the page itself', async () => {
    await show(<NotFound />);
    const main = within(screen.getByRole('main'));

    expect(main.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Page not found',
    );
    expect(main.getByRole('link', { name: 'Open the matrix' })).toHaveAttribute(
      'href',
      '/',
    );
  });

  it('404 takes no canonical from the root layout and has none of its own', () => {
    expect(rootLayout.metadata).not.toHaveProperty('alternates');
    expect(notFoundMetadata).not.toHaveProperty('alternates');
    expect(notFoundMetadata.title).toMatch(/Page not found/);
  });
});
