import { Header } from '@/widgets/header';
import { SyncBar } from '@/widgets/syncBar';
import { PrintMatrix } from '@/features/printMatrix';
import { ViewTabs } from '@/features/switchViewMode';
import { Footer } from '@/shared/ui/footer';
import { KeepCloudMatrixSync } from '../providers/KeepCloudMatrixSync';
import { Account } from './Account';
import { QuickAddHint } from './QuickAddHint';
import { TopBars } from './TopBars';

/** The matrix page: the only one that loads Firebase */
export const AppLayout = ({ children }: { children: React.ReactNode }) => (
  <>
    <KeepCloudMatrixSync />
    <TopBars>
      <Header
        viewTabs={<ViewTabs />}
        print={<PrintMatrix />}
        action={<Account />}
      />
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
