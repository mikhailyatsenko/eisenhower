import { OpenMatrixLink } from '@/shared/ui/openMatrixLink';
import { TextPage } from '@/shared/ui/textPage';

export const NotFoundPage = () => (
  <TextPage>
    <h1 className="mb-4 text-4xl font-bold">Page not found</h1>
    <p className="mb-8 text-gray-700 dark:text-gray-300">
      There is nothing at this address. The link may be broken or the page may
      have moved.
    </p>
    <OpenMatrixLink />
  </TextPage>
);
