import { act, fireEvent, screen, within } from '@testing-library/react';
import { getAccountButton, getAccountSignIn } from './account';
import { dragOver, list, mockQuadrantLayout } from './drag';
import { renderHomePage } from './renderHomePage';

// Whole-page flows run past the default 5 s on a cold pre-commit run
jest.setTimeout(20_000);

const ADA = { uid: 'u1', displayName: 'Ada' };
const BOB = { uid: 'u2', displayName: 'Bob' };

const SERVER_TASKS = {
  ImportantUrgent: ['Pay rent', 'Call the bank'],
};

const NOT_SAVED = "Some changes couldn't be saved to your account.";
const OFFLINE = /^You're offline\./;

const syncBar = () => screen.getByRole('status', { name: 'Sync status' });

const tasksIn = (title: string) =>
  within(list(title))
    .queryAllByRole('option')
    .map((option) => option.textContent);

type Page = Awaited<ReturnType<typeof renderHomePage>>;

const addTask = async (user: Page['user'], text: string) => {
  await user.click(
    screen.getByRole('button', { name: 'Add a task to Do First' }),
  );
  await user.keyboard(`${text}{Enter}`);
};

/** Whether closing or reloading the tab now makes the browser ask first */
const warnsOnLeave = () => {
  const event = new Event('beforeunload', { cancelable: true });
  window.dispatchEvent(event);
  return event.defaultPrevented;
};

/** On a text page, with "Buy milk" added offline on the matrix */
const leaveWithPendingChange = async (
  options: Parameters<typeof renderHomePage>[0] = {},
) => {
  const page = await renderHomePage({
    signedIn: ADA,
    cloud: { tasks: SERVER_TASKS },
    ...options,
  });
  page.cloud.goOffline();
  await addTask(page.user, 'Buy milk');
  await page.goToSite();
  expect(
    screen.getByRole('heading', { level: 1, name: /Privacy/ }),
  ).toBeVisible();
  return page;
};

const settle = () => act(async () => {});

