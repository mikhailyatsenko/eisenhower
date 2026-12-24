'use client';

import { useEffect, useState } from 'react';
import { isTouchDevice } from '@/shared/utils/isTouchDevice';

/** The digit keys of the matrix, at the bottom of <main>. A touch screen has no keys to press */
export const QuickAddHint = () => {
  const [isTouch, setIsTouch] = useState(true);

  useEffect(() => {
    setIsTouch(isTouchDevice());
  }, []);

  if (isTouch) return null;

  return (
    <p className="mt-auto px-6 pb-4 text-center text-xs text-gray-600 dark:text-gray-400">
      Quick add: press keys <span className="font-bold">1-4</span>
    </p>
  );
};
