'use client';

import { ComponentType, useCallback, useState } from 'react';
import { BackgroundContext, RunInBackground } from './BackgroundContext';

/**
 * Sits in the root layout and keeps what a page has handed over mounted
 * until the tab closes, whichever page the user goes to. It knows the
 * component only from the page, so the JS of the other pages doesn't have it.
 */
export const BackgroundHost = ({ children }: { children: React.ReactNode }) => {
  const [Background, setBackground] = useState<ComponentType | null>(null);
  const run = useCallback<RunInBackground>(
    // Wrapped: React would take the component for a state updater
    (component) => setBackground(() => component),
    [],
  );

  return (
    <BackgroundContext value={run}>
      {children}
      {Background && <Background />}
    </BackgroundContext>
  );
};
