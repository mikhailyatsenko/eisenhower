import { useSyncExternalStore } from 'react';
import { DARK_SYSTEM_QUERY, THEME_KEY } from '../consts';

// The theme on screen is the class of <html>: ThemeScript sets it before React
const root = () => document.documentElement;
const isDark = () => root().classList.contains('dark');

const listeners = new Set<() => void>();

const show = (dark: boolean) => {
  // Only this class: others there aren't ours
  root().classList.toggle('dark', dark);
  listeners.forEach((listener) => listener());
};

const readSavedTheme = () => {
  try {
    return localStorage.getItem(THEME_KEY);
  } catch {
    return null;
  }
};

/** The system changed its theme, or another tab saved a choice */
const update = () => {
  const saved = readSavedTheme();
  show(
    saved === 'dark' ||
      (saved !== 'light' && window.matchMedia(DARK_SYSTEM_QUERY).matches),
  );
};

const subscribe = (listener: () => void) => {
  const system = window.matchMedia(DARK_SYSTEM_QUERY);
  listeners.add(listener);
  system.addEventListener('change', update);
  window.addEventListener('storage', update);
  return () => {
    listeners.delete(listener);
    system.removeEventListener('change', update);
    window.removeEventListener('storage', update);
  };
};

export const toggleTheme = () => {
  const dark = !isDark();
  show(dark);
  try {
    localStorage.setItem(THEME_KEY, dark ? 'dark' : 'light');
  } catch {
    // Blocked storage: the choice lives until the page is closed
  }
};

/** null until hydration: the server doesn't know the theme */
export const useIsDark = () =>
  useSyncExternalStore<boolean | null>(subscribe, isDark, () => null);
