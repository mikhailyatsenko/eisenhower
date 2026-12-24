import Link from 'next/link';
import { DEADLINE_SHORTCUTS } from '@/shared/consts/deadlineShortcuts';
import {
  ADD_HINT,
  DRAG_HINT,
  MATRIX_SHORTCUTS,
} from '@/shared/consts/matrixShortcuts';
import { MATRIX_KEYS, QUADRANTS } from '@/shared/consts/quadrants';
import { OpenMatrixLink } from '@/shared/ui/openMatrixLink';
import { ShortcutsTable } from '@/shared/ui/shortcutsTable';
import { TextPage } from '@/shared/ui/textPage';
import { Questions, Subheading, TextSection } from '@/shared/ui/textSection';

const FAQ = [
  {
    question: 'Where are my tasks stored?',
    answer:
      'Without an account, tasks are saved in this browser on this device. Clearing the site data removes them. After you sign in with Google, tasks are saved in your account and you see them on any device.',
  },
  {
    question: 'Is it free?',
    answer: 'Yes. There is no sign-up and no subscription.',
  },
];

// Server component: the whole text is in the HTML for readers and search
export const HelpPage = () => (
  <TextPage>
    <h1 className="mb-4 text-4xl font-bold">
      Help: how the Eisenhower Matrix app works
    </h1>
    <p className="mb-8 text-gray-700 dark:text-gray-300">
      New to the method? Start with the{' '}
      <Link
        href="/eisenhower-matrix"
        className="rounded font-medium text-indigo-700 underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-700 dark:text-indigo-300 dark:focus-visible:outline-indigo-300"
      >
        Eisenhower Matrix guide
      </Link>
      .
    </p>

    <TextSection id="how-to-use" title="How to use the app">
      <ul className="list-disc space-y-2 pl-5">
        <li>
          {ADD_HINT} The digits stand for the quadrants:{' '}
          {MATRIX_KEYS.map(
            (key) => `${QUADRANTS[key].shortcut} for ${QUADRANTS[key].title}`,
          ).join(', ')}
          .
        </li>
        <li>
          Click or tap a task to select it. To clear the selection, click it
          again, click any empty spot on the page, press the × in the action
          panel or press Esc.
        </li>
        <li>
          While a task is selected, the action panel at the bottom of the window
          shows what you can do with it: Complete, Edit, Move to one of the
          other quadrants, Deadline and Delete. Edit and Deadline turn the panel
          itself into a text field or deadline choices, with no window on top.
          After Complete, Delete or Move, the next task in the quadrant is
          selected, so you can keep going.
        </li>
        <li>
          A deadline is Tomorrow, This weekend, Next week or any date, with a
          time if you need one. No deadline removes it.
        </li>
        <li>
          Changed your mind? Press Undo in the message that follows an action,
          or Ctrl+Z (Cmd+Z on a Mac).
        </li>
        <li>{DRAG_HINT}.</li>
        <li>
          Matrix and List at the top of the page switch between the four
          quadrants and List view, one list of all your tasks.
        </li>
        <li>
          Completed tasks are at the end of List view, where you can restore
          them or delete them permanently. The line with their number under the
          matrix takes you there.
        </li>
        <li>
          To put the matrix on paper, press Print at the top of the page, or
          Ctrl+P (Cmd+P on a Mac). You get all four quadrants with their tasks
          and deadlines, whichever view is open. For a PDF, choose Save as PDF
          in the print dialog.
        </li>
      </ul>
      <Subheading>On a phone</Subheading>
      <ul className="list-disc space-y-2 pl-5">
        <li>
          All four quadrants fit on one screen. Tap a quadrant&apos;s title to
          open it full screen, and Back to matrix to see all four again.
        </li>
        <li>
          Tap a task to select it. The panel at the bottom of the screen has
          Complete, Edit and Delete, under them the deadline, and Move to, laid
          out as a small matrix: tap the quadrant the task should go to. Tap the
          × next to the task&apos;s text, the task again or any empty spot to
          close the panel.
        </li>
        <li>
          To drag a task, press and hold it until it lifts, then move it to
          another place or quadrant.
        </li>
      </ul>
      <Subheading>Keyboard</Subheading>
      <p>
        The whole matrix is one Tab stop: Tab takes you to the task you last
        selected, or to the first one; in an empty matrix, to the button that
        adds a task in Do First. From there the keys below work. In the app,
        press ? to see them.
      </p>
      <ShortcutsTable shortcuts={MATRIX_SHORTCUTS} />
      <Subheading>Choosing a deadline</Subheading>
      <ShortcutsTable shortcuts={DEADLINE_SHORTCUTS} />
    </TextSection>

    <TextSection id="no-sign-up" title="No sign-up needed">
      <p>
        No sign-up: tasks stay in this browser; sign in with Google to sync.
      </p>
    </TextSection>

    <TextSection id="faq" title="FAQ">
      <Questions questions={FAQ} />
    </TextSection>

    <OpenMatrixLink />
  </TextPage>
);
