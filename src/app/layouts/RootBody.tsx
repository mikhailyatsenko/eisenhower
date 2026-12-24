import { LeaveGuard } from '../providers/LeaveGuard';

/** What the root layout puts in <body> around either group's layout */
export const RootBody = ({ children }: { children: React.ReactNode }) => (
  <>
    <LeaveGuard />
    {children}
  </>
);
