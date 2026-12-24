import { getPageMetadata } from '@/shared/lib/getPageMetadata';

export { AboutPage as default } from '@/pages/about';

export const metadata = getPageMetadata({
  title: 'About Mykhailo Yatsenko, the Author | Eisenhower Matrix',
  description:
    'Mykhailo Yatsenko, a frontend software engineer in Berlin, made this free Eisenhower Matrix app. Why it exists, its source code and LinkedIn.',
  path: '/about',
});
