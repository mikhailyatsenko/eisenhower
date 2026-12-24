import {
  type Task,
  type Tasks,
  listenToMatrixChanges,
  restoreDeviceAction,
  useTaskStore,
} from '@/shared/stores/tasksStore';
import type { MatrixTasks } from '../types';

const readDevice = (): MatrixTasks => {
  const { localTasks, localCompletedTasks } = useTaskStore.getState();
  return { tasks: localTasks, completedTasks: localCompletedTasks };
};

const without = (
  { tasks, completedTasks }: MatrixTasks,
  ids: Set<string>,
): MatrixTasks => {
  const isKept = ({ id }: Task) => !ids.has(id);
  return {
    tasks: Object.fromEntries(
      Object.entries(tasks).map(([key, quadrant]) => [
        key,
        quadrant.filter(isKept),
      ]),
    ) as Tasks,
    completedTasks: completedTasks.filter(isKept),
  };
};

/**
 * Until the server has the moved tasks, the device keeps its copies. A task
 * the user deletes meanwhile goes from the device too, at once: later nothing
 * would tell it from one that hasn't moved, and the next start would bring it
 * back. Undo of the delete puts the copy back. Returns the stop, for when the
 * device has let go of the moved tasks.
 */
export const dropDeletedFromDevice = () => {
  /** The device before the first delete */
  let device: MatrixTasks | null = null;
  const deletedIds = new Set<string>();

  return listenToMatrixChanges((changes) => {
    let hasChanged = false;
    changes.forEach((change) => {
      if (change.type === 'delete') {
        deletedIds.add(change.id);
        hasChanged = true;
      } else if (deletedIds.delete(change.task.id)) {
        hasChanged = true;
      }
    });
    if (!hasChanged) return;
    device ??= readDevice();
    restoreDeviceAction(without(device, deletedIds));
  });
};
