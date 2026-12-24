import Link from 'next/link';
import { twMerge } from 'tailwind-merge';

interface OpenMatrixLinkProps {
  /** 'small' fits the header */
  size?: 'small' | 'medium';
}

/** The way from a text page to the app */
export const OpenMatrixLink = ({ size = 'medium' }: OpenMatrixLinkProps) => (
  <Link
    href="/"
    // A text page would load the whole app with Firebase ahead of a click
    prefetch={false}
    className={twMerge(
      'inline-flex items-center rounded-lg bg-amber-700 px-6 py-3 font-semibold text-white hover:bg-amber-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700 dark:focus-visible:outline-amber-300',
      size === 'small' &&
        'h-11 shrink-0 px-3 py-0 text-sm whitespace-nowrap sm:h-9',
    )}
  >
    Open the matrix
  </Link>
);
