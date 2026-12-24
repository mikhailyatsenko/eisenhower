import type { Metadata } from 'next';

export { AboutPage as default } from '@/pages/about';

export const metadata: Metadata = {
  title: 'About Mykhailo Yatsenko, the Author | Eisenhower Matrix',
  description:
    'Mykhailo Yatsenko, a frontend software engineer in Berlin, made this free Eisenhower Matrix app. Why it exists, its source code and LinkedIn.',
  alternates: {
    canonical: '/about',
  },
};
