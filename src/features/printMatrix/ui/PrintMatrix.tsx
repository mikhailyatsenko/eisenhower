'use client';

import { useIsMatrixLoaded } from '@/entities/matrixLayout';
import { useAuth } from '@/shared/api/auth';
import { selectTasks, useTaskStore } from '@/shared/stores/tasksStore';
import { PrintButton } from '../components/PrintButton';
import { PrintSheet } from '../components/PrintSheet';
import { usePrintedAt } from '../hooks';

/**
 * The header's Print and the sheet that comes out of the printer. Printing
 * from the browser gives the same sheet. A Matrix still loading has none.
 */
export const PrintMatrix = () => {
  const isLoaded = useIsMatrixLoaded(useAuth());
  const tasks = useTaskStore(selectTasks);
  const printedAt = usePrintedAt();

  return (
    <>
      <PrintButton isDisabled={!isLoaded} />
      {isLoaded && printedAt && (
        <PrintSheet tasks={tasks} printedAt={printedAt} />
      )}
    </>
  );
};
