import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { within } from '@testing-library/react';
import { renderToString } from 'react-dom/server.node';
import { SITE_URL } from '@/shared/consts';
import AboutPage, { metadata } from '../../../app/(site)/about/page';

const LINKEDIN = 'https://www.linkedin.com/in/mikhailyatsenko/';

const showAbout = () => {
  document.body.innerHTML = renderToString(<AboutPage />);
  return within(document.body);
};

describe('/about', () => {
  it('has its own title, description and canonical', () => {
    expect(metadata.title).toBe(
      'About Mykhailo Yatsenko, the Author | Eisenhower Matrix',
    );
    expect(metadata.description).toMatch(/Mykhailo Yatsenko/);
    expect(metadata.alternates?.canonical).toBe('/about');
  });

  it('shows who made the app: the name and the photo', () => {
    const page = showAbout();

    expect(
      page.getAllByRole('heading', { level: 1 }).map((h) => h.textContent),
    ).toEqual(['About the author']);
    const photo = page.getByRole('img', { name: /^Mykhailo Yatsenko/ });
    expect(
      existsSync(join(process.cwd(), 'public', photo.getAttribute('src')!)),
    ).toBe(true);
    expect(photo).toHaveAttribute('width');
    expect(photo).toHaveAttribute('height');
  });

  it('leads to LinkedIn, the project’s repository and the matrix only', () => {
    const page = showAbout();

    expect(
      page.getAllByRole('link').map((link) => link.getAttribute('href')),
    ).toEqual(['https://github.com/mikhailyatsenko/eisenhower', LINKEDIN, '/']);
    expect(document.body.innerHTML).not.toMatch(/mailto:|tel:|@gmail/);
  });

  it('describes the author to search', () => {
    showAbout();

    expect(
      JSON.parse(
        document.querySelector('script[type="application/ld+json"]')!
          .textContent!,
      ),
    ).toEqual({
      '@context': 'https://schema.org',
      '@type': 'ProfilePage',
      dateModified: '2026-12-24T00:00:00Z',
      mainEntity: {
        '@type': 'Person',
        name: 'Mykhailo Yatsenko',
        url: `${SITE_URL}/about`,
        image: `${SITE_URL}/about/mykhailo-yatsenko.jpg`,
        jobTitle: 'Frontend Software Engineer',
        sameAs: [LINKEDIN],
      },
    });
  });
});
