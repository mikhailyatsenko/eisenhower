import { formatDay } from '@/shared/lib/formatDay';
import { TextLink } from '@/shared/ui/textLink';
import { AUTHOR } from '../consts';

/** Who wrote the Article and when it was last updated */
export const Byline = ({ updated }: { updated: string }) => (
  <div className="flex items-center gap-3 text-sm text-gray-700 dark:text-gray-300">
    {/* No alt: the name is next to it. No next/image: it would add its JS */}
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img
      src={AUTHOR.photo}
      alt=""
      width={36}
      height={36}
      className="h-9 w-9 shrink-0 rounded-full"
    />
    <p>
      By <TextLink href={AUTHOR.path}>{AUTHOR.name}</TextLink> · Updated{' '}
      <time dateTime={updated}>{formatDay(updated)}</time>
    </p>
  </div>
);
