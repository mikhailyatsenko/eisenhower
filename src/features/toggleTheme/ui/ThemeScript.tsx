import { DARK_SYSTEM_QUERY, THEME_KEY } from '../consts';

// Runs in the browser as it is written, past the compiler, so it's old syntax.
// The theme used to be in a session cookie: the first visit moves it.
// The rule for the theme is written in update() of model/themeStore too:
// change both.
const SCRIPT = `(function () {
  var theme;
  try {
    var cookie = document.cookie.match(/(?:^|; )theme=([^;]*)/);
    theme = localStorage.getItem('${THEME_KEY}');
    if (cookie) {
      if (!theme && /^(dark|light)$/.test(cookie[1])) {
        theme = cookie[1];
        localStorage.setItem('${THEME_KEY}', theme);
      }
      document.cookie = 'theme=; path=/; max-age=0';
    }
  } catch (error) {}
  var isDark =
    theme === 'dark' ||
    (theme !== 'light' && matchMedia('${DARK_SYSTEM_QUERY}').matches);
  document.documentElement.classList.toggle('dark', isDark);
})();`;

/**
 * Goes to <head>: sets the theme before the first paint. The pages are static,
 * so the server doesn't know it, and <html> needs suppressHydrationWarning.
 */
export const ThemeScript = () => (
  <script dangerouslySetInnerHTML={{ __html: SCRIPT }} />
);
