import { getPageMetadata } from '@/shared/lib/getPageMetadata';

export { HelpPage as default } from '@/pages/help';

export const metadata = getPageMetadata({
  title: 'Help: How to Use the App | Eisenhower Matrix',
  description:
    'How to add, move and complete tasks in the Eisenhower Matrix app on a computer and a phone, set deadlines, use keyboard shortcuts, and where tasks are stored.',
  path: '/help',
});
