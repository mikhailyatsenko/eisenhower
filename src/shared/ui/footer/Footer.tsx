import Link from 'next/link';

const LINKS = [
  { href: '/eisenhower-matrix', label: 'Eisenhower Matrix guide' },
  { href: '/help', label: 'Help' },
  { href: '/about', label: 'About' },
  { href: '/privacy', label: 'Privacy' },
];

export const Footer = () => (
  <footer className="flex w-full flex-col justify-between gap-1 border-t border-gray-200 px-6 py-8 text-xs text-gray-600 sm:flex-row sm:items-center sm:gap-4 dark:border-gray-800 dark:text-gray-400">
    <span>Contact the author: yatsenkomike@gmail.com</span>
    <nav
      aria-label="Site"
      className="flex flex-col items-start sm:flex-row sm:gap-4"
    >
      {LINKS.map(({ href, label }) => (
        <Link
          key={href}
          href={href}
          // A finger gets 44px, a mouse 24
          className="inline-flex min-h-11 min-w-6 items-center rounded-sm hover:underline focus-visible:ring-2 focus-visible:ring-indigo-700 focus-visible:outline-none sm:min-h-6 dark:focus-visible:ring-indigo-300"
        >
          {label}
        </Link>
      ))}
    </nav>
  </footer>
);
