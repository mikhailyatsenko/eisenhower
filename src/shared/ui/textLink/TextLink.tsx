import Link from 'next/link';

interface TextLinkProps {
  href: string;
  children: React.ReactNode;
}

/** A link inside the text of a text page */
export const TextLink = ({ href, children }: TextLinkProps) => (
  <Link
    href={href}
    // A text page would load the whole app with Firebase ahead of a click
    prefetch={href === '/' ? false : undefined}
    className="rounded font-medium text-indigo-700 underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-700 dark:text-indigo-300 dark:focus-visible:outline-indigo-300"
  >
    {children}
  </Link>
);
