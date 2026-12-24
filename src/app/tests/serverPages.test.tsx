import { within } from '@testing-library/react';
import { renderToString } from 'react-dom/server.node';
import {
  ADD_HINT,
  DEADLINE_SHORTCUTS,
  MATRIX_SHORTCUTS,
  SITE_URL,
} from '@/shared/consts';
import { MATRIX_KEYS, QUADRANTS } from '@/shared/consts/quadrants';
import HomePage, { metadata as homeMetadata } from '../../../app/(app)/page';
import EisenhowerMatrixPage, {
  metadata,
} from '../../../app/(site)/eisenhower-matrix/page';
import HelpPage, {
  metadata as helpMetadata,
} from '../../../app/(site)/help/page';
import PrivacyPage from '../../../app/(site)/privacy/page';
import sitemap from '../../../app/sitemap';
import { axe } from './axe';

// External boundary: no real Firebase on the server render
jest.mock('@/shared/config/firebaseConfig', () => ({ app: {} }));

// External boundary: the Next app router isn't mounted outside Next
jest.mock('next/navigation', () => ({
  useRouter: () => ({ replace: jest.fn(), push: jest.fn() }),
  useSearchParams: () => new URLSearchParams(),
  usePathname: () => '/',
}));

const renderServerHtml = (page: React.ReactElement) => {
  document.body.innerHTML = '';
  const container = document.body.appendChild(document.createElement('div'));
  // Server HTML only: no effects run, nothing is hydrated
  container.innerHTML = renderToString(page);
  return container;
};

const questionsOn = (page: HTMLElement) =>
  within(within(page).getByRole('region', { name: 'FAQ' }))
    .getAllByRole('heading', { level: 3 })
    .map((heading) => heading.textContent);

