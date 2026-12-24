import { screen, within } from '@testing-library/react';
import { renderHomePage } from './renderHomePage';

describe('Footer', () => {
  it('links to the Article, the Help page, About and the privacy policy', async () => {
    await renderHomePage();

    const links = within(screen.getByRole('contentinfo')).getAllByRole('link');

    expect(
      links.map((link) => [link.textContent, link.getAttribute('href')]),
    ).toEqual([
      ['Eisenhower Matrix guide', '/eisenhower-matrix'],
      ['Help', '/help'],
      ['About', '/about'],
      ['Privacy', '/privacy'],
    ]);
  });

  it('has the author’s address', async () => {
    await renderHomePage();

    expect(screen.getByRole('contentinfo')).toHaveTextContent(
      'yatsenkomike@gmail.com',
    );
  });

  it('comes after the hint for the digit keys, not with it inside', async () => {
    await renderHomePage();

    const footer = screen.getByRole('contentinfo');
    expect(footer).not.toHaveTextContent('Quick add');
    expect(footer.previousElementSibling).toBe(screen.getByRole('main'));
    expect(screen.getByRole('main').lastElementChild).toHaveTextContent(
      'Quick add: press keys 1-4',
    );
  });

  it('has no hint for the keys on a touch screen', async () => {
    Object.defineProperty(navigator, 'maxTouchPoints', {
      configurable: true,
      value: 5,
    });
    try {
      await renderHomePage({ viewport: { pointer: 'coarse', width: 390 } });

      expect(document.body).not.toHaveTextContent('Quick add');
    } finally {
      Reflect.deleteProperty(navigator, 'maxTouchPoints');
    }
  });
});
