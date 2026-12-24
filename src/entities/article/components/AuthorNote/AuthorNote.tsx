import { isProduction } from '../../lib';

type AuthorNoteProps =
  /** The question the author still has to answer */
  | { todo: string; children?: never }
  | { todo?: never; children: React.ReactNode };

/** The author's own experience. Only the author writes it. */
export const AuthorNote = ({ todo, children }: AuthorNoteProps) => {
  if (todo !== undefined) {
    if (isProduction()) return null;
    return (
      <p
        role="note"
        className="rounded-lg border-2 border-dashed border-amber-700 p-4 dark:border-amber-300"
      >
        <strong>Author note to write:</strong> {todo}
      </p>
    );
  }

  return (
    <div className="space-y-3 border-l-4 border-amber-700 pl-4 dark:border-amber-300">
      {children}
    </div>
  );
};
