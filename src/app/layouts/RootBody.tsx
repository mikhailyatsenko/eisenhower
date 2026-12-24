import { BackgroundHost } from '../providers/BackgroundHost';
import { LeaveGuard } from '../providers/LeaveGuard';

/** What the root layout puts in <body> around either group's layout */
export const RootBody = ({ children }: { children: React.ReactNode }) => (
  <BackgroundHost>
    <LeaveGuard />
    {children}
  </BackgroundHost>
);
