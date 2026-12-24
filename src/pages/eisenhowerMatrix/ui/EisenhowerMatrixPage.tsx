import { MATRIX_KEYS, MatrixKey, QUADRANTS } from '@/shared/consts/quadrants';
import { OpenMatrixLink } from '@/shared/ui/openMatrixLink';
import { Questions, TextSection } from '@/shared/ui/textSection';

// What to do with a task in each quadrant
const QUADRANT_DESCRIPTIONS: Record<MatrixKey, string> = {
  ImportantUrgent: 'Tasks that need your immediate attention.',
  ImportantNotUrgent:
    'Tasks that move your goals forward. Plan a time for them.',
  NotImportantUrgent:
    'Tasks that need doing soon but not by you. Hand them off.',
  NotImportantNotUrgent: "Tasks that aren't worth your time. Drop them.",
};

const QUADRANT_DOTS: Record<MatrixKey, string> = {
  ImportantUrgent: 'bg-red-500',
  ImportantNotUrgent: 'bg-yellow-500',
  NotImportantUrgent: 'bg-blue-500',
  NotImportantNotUrgent: 'bg-green-500',
};

const FAQ = [
  {
    question: 'How is urgent different from important?',
    answer:
      'Urgent tasks demand attention now, because of a deadline or someone waiting. Important tasks move your goals forward. A task can be either, both or neither.',
  },
  {
    question: 'What if everything feels urgent and important?',
    answer:
      'Ask what happens if a task waits a week. If nothing bad happens, it goes to Schedule. If someone else can do it, it goes to Delegate.',
  },
];

// Server component: the whole text is in the HTML for readers and search
export const EisenhowerMatrixPage = () => (
  <article className="relative z-[1] mx-auto w-[calc(100%-48px)] py-12 lg:w-2/3">
    <h1 className="mb-8 text-4xl font-bold">
      The Eisenhower Matrix: prioritize tasks by urgency and importance
    </h1>

    <TextSection id="what-is-it" title="What is the Eisenhower Matrix?">
      <p>
        The Eisenhower Matrix is a time management tool that helps you
        prioritize tasks by urgency and importance. It sorts out the less urgent
        and important tasks, which you should either delegate or not spend much
        time on.
      </p>
      <p>
        Every task answers two questions: is it important, and is it urgent? The
        answers put it into one of four quadrants, and each quadrant tells you
        what to do with the task. Use it to manage your tasks effectively and
        focus on what truly matters.
      </p>
    </TextSection>

    <TextSection id="quadrants" title="The four quadrants">
      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {MATRIX_KEYS.map((key) => (
          <li
            key={key}
            className="rounded-xl border border-gray-200 p-4 dark:border-gray-700"
          >
            <h3 className="flex items-center gap-2 text-lg font-semibold text-gray-900 dark:text-gray-100">
              <span
                aria-hidden="true"
                className={`h-2.5 w-2.5 rounded-full ${QUADRANT_DOTS[key]}`}
              />
              {QUADRANTS[key].title}
            </h3>
            <p className="text-sm font-medium">{QUADRANTS[key].criteria}</p>
            <p className="mt-2">{QUADRANT_DESCRIPTIONS[key]}</p>
            <p className="mt-2 text-sm italic">{QUADRANTS[key].examples}</p>
          </li>
        ))}
      </ul>
      <p>
        <strong>Keep the balance:</strong> watch that Do First doesn&apos;t grow
        and Schedule doesn&apos;t run empty. A full Do First means you are
        putting out fires; time spent on Schedule is what keeps them from
        starting.
      </p>
    </TextSection>

    <TextSection id="faq" title="FAQ">
      <Questions questions={FAQ} />
    </TextSection>

    <OpenMatrixLink />
  </article>
);
