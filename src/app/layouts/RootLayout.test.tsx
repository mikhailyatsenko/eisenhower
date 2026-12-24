import { renderToStaticMarkup } from 'react-dom/server.node';
import { RootLayout } from './RootLayout';

const root = document.documentElement;

const toDocument = () =>
  new DOMParser().parseFromString(
    renderToStaticMarkup(
      <RootLayout>
        <div>Child Component</div>
      </RootLayout>,
    ),
    'text/html',
  );

const setSystemTheme = (theme: 'light' | 'dark') => {
  window.matchMedia = (query: string) =>
    ({
      matches: query === `(prefers-color-scheme: ${theme})`,
    }) as MediaQueryList;
};

/** Runs the inline scripts of the server's <head>, as the browser does */
const runHeadScripts = () =>
  toDocument()
    .head.querySelectorAll('script:not([src])')
    .forEach(({ textContent }) => {
      const script = document.createElement('script');
      script.textContent = textContent;
      document.head.append(script);
      script.remove();
    });

describe('RootLayout', () => {
  it('has the head and the page, and leaves the header to the groups', () => {
    const page = toDocument();

    expect(page.head.querySelector('link[rel="icon"]')).not.toBeNull();
    expect(page.body.textContent).toBe('Child Component');
    expect(page.querySelector('header, footer')).toBeNull();
  });

  describe('theme before the first paint', () => {
    beforeEach(() => {
      root.removeAttribute('class');
      localStorage.clear();
      document.cookie = 'theme=; path=/; max-age=0';
      setSystemTheme('light');
    });

    it('is the saved one, whatever the system says', () => {
      localStorage.setItem('theme', 'dark');
      runHeadScripts();
      expect(root).toHaveClass('dark');

      root.removeAttribute('class');
      localStorage.setItem('theme', 'light');
      setSystemTheme('dark');
      runHeadScripts();
      expect(root).not.toHaveClass('dark');
    });

    it("is the system's without a choice, and nothing is stored", () => {
      runHeadScripts();
      expect(root).not.toHaveClass('dark');

      setSystemTheme('dark');
      runHeadScripts();
      expect(root).toHaveClass('dark');
      expect(localStorage).toHaveLength(0);
      expect(document.cookie).toBe('');
    });

    it('moves the choice of the old cookie to the storage', () => {
      document.cookie = 'other=1';
      document.cookie = 'theme=dark; path=/';

      runHeadScripts();

      expect(root).toHaveClass('dark');
      expect(localStorage.getItem('theme')).toBe('dark');
      expect(document.cookie).toBe('other=1');
      document.cookie = 'other=; max-age=0';
    });

    it('prefers a newer choice to the old cookie', () => {
      localStorage.setItem('theme', 'light');
      document.cookie = 'theme=dark; path=/';

      runHeadScripts();

      expect(root).not.toHaveClass('dark');
      expect(localStorage.getItem('theme')).toBe('light');
      expect(document.cookie).toBe('');
    });

    it("is the system's where the storage is blocked", () => {
      const storage = jest
        .spyOn(window, 'localStorage', 'get')
        .mockImplementation(() => {
          throw new DOMException('Blocked', 'SecurityError');
        });
      const onError = jest.fn();
      window.addEventListener('error', onError);
      setSystemTheme('dark');

      runHeadScripts();

      expect(root).toHaveClass('dark');
      expect(onError).not.toHaveBeenCalled();
      window.removeEventListener('error', onError);
      storage.mockRestore();
    });
  });
});
