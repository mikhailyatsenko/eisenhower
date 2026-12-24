import { focusMatrix } from '@/entities/matrixLayout';
import type { CloudSnapshot, SyncFailure } from '@/shared/api/cloudMatrix';
import { waitForPendingWrites } from '@/shared/api/cloudMatrix';
import {
  listenToCloudSnapshots,
  listenToMatrixChanges,
  moveToCloudAction,
  removeFromCloudAction,
  removeFromDeviceAction,
  restoreDeviceAction,
  useTaskStore,
} from '@/shared/stores/tasksStore';
import { dismissToast, showToast } from '@/shared/ui/toast';
import { migrationPlan, taskCount } from '../lib';
import type { MatrixTasks, MigrationPlan, MigrationQuestion } from '../types';
import { dropDeletedFromDevice } from './dropDeletedFromDevice';
import { isMigrationRefused, refuseMigration } from './refusal';

/** Longer than other toasts: the user didn't ask for the move */
const MOVED_TOAST_DURATION_MS = 30_000;

const movedMessage = (count: number) =>
  `${taskCount(count)} moved to your account`;

const snapshotIds = ({ tasks, completedTasks }: CloudSnapshot) =>
  [...Object.values(tasks).flat(), ...completedTasks].map(({ id }) => id);

const matrixIds = ({ tasks, completedTasks }: MatrixTasks) =>
  [...Object.values(tasks).flat(), ...completedTasks].map(({ id }) => id);

/**
 * Moves the device's Matrix into the signed-in user's cloud once the cloud
 * is known. Into an empty cloud it goes at once, with a toast that goes
 * after 30 seconds, with its × or once the user changes the Matrix; into a cloud with its own tasks only
 * after `ask` gets "Add", and "Don't add" is a refusal, like Undo. The
 * device lets go of a task only once the server has it, so a lost network,
 * a closed tab or a refusal loses nothing: the next start finds the tasks in
 * the cloud and just clears them. A task deleted before that leaves the
 * device at once.
 * Undo takes them out of the cloud, back to the device, and no move is
 * offered again while the user stays signed in. Returns the stop, for
 * sign-out and leaving the page: the toast goes too, as no one would take it
 * off when the Matrix changes.
 */
export const startMigration = (
  uid: string,
  ask: (question: MigrationQuestion) => void,
) => {
  let isStopped = false;
  let isDecided = false;
  let lastSnapshot: CloudSnapshot | null = null;
  let checkServerSnapshot: (() => void) | null = null;
  let stopWatchingMatrix: (() => void) | null = null;
  let movedToastId: number | null = null;
  const stopDroppingDeleted = dropDeletedFromDevice();

  /** The latest snapshot once it is the server's, with nothing pending */
  const serverSnapshot = () =>
    new Promise<CloudSnapshot>((resolve) => {
      checkServerSnapshot = () => {
        const snapshot = lastSnapshot;
        if (!snapshot || snapshot.fromCache || snapshot.hasPendingWrites) {
          return;
        }
        checkServerSnapshot = null;
        resolve(snapshot);
      };
      checkServerSnapshot();
    });

  const clearDevice = async () => {
    await waitForPendingWrites();
    if (isStopped) return;
    // A refused write has left the snapshot: its tasks stay on the device
    const confirmed = await serverSnapshot();
    if (isStopped) return;
    stopDroppingDeleted();
    removeFromDeviceAction(snapshotIds(confirmed));
  };

  const stopWatching = () => {
    stopWatchingMatrix?.();
    stopWatchingMatrix = null;
  };

  /**
   * The account without the device's tasks, those a move cut short had left
   * there too, and the device as before the move
   */
  const undo = (device: MatrixTasks) => {
    isStopped = true;
    stopWatching();
    stopDroppingDeleted();
    refuseMigration(uid);
    restoreDeviceAction(device);
    // A refused write is the Sync error's to tell
    removeFromCloudAction(matrixIds(device)).catch(() => {});
  };

  const showMoved = (
    device: MatrixTasks,
    count: number,
    write: Promise<void>,
  ) => {
    const toastId = showToast({
      message: movedMessage(count),
      durationMs: MOVED_TOAST_DURATION_MS,
      closeButton: { moveFocus: focusMatrix },
      action: {
        label: 'Undo',
        shortcutKey: 'z',
        onClick: () => {
          // No toast for the Undo itself
          dismissToast(toastId);
          undo(device);
        },
      },
    });
    movedToastId = toastId;
    stopWatchingMatrix = listenToMatrixChanges(() => {
      dismissToast(toastId);
      stopWatching();
    });
    // The tasks didn't move: the Sync error says so
    write.catch((failure: SyncFailure) => {
      if (failure.isRejected) dismissToast(toastId);
    });
  };

  const applyPlan = (device: MatrixTasks, plan: MigrationPlan) => {
    if (plan.decision !== 'none') {
      showMoved(device, plan.count, moveToCloudAction(plan.changes));
    }
    // Firestore rejects the wait when the user changes: the tasks stay, the
    // next start clears them
    clearDevice().catch(() => {});
  };

  const decide = (cloud: CloudSnapshot) => {
    if (isMigrationRefused(uid)) return;
    const { localTasks, localCompletedTasks } = useTaskStore.getState();
    const device = { tasks: localTasks, completedTasks: localCompletedTasks };
    const plan = migrationPlan(device, cloud);

    if (plan.decision !== 'ask') {
      applyPlan(device, plan);
      return;
    }
    // Neither the cloud nor the device changes until the user answers
    ask({
      count: plan.count,
      add: () => {
        // Refused in another tab meanwhile
        if (isStopped || isMigrationRefused(uid)) return;
        // After the cloud as it is now, not as it was when asked
        applyPlan(device, migrationPlan(device, lastSnapshot ?? cloud));
      },
      refuse: () => {
        if (!isStopped) refuseMigration(uid);
      },
    });
  };

  const stopListening = listenToCloudSnapshots(uid, (snapshot, isKnown) => {
    lastSnapshot = snapshot;
    checkServerSnapshot?.();
    if (isDecided || !isKnown) return;
    isDecided = true;
    decide(snapshot);
  });

  return () => {
    isStopped = true;
    stopListening();
    stopWatching();
    stopDroppingDeleted();
    if (movedToastId !== null) dismissToast(movedToastId);
  };
};
