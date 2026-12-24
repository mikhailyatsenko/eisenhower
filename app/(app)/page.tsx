import { getPageMetadata } from '@/shared/lib/getPageMetadata';

export { HomePage as default } from '@/pages/home';

export const metadata = getPageMetadata({
  title: 'Eisenhower Matrix Online — Free, No Sign-Up',
  description:
    'Sort tasks into Do First, Schedule, Delegate and Eliminate. Free, works in your browser, no account needed. Print it or save as PDF.',
  path: '/',
});
