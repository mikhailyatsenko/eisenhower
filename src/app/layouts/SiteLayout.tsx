import { Header } from '@/widgets/header';
import { Footer } from '@/shared/ui/footer';
import { OpenMatrixLink } from '@/shared/ui/openMatrixLink';

/** Text pages: nothing of the app, so no Firebase in their JS */
export const SiteLayout = ({ children }: { children: React.ReactNode }) => (
  <>
    <Header action={<OpenMatrixLink size="small" />} />
    <main className="relative flex-grow">{children}</main>
    <Footer />
  </>
);
