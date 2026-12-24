'use client';

import {
  useIsAccountAwaited,
  useIsMatrixLoaded,
} from '@/entities/matrixLayout';
import { useAuth } from '@/shared/api/auth';
import { selectTasks, useTaskStore } from '@/shared/stores/tasksStore';
import { PrintButton } from '../components/PrintButton';
import { PrintSheet } from '../components/PrintSheet';
import { usePrintedAt } from '../hooks';

/**
 * The header's Print and the sheet that comes out of the printer. Printing
 * from the browser gives the same sheet. There's none until the tasks are here:
 * it would come out empty.
 */
export const PrintMatrix = () => {
  const { user, isLoading } = useAuth();
  const isLoaded = useIsMatrixLoaded({ user, isLoading });
  const isAccountAwaited = useIsAccountAwaited(user);
  const canPrint = isLoaded && !isAccountAwaited;
  const tasks = useTaskStore(selectTasks);
  const printedAt = usePrintedAt();

  return (
    <>
      <PrintButton isDisabled={!canPrint} />
      {canPrint && printedAt && (
        <PrintSheet tasks={tasks} printedAt={printedAt} />
      )}
    </>
  );
};
