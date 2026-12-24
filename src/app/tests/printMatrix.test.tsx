import { act, screen, waitFor, within } from '@testing-library/react';
import { formatDate } from '@/shared/lib/formatDate';
import { Task } from '@/shared/stores/tasksStore';
import { axe } from './axe';
import { renderHomePage } from './renderHomePage';

// Whole-page flows with axe run past the default 5 s on a cold pre-commit run
jest.setTimeout(20_000);

const ADA = { uid: 'u1', displayName: 'Ada' };

const TASKS = {
  ImportantUrgent: ['Pay rent', 'Call the bank'],
  ImportantNotUrgent: ['Learn Spanish'],
  NotImportantUrgent: ['Book the flights'],
  NotImportantNotUrgent: ['Sort old files'],
};

const COMPLETED: Task = {
  id: 'done',
  text: 'Renew the passport',
  createdAt: new Date(2026, 8, 1),
  completedAt: new Date(2026, 8, 2),
  quadrantKey: 'ImportantUrgent',
};

// What the browser does around printing, from its menu or window.print()
const startPrinting = () =>
  act(() => void window.dispatchEvent(new Event('beforeprint')));
const endPrinting = () =>
  act(() => void window.dispatchEvent(new Event('afterprint')));

const querySheet = () =>
  screen.queryByRole('region', { name: 'Matrix for printing' });
const sheet = () => screen.getByRole('region', { name: 'Matrix for printing' });

/** The sheet as a reader sees it: every quadrant with its tasks, in order */
const printed = () =>
  within(sheet())
    .getAllByRole('heading', { level: 2 })
    .map((heading) => ({
      title: heading.textContent,
      tasks: within(
        within(sheet()).getByRole('group', { name: heading.textContent! }),
      )
        .queryAllByRole('listitem')
        .map((item) => item.textContent),
    }));

const WHOLE_MATRIX = [
  { title: 'Do First', tasks: ['Pay rent', 'Call the bank'] },
  { title: 'Schedule', tasks: ['Learn Spanish'] },
  { title: 'Delegate', tasks: ['Book the flights'] },
  { title: 'Eliminate', tasks: ['Sort old files'] },
];

const EMPTY_MATRIX = WHOLE_MATRIX.map(({ title }) => ({ title, tasks: [] }));

