import { useSyncExternalStore } from 'react';
import { isDark, subscribeToTheme } from './themeStore';

/** null until hydration: the server doesn't know the theme */
export const useIsDark = () =>
  useSyncExternalStore<boolean | null>(subscribeToTheme, isDark, () => null);
