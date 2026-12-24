'use client';

import { CloudMatrixSync } from './CloudMatrixSync';
import { useRunInBackground } from './useRunInBackground';

/**
 * Starts the cloud subscription with the matrix page and leaves it on when
 * the user goes to a text page: leaving the page isn't signing out
 */
export const KeepCloudMatrixSync = () => {
  useRunInBackground(CloudMatrixSync);
  return null;
};