describe('Pending changes on a text page', () => {
  it('warns on closing the tab until the cloud confirms them', async () => {
    const { cloud } = await leaveWithPendingChange();
    expect(warnsOnLeave()).toBe(true);

    cloud.goOnline();
    await settle();

    expect(cloud.serverTasks().ImportantUrgent).toEqual([
      'Pay rent',
      'Call the bank',
      'Buy milk',
    ]);
    expect(warnsOnLeave()).toBe(false);
  });

  it('are still counted and shown once back on the matrix offline', async () => {
    const { user, cloud, goToMatrix } = await leaveWithPendingChange();

    await goToMatrix();

    expect(tasksIn('Do First')).toEqual([
      'Pay rent',
      'Call the bank',
      'Buy milk',
    ]);
    expect(syncBar()).toHaveTextContent(OFFLINE);
    expect(warnsOnLeave()).toBe(true);
    await user.click(getAccountButton());
    await user.click(screen.getByRole('menuitem', { name: 'Sign out' }));
    expect(screen.getByRole('dialog')).toHaveTextContent(/\b1 change\b/);
    await user.click(screen.getByRole('button', { name: 'Stay signed in' }));

    cloud.goOnline();
    await settle();

    expect(cloud.serverTasks().ImportantUrgent).toEqual([
      'Pay rent',
      'Call the bank',
      'Buy milk',
    ]);
    expect(warnsOnLeave()).toBe(false);
  });

  it('are on the matrix once, confirmed before the return', async () => {
    const { cloud, goToMatrix } = await leaveWithPendingChange();
    cloud.goOnline();
    await settle();

    await goToMatrix();

    expect(tasksIn('Do First')).toEqual([
      'Pay rent',
      'Call the bank',
      'Buy milk',
    ]);
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    expect(warnsOnLeave()).toBe(false);
  });

  it('refused there show as a Sync error back on the matrix', async () => {
    const { user, cloud, goToSite, goToMatrix } = await renderHomePage({
      signedIn: ADA,
      cloud: { tasks: SERVER_TASKS },
    });
    cloud.goOffline();
    cloud.rejectNextWrite();
    await addTask(user, 'Buy milk');
    await goToSite();
    cloud.goOnline();
    await settle();
    expect(warnsOnLeave()).toBe(false);

    await goToMatrix();

    expect(screen.getByRole('alert')).toHaveTextContent(NOT_SAVED);
    expect(tasksIn('Do First')).toEqual(['Pay rent', 'Call the bank']);

    await user.click(screen.getByRole('button', { name: 'Reload' }));
    await settle();
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('never make an anonymous user see the warning', async () => {
    const { user, cloud, goToSite, goToMatrix } = await renderHomePage();
    cloud.goOffline();
    await addTask(user, 'Buy milk');

    await goToSite();
    expect(warnsOnLeave()).toBe(false);

    await goToMatrix();
    expect(warnsOnLeave()).toBe(false);
    expect(tasksIn('Do First')).toEqual(['Buy milk']);
  });

  it.each([{ isStrict: false }, { isStrict: true }])(
    'take one subscription however often the user goes back and forth ($isStrict)',
    async ({ isStrict }) => {
      const { user, cloud, goToSite, goToMatrix } =
        await leaveWithPendingChange({ isStrict });
      await goToMatrix();
      const onMatrix = cloud.subscriptions();
      expect(onMatrix.matrix).toBe(1);

      for (let trip = 0; trip < 3; trip += 1) {
        await goToSite();
        // The one that watches for a sign-out, and nothing of the matrix page
        expect(cloud.subscriptions()).toEqual({ matrix: 1, user: 1 });
        await goToMatrix();
      }

      expect(cloud.subscriptions()).toEqual(onMatrix);
      await addTask(user, 'Water the plants');
      cloud.goOnline();
      await settle();
      expect(cloud.serverTasks().ImportantUrgent).toEqual([
        'Pay rent',
        'Call the bank',
        'Buy milk',
        'Water the plants',
      ]);
      expect(warnsOnLeave()).toBe(false);
    },
  );
});

describe('The account while the user is on a text page', () => {
  it('signed out in another tab: the device is clear, nothing warns', async () => {
    const { cloud, goToMatrix } = await leaveWithPendingChange();

    await cloud.signOutInAnotherTab();

    expect(warnsOnLeave()).toBe(false);
    expect(cloud.deviceTasks()).toEqual([]);
    expect(cloud.subscriptions().matrix).toBe(0);

    await goToMatrix();

    expect(getAccountSignIn()).toBeVisible();
    expect(screen.queryAllByRole('option')).toHaveLength(0);
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    expect(syncBar()).toBeEmptyDOMElement();
  });

  it('session expired: the changes wait on the device for the same user', async () => {
    const { user, cloud, goToMatrix } = await leaveWithPendingChange();

    await cloud.expireSession();
    expect(warnsOnLeave()).toBe(false);
    expect(cloud.deviceTasks()).toContain('Buy milk');

    await goToMatrix();

    expect(screen.queryAllByRole('option')).toHaveLength(0);
    await user.click(screen.getByRole('button', { name: 'Sign in again' }));
    await settle();
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    expect(tasksIn('Do First')).toContain('Buy milk');

    cloud.goOnline();
    await settle();
    expect(cloud.serverTasks().ImportantUrgent).toContain('Buy milk');
  });

  it("another account signed in: none of the first one's tasks show", async () => {
    const { cloud, goToMatrix } = await leaveWithPendingChange();
    cloud.goOnline();

    await cloud.switchAccountInAnotherTab(BOB, {
      ImportantNotUrgent: ['Learn Spanish'],
    });
    expect(warnsOnLeave()).toBe(false);
    await goToMatrix();

    expect(getAccountButton('Bob')).toBeVisible();
    expect(
      screen.getAllByRole('option').map((option) => option.textContent),
    ).toEqual(['Learn Spanish']);
  });

  it("signed out: the Undo of the user's last action is gone too", async () => {
    const { user, cloud, goToSite, goToMatrix } = await renderHomePage({
      signedIn: ADA,
      cloud: { tasks: SERVER_TASKS },
    });
    await user.click(screen.getByRole('option', { name: 'Pay rent' }));
    await user.keyboard('{Delete}');
    expect(screen.getByRole('button', { name: 'Undo' })).toBeVisible();
    await goToSite();

    await cloud.signOutInAnotherTab();
    await goToMatrix();

    expect(
      screen.queryByRole('button', { name: 'Undo' }),
    ).not.toBeInTheDocument();
  });
});

describe('Migration cut short by leaving the matrix', () => {
  const DEVICE = { NotImportantUrgent: ['Book the flights'] };

  it('asks again on return', async () => {
    const { user, cloud, goToSite, goToMatrix } = await renderHomePage({
      signedIn: ADA,
      tasks: DEVICE,
      cloud: { tasks: SERVER_TASKS },
    });
    expect(screen.getByRole('dialog')).toHaveTextContent('Add 1 task');

    await goToSite();
    await goToMatrix();

    await user.click(
      within(screen.getByRole('dialog')).getByRole('button', { name: 'Add' }),
    );
    await settle();
    expect(cloud.serverTasks().NotImportantUrgent).toEqual([
      'Book the flights',
    ]);
  });

  it('moves the tasks once, and takes the Undo away with the page', async () => {
    const { user, cloud, goToSite, goToMatrix } = await renderHomePage({
      tasks: DEVICE,
    });
    cloud.stallNextWrite();
    await user.click(getAccountSignIn());
    expect(screen.getByRole('button', { name: 'Undo' })).toBeVisible();

    await goToSite();
    await goToMatrix();

    expect(
      screen.queryByRole('button', { name: 'Undo' }),
    ).not.toBeInTheDocument();
    cloud.goOnline();
    await settle();
    expect(cloud.serverTasks().NotImportantUrgent).toEqual([
      'Book the flights',
    ]);
    expect(tasksIn('Delegate')).toEqual(['Book the flights']);

    await cloud.signOutInAnotherTab();
    expect(screen.queryAllByRole('option')).toHaveLength(0);
  });

  describe('with a task changed before the server had the move', () => {
    const TWO_TASKS = { NotImportantUrgent: ['Book the flights', 'Call Bob'] };

    /** Signed in, "Book the flights" is on its way to the account and selected */
    const startMove = async (isRefused = false) => {
      const page = await renderHomePage({ tasks: TWO_TASKS });
      if (isRefused) page.cloud.rejectNextWrite();
      page.cloud.stallNextWrite();
      await page.user.click(getAccountSignIn());
      await page.user.click(
        screen.getByRole('option', { name: 'Book the flights' }),
      );
      return page;
    };
    type MovePage = Awaited<ReturnType<typeof startMove>>;

    const confirm = async ({ cloud }: MovePage) => {
      cloud.goOnline();
      await settle();
    };

    const RETURNS = [
      {
        order: 'back before the server confirms',
        comeBack: async (page: MovePage) => {
          await page.goToSite();
          await page.goToMatrix();
          await confirm(page);
        },
      },
      {
        order: 'back after the server confirmed on the text page',
        comeBack: async (page: MovePage) => {
          await page.goToSite();
          await confirm(page);
          await page.goToMatrix();
        },
      },
      {
        order: 'left after the server confirmed',
        comeBack: async (page: MovePage) => {
          await confirm(page);
          await page.goToSite();
          await page.goToMatrix();
        },
      },
      {
        order: 'the page reloaded instead',
        comeBack: async (page: MovePage) => {
          await page.reload();
          await confirm(page);
        },
      },
    ];

    it.each(RETURNS)('a deleted one stays deleted: $order', async (order) => {
      const page = await startMove();
      await page.user.keyboard('{Delete}');

      await order.comeBack(page);

      expect(tasksIn('Delegate')).toEqual(['Call Bob']);
      expect(page.cloud.serverTasks().NotImportantUrgent).toEqual(['Call Bob']);
      await page.cloud.signOutInAnotherTab();
      expect(screen.queryAllByRole('option')).toHaveLength(0);
    });

    it.each(RETURNS)(
      'a completed one stays completed: $order',
      async (order) => {
        const page = await startMove();
        await page.user.click(screen.getByRole('button', { name: 'Complete' }));

        await order.comeBack(page);

        expect(tasksIn('Delegate')).toEqual(['Call Bob']);
        expect(page.cloud.serverTasks()).toMatchObject({
          NotImportantUrgent: ['Call Bob'],
          completed: ['Book the flights'],
        });
        await page.cloud.signOutInAnotherTab();
        expect(screen.queryAllByRole('option')).toHaveLength(0);
      },
    );

    it('the rest stay on the device when the server refuses the move', async () => {
      const page = await startMove(true);
      await page.user.keyboard('{Delete}');
      await confirm(page);

      await page.cloud.signOutInAnotherTab();

      expect(tasksIn('Delegate')).toEqual(['Call Bob']);
    });

    it('a deleted one put back by Undo is not lost when the server refuses', async () => {
      const page = await startMove(true);
      await page.user.keyboard('{Delete}');
      page.cloud.rejectNextWrite();
      await page.user.click(screen.getByRole('button', { name: 'Undo' }));
      await confirm(page);

      await page.cloud.signOutInAnotherTab();

      expect(tasksIn('Delegate')).toEqual(['Book the flights', 'Call Bob']);
    });

    it('a deleted one put back by Undo is in the account, not on the device', async () => {
      const page = await startMove();
      await page.user.keyboard('{Delete}');
      await page.user.click(screen.getByRole('button', { name: 'Undo' }));
      await confirm(page);

      expect(page.cloud.serverTasks().NotImportantUrgent).toEqual([
        'Book the flights',
        'Call Bob',
      ]);
      await page.cloud.signOutInAnotherTab();
      expect(screen.queryAllByRole('option')).toHaveLength(0);
    });
  });

  it('is offered again after a sign-out that came on a text page', async () => {
    const { user, cloud, goToSite, goToMatrix } = await renderHomePage({
      signedIn: ADA,
      tasks: DEVICE,
      cloud: { tasks: SERVER_TASKS },
    });
    await user.click(screen.getByRole('button', { name: "Don't add" }));
    await goToSite();
    await goToMatrix();
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    await goToSite();

    await cloud.signOutInAnotherTab();
    await goToMatrix();
    await user.click(getAccountSignIn());

    expect(await screen.findByRole('dialog')).toHaveTextContent('Add 1 task');
  });
});

describe('Leaving in the middle of a drag', () => {
  it('drops the preview and lets the cloud changes in again', async () => {
    const layout = mockQuadrantLayout();
    const { cloud, goToSite, goToMatrix } = await renderHomePage({
      signedIn: ADA,
      cloud: { tasks: SERVER_TASKS },
    });
    await dragOver('Pay rent', 'NotImportantNotUrgent');
    expect(tasksIn('Eliminate')).toEqual(['Pay rent']);

    // The browser's Back, by keyboard or a mouse button
    await goToSite();
    fireEvent.mouseUp(document);
    await goToMatrix();

    expect(tasksIn('Do First')).toEqual(['Pay rent', 'Call the bank']);
    expect(tasksIn('Eliminate')).toEqual([]);
    cloud.remoteChange((server) =>
      server.add('ImportantUrgent', 'From the phone'),
    );
    expect(tasksIn('Do First')).toContain('From the phone');
    layout.mockRestore();
  });
});
