import { NotFoundPage } from '@/pages/notFound';
import { SiteLayout } from './SiteLayout';

// Next renders not-found right in the root layout, outside the route groups
export const SiteNotFound = () => (
  <SiteLayout>
    <NotFoundPage />
  </SiteLayout>
);
