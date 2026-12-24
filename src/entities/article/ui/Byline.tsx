import { formatDay } from '@/shared/lib/formatDay';
import { TextLink } from '@/shared/ui/textLink';
import { AUTHOR } from '../consts';

/** Who wrote the Article and when it was last updated */
export const Byline = ({ updated }: { updated: string }) => (
  <div className="flex items-center gap-3 text-sm text-gray-700 dark:text-gray-300">
    <span
      aria-hidden="true"
      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-amber-700 text-xs font-semibold text-white"
    >
      {AUTHOR.initials}
    </span>
    <p>
      By <TextLink href={AUTHOR.path}>{AUTHOR.name}</TextLink> · Updated{' '}
      <time dateTime={updated}>{formatDay(updated)}</time>
    </p>
  </div>
);
