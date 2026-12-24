import Link from 'next/link';
import { ThemeToggle } from '@/features/toggleTheme';
import { Logo } from '../components/Logo';

interface HeaderProps {
  /** Before the theme button: switching the view, on the matrix page */
  viewTabs?: React.ReactNode;
  /** Between the view and the theme: printing the Matrix */
  print?: React.ReactNode;
  /** At the right edge: the account, or the way to the matrix */
  action: React.ReactNode;
}

/**
 * The banner of every page: the app's name as a link to the matrix and the
 * theme. The rest comes from the layout, and so does the place on the page:
 * only the matrix page sticks it to the top, with the sync bar under it.
 */
export const Header = ({ viewTabs, print, action }: HeaderProps) => (
  // 56px with the line at the bottom
  <header className="bg-background/70 flex h-14 items-center gap-1 border-b border-gray-200 px-2 backdrop-blur-xl sm:px-4 dark:border-gray-800">
    <Link
      href="/"
      // A text page would load the whole app with Firebase ahead of a click
      prefetch={false}
      className="flex h-11 min-w-11 shrink-0 items-center justify-center gap-2 rounded-lg px-1 font-semibold text-gray-900 focus-visible:ring-2 focus-visible:ring-indigo-700 focus-visible:outline-none dark:text-gray-100 dark:focus-visible:ring-indigo-300"
    >
      <Logo />
      {/* Hidden on a phone but still the link's name */}
      <span className="sr-only md:not-sr-only">Eisenhower Matrix</span>
    </Link>
    <div className="ml-auto flex items-center gap-1">
      {viewTabs}
      {print}
      <ThemeToggle />
      {action}
    </div>
  </header>
);