describe('The printed Matrix', () => {
  it('is on the page only while it prints', async () => {
    await renderHomePage({ tasks: TASKS });
    expect(querySheet()).not.toBeInTheDocument();

    startPrinting();

    expect(printed()).toEqual(WHOLE_MATRIX);
    expect(sheet()).toHaveTextContent('Important, not urgent');

    endPrinting();

    expect(querySheet()).not.toBeInTheDocument();
  });

  it('is the same 2×2 Matrix from List view', async () => {
    const { user } = await renderHomePage({ tasks: TASKS });
    await user.click(screen.getByRole('tab', { name: 'List' }));

    startPrinting();

    expect(printed()).toEqual(WHOLE_MATRIX);
  });

  it('is the whole Matrix while one quadrant is full screen', async () => {
    const { user } = await renderHomePage({
      tasks: TASKS,
      viewport: { width: 375, pointer: 'coarse' },
    });
    await user.click(
      screen.getByRole('button', { name: 'Open Schedule full screen' }),
    );

    startPrinting();

    expect(printed()).toEqual(WHOLE_MATRIX);
  });

  it('has the date of a deadline, without its status', async () => {
    const now = new Date();
    const task = (text: string, dueDate: Date, hasDueTime: boolean): Task => ({
      id: text,
      text,
      createdAt: new Date(2026, 8, 1),
      dueDate,
      hasDueTime,
    });
    const overdue = new Date(2025, 2, 4);
    const timed = new Date(2025, 4, 6, 14, 30);
    await renderHomePage({
      tasks: {
        ImportantUrgent: [
          task('Pay rent', overdue, false),
          task('Call the bank', timed, true),
        ],
      },
    });

    startPrinting();

    const overdueDate = formatDate(overdue, { hasTime: false, now });
    const timedDate = formatDate(timed, { hasTime: true, now });
    expect(printed()[0].tasks).toEqual([
      `Pay rent${overdueDate}`,
      `Call the bank${timedDate}`,
    ]);
    expect(overdueDate).toContain('2025');
    expect(overdueDate).not.toMatch(/\d:\d\d/);
    expect(timedDate).toMatch(/2:30/);
    expect(sheet()).not.toHaveTextContent(/overdue/i);
  });

  it('is an empty grid for an empty Matrix, without the examples', async () => {
    await renderHomePage();
    expect(screen.getAllByText(/^e\.g\./)).toHaveLength(4);

    startPrinting();

    expect(printed()).toEqual(EMPTY_MATRIX);
    expect(sheet()).not.toHaveTextContent('e.g.');
  });

  it('leaves out Completed Tasks', async () => {
    const { user } = await renderHomePage({
      tasks: TASKS,
      completedTasks: [COMPLETED],
    });
    await user.click(screen.getByRole('button', { name: /1 completed/ }));
    expect(
      screen.getByRole('option', { name: /Renew the passport/ }),
    ).toBeInTheDocument();

    startPrinting();

    expect(sheet()).not.toHaveTextContent('Renew the passport');
    expect(printed()).toEqual(WHOLE_MATRIX);
  });

  it("is the account's Matrix for a signed-in user", async () => {
    await renderHomePage({
      signedIn: ADA,
      tasks: { ImportantUrgent: ['Left on the device'] },
      cloud: { tasks: TASKS },
    });

    startPrinting();

    expect(printed()).toEqual(WHOLE_MATRIX);
  });

  it("isn't there while the Matrix loads", async () => {
    await renderHomePage({
      signedIn: ADA,
      cloud: { tasks: TASKS, deviceCache: 'empty', network: 'stalled' },
    });

    startPrinting();

    expect(querySheet()).not.toBeInTheDocument();
  });

  it("isn't there while the account's tasks wait for the network", async () => {
    const { cloud } = await renderHomePage({
      signedIn: ADA,
      cloud: { tasks: TASKS, deviceCache: 'empty', network: 'offline' },
    });
    // The Matrix is on screen, but without the tasks
    expect(
      screen.getByRole('group', { name: 'Task matrix' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Print' })).toBeDisabled();

    startPrinting();
    expect(querySheet()).not.toBeInTheDocument();
    endPrinting();

    await act(async () => cloud.goOnline());
    await waitFor(() =>
      expect(screen.getByRole('button', { name: 'Print' })).toBeEnabled(),
    );
    startPrinting();
    expect(printed()).toEqual(WHOLE_MATRIX);
  });

  it('is left out on a text page, which prints as usual', async () => {
    const { goToSite } = await renderHomePage({ tasks: TASKS });
    await goToSite();

    startPrinting();

    expect(querySheet()).not.toBeInTheDocument();
  });

  it('has no axe violations', async () => {
    await renderHomePage({ tasks: TASKS });

    startPrinting();

    expect(await axe(sheet())).toHaveNoViolations();
  });
});

describe('Print in the header', () => {
  const printButton = () =>
    within(screen.getByRole('banner')).getByRole('button', { name: 'Print' });

  let print: jest.Mock;

  beforeEach(() => {
    // External boundary: jsdom doesn't print. Like a browser, it fires both
    // events around the dialog, inside the call.
    print = jest.fn(() => {
      window.dispatchEvent(new Event('beforeprint'));
      const pages = querySheet()?.textContent;
      window.dispatchEvent(new Event('afterprint'));
      return pages;
    });
    window.print = print;
  });

  it('opens the print dialog once, with the sheet ready', async () => {
    const { user } = await renderHomePage({ tasks: TASKS });

    await user.click(printButton());

    expect(print).toHaveBeenCalledTimes(1);
    expect(print.mock.results[0].value).toContain('Learn Spanish');
    expect(querySheet()).not.toBeInTheDocument();
  });

  it('is between the view tabs and the theme', async () => {
    const { user } = await renderHomePage();

    screen.getByRole('tab', { name: 'Matrix' }).focus();
    await user.tab();
    expect(printButton()).toHaveFocus();
    await user.tab();
    expect(
      screen.getByRole('button', { name: 'Switch to dark theme' }),
    ).toHaveFocus();
  });

  it('is disabled until the Matrix has loaded', async () => {
    const { user, cloud } = await renderHomePage({
      signedIn: ADA,
      cloud: { tasks: TASKS, deviceCache: 'empty', network: 'stalled' },
    });

    expect(printButton()).toBeDisabled();
    await user.click(printButton());
    expect(print).not.toHaveBeenCalled();

    cloud.goOnline();

    await waitFor(() => expect(printButton()).toBeEnabled());
  });

  it('has no axe violations', async () => {
    await renderHomePage({ tasks: TASKS });

    expect(await axe(screen.getByRole('banner'))).toHaveNoViolations();
  });
});
