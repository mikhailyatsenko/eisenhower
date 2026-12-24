import { Header } from '@/widgets/header';
import { SyncBar } from '@/widgets/syncBar';
import { ViewTabs } from '@/features/switchViewMode';
import { Footer } from '@/shared/ui/footer';
import { CloudMatrixSync } from '../providers/CloudMatrixSync';
import { Account } from './Account';
import { QuickAddHint } from './QuickAddHint';
import { TopBars } from './TopBars';

/** The matrix page: the only one that loads Firebase */
export const AppLayout = ({ children }: { children: React.ReactNode }) => (
  <>
    <CloudMatrixSync />
    <TopBars>
      <Header viewTabs={<ViewTabs />} action={<Account />} />
      {/* Right after the header: Reload is the next Tab stop after it */}
      <SyncBar />
    </TopBars>
    <main className="relative flex min-h-screen flex-grow flex-col">
      {children}
      <QuickAddHint />
    </main>
    <Footer />
  </>
);
