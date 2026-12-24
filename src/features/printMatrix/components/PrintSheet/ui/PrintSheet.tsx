import { createPortal } from 'react-dom';
import { MATRIX_KEYS, MatrixKey, QUADRANTS } from '@/shared/consts';
import { formatDate } from '@/shared/lib/formatDate';
import { Task } from '@/shared/stores/tasksStore';
import { PRINT_CSS, SHEET_ID } from '../consts';

interface PrintSheetProps {
  tasks: Record<MatrixKey, Task[]>;
  /** A deadline shows its year when it isn't this one */
  printedAt: Date;
}

const ROWS = [MATRIX_KEYS.slice(0, 2), MATRIX_KEYS.slice(2)];

/**
 * The Matrix on paper: always 2×2, black on white, split by lines, as
 * browsers don't print fills. A table because its rows go on to the next page
 * in every browser. Not shown on the screen.
 */
export const PrintSheet: React.FC<PrintSheetProps> = ({ tasks, printedAt }) =>
  createPortal(
    <section
      id={SHEET_ID}
      aria-label="Matrix for printing"
      // Without the padding the page's edge cuts half of the outer lines
      className="hidden bg-white p-px text-black print:block"
    >
      <style>{PRINT_CSS}</style>
      <div className="table w-full table-fixed border-collapse">
        {ROWS.map((row) => (
          <div key={row[0]} className="table-row">
            {row.map((key) => {
              const titleId = `${SHEET_ID}-${key}`;
              return (
                <div
                  key={key}
                  role="group"
                  aria-labelledby={titleId}
                  // Two rows fit a landscape page, A4 or Letter, with room to
                  // spare: Safari enlarges the page by some 6%
                  className="table-cell h-[84mm] border border-black p-[4mm] align-top"
                >
                  <div className="mb-[2mm] break-inside-avoid break-after-avoid">
                    <h2 id={titleId} className="text-[16pt] font-bold">
                      {QUADRANTS[key].title}
                    </h2>
                    <p className="text-[10pt]">{QUADRANTS[key].criteria}</p>
                  </div>
                  {tasks[key].length > 0 && (
                    <ul className="list-disc pl-[5mm] text-[12pt] leading-snug">
                      {tasks[key].map(({ id, text, dueDate, hasDueTime }) => (
                        <li
                          key={id}
                          className="wrap-anywhere mb-[1mm] break-inside-avoid"
                        >
                          {text}
                          {dueDate && (
                            <span className="block text-[10pt]">
                              {formatDate(dueDate, {
                                hasTime: hasDueTime !== false,
                                now: printedAt,
                              })}
                            </span>
                          )}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </section>,
    document.body,
  );
