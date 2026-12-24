import { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';

/**
 * When the current printing began; null while the page isn't printing. The
 * browser's own menu and Ctrl/Cmd+P count as well as window.print().
 */
export const usePrintedAt = () => {
  const [printedAt, setPrintedAt] = useState<Date | null>(null);

  useEffect(() => {
    // The browser lays the pages out right after the event: what it prints
    // has to be in the document by then
    const handleBeforePrint = () => flushSync(() => setPrintedAt(new Date()));
    const handleAfterPrint = () => setPrintedAt(null);

    window.addEventListener('beforeprint', handleBeforePrint);
    window.addEventListener('afterprint', handleAfterPrint);
    return () => {
      window.removeEventListener('beforeprint', handleBeforePrint);
      window.removeEventListener('afterprint', handleAfterPrint);
    };
  }, []);

  return printedAt;
};
