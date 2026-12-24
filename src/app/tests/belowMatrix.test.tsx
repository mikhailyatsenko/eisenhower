import { screen, within } from '@testing-library/react';
import { articleSource, placeArticles } from './articleFiles';
import { axe } from './axe';
import { renderHomePage } from './renderHomePage';

// Whole-page flows with axe run past the default 5 s on a cold pre-commit run
jest.setTimeout(20_000);

const METHOD = 'Learn the method';
const QUESTIONS = 'Free online Eisenhower Matrix: questions';

let removeArticles: (() => void) | undefined;
const articles = (sources: Record<string, string>) => {
  removeArticles = placeArticles(sources);
};

afterEach(() => {
  jest.restoreAllMocks();
  removeArticles?.();
  removeArticles = undefined;
});

const card = (title: string, status = 'published') =>
  articleSource({ status, card: { title, text: `About ${title}` } });

const cardLinks = () =>
  within(screen.getByRole('region', { name: METHOD }))
    .getAllByRole('link')
    .map((link) => [link.textContent, link.getAttribute('href')]);

describe('Under the matrix', () => {
  it('is in the server HTML, after the toast', async () => {
    const { reloadFromServer } = await renderHomePage();
    const page = within(await reloadFromServer());

    expect(
      page.getByRole('link', { name: 'The Eisenhower Matrix' }),
    ).toHaveAttribute('href', '/eisenhower-matrix');
    const toast = page.getByRole('status', { name: 'Notifications' });
    [METHOD, QUESTIONS].forEach((name) =>
      expect(
        toast.compareDocumentPosition(
          page.getByRole('heading', { level: 2, name }),
        ) & Node.DOCUMENT_POSITION_FOLLOWING,
      ).toBeTruthy(),
    );
  });

  it('answers four questions about the app in plain sight', async () => {
    await renderHomePage();
    const questions = within(screen.getByRole('region', { name: QUESTIONS }));

    expect(
      questions
        .getAllByRole('heading', { level: 3 })
        .map((heading) => heading.textContent),
    ).toEqual([
      'Is this Eisenhower Matrix app free?',
      'How do I create an Eisenhower Matrix online?',
      'Where are my tasks stored?',
      'Can I print it?',
    ]);
    expect(questions.getByText(/no subscription, no ads/)).toBeVisible();
    expect(questions.getByText(/choose Save as PDF/)).toBeVisible();
  });

  it('shows the cards of the six Articles in the order of the method', async () => {
    articles({
      'eisenhower-matrix': card('Hub'),
      'eisenhower-matrix-adhd': card('ADHD'),
      'eisenhower-matrix-alternatives': card('Alternatives'),
      'eisenhower-matrix-examples': card('Examples'),
      'eisenhower-matrix-for-students': card('Students'),
      'eisenhower-matrix-template': card('Template'),
      'eisenhower-matrix-vs-kanban': card('Kanban'),
    });
    await renderHomePage();

    expect(cardLinks()).toEqual([
      ['Hub', '/eisenhower-matrix'],
      ['Examples', '/eisenhower-matrix-examples'],
      ['Template', '/eisenhower-matrix-template'],
      ['Students', '/eisenhower-matrix-for-students'],
      ['ADHD', '/eisenhower-matrix-adhd'],
      ['Alternatives', '/eisenhower-matrix-alternatives'],
    ]);
    expect(screen.getByRole('region', { name: METHOD })).toHaveTextContent(
      'About Examples',
    );
    expect(await axe(document.body)).toHaveNoViolations();
  });

  it('leaves out a draft', async () => {
    articles({
      'eisenhower-matrix': card('Hub'),
      'eisenhower-matrix-examples': card('Examples', 'draft'),
      'eisenhower-matrix-adhd': card('ADHD'),
    });
    await renderHomePage();

    expect(cardLinks()).toEqual([
      ['Hub', '/eisenhower-matrix'],
      ['ADHD', '/eisenhower-matrix-adhd'],
    ]);
  });
});