describe('Server pages', () => {
  it('home page has the h1 in its server HTML', () => {
    const page = renderServerHtml(<HomePage />);

    const headings = within(page).getAllByRole('heading', { level: 1 });
    expect(headings).toHaveLength(1);
    expect(headings[0]).toHaveTextContent(
      'Eisenhower Matrix — prioritize tasks by urgency and importance',
    );
  });

  it('home page sets its own canonical', () => {
    expect(homeMetadata.alternates?.canonical).toBe('/');
  });

  describe('/eisenhower-matrix', () => {
    it('has its own title and description', () => {
      expect(metadata.title).toMatch(/Eisenhower Matrix/);
      expect(metadata.description).toBeTruthy();
      expect(metadata.alternates?.canonical).toBe('/eisenhower-matrix');
    });

    it('explains the method and nothing of the app’s instructions', () => {
      const page = renderServerHtml(<EisenhowerMatrixPage />);

      expect(within(page).getAllByRole('heading', { level: 1 })).toHaveLength(
        1,
      );
      const sections = within(page)
        .getAllByRole('heading', { level: 2 })
        .map((heading) => heading.textContent);
      expect(sections).toEqual([
        'What is the Eisenhower Matrix?',
        'The four quadrants',
        'FAQ',
      ]);
      expect(page).toHaveTextContent('Keep the balance:');
      expect(questionsOn(page)).toEqual([
        'How is urgent different from important?',
        'What if everything feels urgent and important?',
      ]);
      expect(page).not.toHaveTextContent(/action panel|\+ Add|sign-up|drag/i);
      expect(within(page).queryByRole('table')).not.toBeInTheDocument();
    });

    it('names every quadrant with its criteria and examples, in matrix order', () => {
      const page = renderServerHtml(<EisenhowerMatrixPage />);

      const quadrantList = within(
        within(page).getByRole('region', { name: 'The four quadrants' }),
      ).getByRole('list');
      const cards = within(quadrantList).getAllByRole('listitem');

      expect(
        cards.map((card) => within(card).getByRole('heading').textContent),
      ).toEqual(MATRIX_KEYS.map((key) => QUADRANTS[key].title));
      MATRIX_KEYS.forEach((key, index) => {
        expect(cards[index]).toHaveTextContent(QUADRANTS[key].criteria);
        expect(cards[index]).toHaveTextContent(QUADRANTS[key].examples);
      });
      expect(cards[0]).toHaveTextContent(
        'e.g. Server is down, tax return due tomorrow',
      );
    });

    it('ends with a link that opens the matrix', () => {
      const page = renderServerHtml(<EisenhowerMatrixPage />);

      expect(
        within(page).getByRole('link', { name: 'Open the matrix' }),
      ).toHaveAttribute('href', '/');
    });

    it('has no axe violations', async () => {
      const page = renderServerHtml(<EisenhowerMatrixPage />);

      expect(await axe(page)).toHaveNoViolations();
    });
  });

  describe('/help', () => {
    it('has its own title, description and canonical', () => {
      expect(helpMetadata.title).toBe(
        'Help: How to Use the App | Eisenhower Matrix',
      );
      expect(helpMetadata.description).toBeTruthy();
      expect(helpMetadata.description).not.toBe(metadata.description);
      expect(helpMetadata.alternates?.canonical).toBe('/help');
    });

    it('has the instructions, the sign-up answer and the app’s questions', () => {
      const page = renderServerHtml(<HelpPage />);

      expect(within(page).getAllByRole('heading', { level: 1 })).toHaveLength(
        1,
      );
      expect(
        within(page)
          .getAllByRole('heading', { level: 2 })
          .map((heading) => heading.textContent),
      ).toEqual(['How to use the app', 'No sign-up needed', 'FAQ']);
      expect(page).toHaveTextContent(
        'No sign-up: tasks stay in this browser; sign in with Google to sync',
      );
      expect(questionsOn(page)).toEqual([
        'Where are my tasks stored?',
        'Is it free?',
      ]);
    });

    it('sends a reader new to the method to its page', () => {
      const page = renderServerHtml(<HelpPage />);

      expect(
        within(page).getByRole('link', { name: 'Eisenhower Matrix guide' }),
      ).toHaveAttribute('href', '/eisenhower-matrix');
    });

    it('explains adding in the quadrant, selection, the action panel, the keys and drag', () => {
      const page = renderServerHtml(<HelpPage />);
      const howTo = within(page).getByRole('region', {
        name: 'How to use the app',
      });

      expect(howTo).toHaveTextContent(ADD_HINT);
      expect(ADD_HINT).toMatch(
        /^To add a task, press \+ Add in a quadrant’s title/,
      );
      expect(ADD_HINT).toContain(
        'the strip at the bottom sets a deadline for the new task',
      );
      expect(howTo).toHaveTextContent('1 for Do First, 2 for Schedule');
      expect(howTo).not.toHaveTextContent('open the form');
      expect(howTo).not.toHaveTextContent(/New task|full form/);

      expect(howTo).toHaveTextContent('Click or tap a task to select it');
      expect(howTo).toHaveTextContent('action panel');
      expect(howTo).toHaveTextContent('Move to');
      expect(howTo).toHaveTextContent(
        'Complete, Edit, Move to one of the other quadrants, Deadline and Delete',
      );
      expect(howTo).toHaveTextContent(
        'Edit and Deadline turn the panel itself into a text field or deadline choices, with no window on top',
      );
      expect(howTo).toHaveTextContent(
        'Tomorrow, This weekend, Next week or any date, with a time',
      );
      expect(howTo).toHaveTextContent(
        'Completed tasks are at the end of List view',
      );
      expect(howTo).toHaveTextContent(
        'Matrix and List at the top of the page switch',
      );
      expect(howTo).toHaveTextContent(
        'Drag a task to reorder or move it; long-press on touch',
      );
      MATRIX_SHORTCUTS.forEach(({ keys, action }) => {
        keys.forEach((key) =>
          expect(
            within(howTo).getAllByText(key, { selector: 'kbd' }).length,
          ).toBeGreaterThan(0),
        );
        expect(howTo).toHaveTextContent(action);
      });
      const deadlineTable = within(howTo).getByRole('heading', {
        level: 3,
        name: 'Choosing a deadline',
      }).nextElementSibling as HTMLElement;
      DEADLINE_SHORTCUTS.forEach(({ keys, action }) => {
        keys.forEach((key) =>
          expect(
            within(deadlineTable).getAllByText(key, { selector: 'kbd' }).length,
          ).toBeGreaterThan(0),
        );
        expect(deadlineTable).toHaveTextContent(action);
      });
      // The deadline strip of the add field shares the keys
      expect(deadlineTable).toHaveTextContent('while adding a task, add it');
      expect(deadlineTable).toHaveTextContent(
        'from the deadline strip back to the add field',
      );
      // Selection replaced the hover buttons
      expect(howTo).not.toHaveTextContent('Hover over a task');
    });

    it('explains printing and saving as PDF', () => {
      const page = renderServerHtml(<HelpPage />);
      const howTo = within(page).getByRole('region', {
        name: 'How to use the app',
      });

      expect(howTo).toHaveTextContent('press Print at the top of the page');
      expect(howTo).toHaveTextContent('Ctrl+P (Cmd+P on a Mac)');
      expect(howTo).toHaveTextContent('Save as PDF');
    });

    it('explains the phone: full screen, tap, the bottom panel, long-press drag', () => {
      const page = renderServerHtml(<HelpPage />);
      const howTo = within(page).getByRole('region', {
        name: 'How to use the app',
      });
      const phone = within(howTo).getByRole('heading', { name: 'On a phone' })
        .nextElementSibling as HTMLElement;

      expect(phone).toHaveTextContent('full screen');
      expect(phone).toHaveTextContent('Back to matrix');
      expect(phone).toHaveTextContent('Tap a task');
      expect(phone).toHaveTextContent('panel at the bottom of the screen');
      expect(phone).toHaveTextContent(
        'Complete, Edit and Delete, under them the deadline, and Move to',
      );
      expect(phone).toHaveTextContent('Move to');
      expect(phone).toHaveTextContent('press and hold');
    });

    it('ends with a link that opens the matrix', () => {
      const page = renderServerHtml(<HelpPage />);

      expect(
        within(page).getByRole('link', { name: 'Open the matrix' }),
      ).toHaveAttribute('href', '/');
    });

    it('has no axe violations', async () => {
      const page = renderServerHtml(<HelpPage />);

      expect(await axe(page)).toHaveNoViolations();
    });
  });

  describe('sitemap', () => {
    afterEach(() => jest.useRealTimers());

    it('lists every page with the day of its last meaningful edit', () => {
      // A build long after the edits: the dates aren't its own
      jest.useFakeTimers({ now: new Date('2031-05-05') });

      expect(sitemap()).toEqual([
        { url: `${SITE_URL}/`, lastModified: '2026-12-24' },
        { url: `${SITE_URL}/eisenhower-matrix`, lastModified: '2026-12-24' },
        { url: `${SITE_URL}/help`, lastModified: '2026-12-24' },
        { url: `${SITE_URL}/privacy`, lastModified: '2026-04-26' },
      ]);
    });

    it('has the date the privacy policy shows', () => {
      const page = renderServerHtml(<PrivacyPage />);

      expect(page).toHaveTextContent('Last updated: April 26, 2026');
    });
  });
});
