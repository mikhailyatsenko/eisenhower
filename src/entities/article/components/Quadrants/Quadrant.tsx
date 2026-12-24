import { MATRIX_KEYS, MatrixKey, QUADRANTS } from '@/shared/consts/quadrants';

const DOTS: Record<MatrixKey, string> = {
  ImportantUrgent: 'bg-red-500',
  ImportantNotUrgent: 'bg-yellow-500',
  NotImportantUrgent: 'bg-blue-500',
  NotImportantNotUrgent: 'bg-green-500',
};

interface QuadrantProps {
  /** As in the app: Do First, Schedule, Delegate or Eliminate */
  name: string;
  /** What to do with a task there */
  children: React.ReactNode;
}

/** A card in Quadrants; the criteria and examples are the app's own */
export const Quadrant = ({ name, children }: QuadrantProps) => {
  const key = MATRIX_KEYS.find((key) => QUADRANTS[key].title === name);
  if (!key) throw new Error(`There is no quadrant "${name}"`);

  return (
    <li className="rounded-xl border border-gray-200 p-4 dark:border-gray-700">
      <h3 className="flex items-center gap-2 text-lg font-semibold text-gray-900 dark:text-gray-100">
        <span
          aria-hidden="true"
          className={`h-2.5 w-2.5 rounded-full ${DOTS[key]}`}
        />
        {name}
      </h3>
      <p className="text-sm font-medium">{QUADRANTS[key].criteria}</p>
      <div className="mt-2">{children}</div>
      <p className="mt-2 text-sm italic">{QUADRANTS[key].examples}</p>
    </li>
  );
};
