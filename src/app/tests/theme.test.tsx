import { act, screen } from '@testing-library/react';
import { renderHomePage } from './renderHomePage';

const DARK_SYSTEM = { colorScheme: 'dark' } as const;

const root = document.documentElement;
const themeButton = (name: string) => screen.getByRole('button', { name });

describe('Theme', () => {
  afterEach(() => root.removeAttribute('class'));

  it('follows the system and stores nothing without a click', async () => {
    const { setViewport, reload } = await renderHomePage({
      viewport: DARK_SYSTEM,
    });

    expect(root).toHaveClass('dark');
    expect(themeButton('Switch to light theme')).toBeInTheDocument();

    setViewport({ colorScheme: 'light' });

    expect(root).not.toHaveClass('dark');
    expect(themeButton('Switch to dark theme')).toBeInTheDocument();

    await reload();

    expect(localStorage.getItem('theme')).toBeNull();
    expect(document.cookie).toBe('');
  });

  it("keeps the user's choice over the system, on every page and after a reload", async () => {
    const { user, setViewport, goToSite, goToMatrix, reload } =
      await renderHomePage();

    await user.click(themeButton('Switch to dark theme'));
    expect(root).toHaveClass('dark');

    await goToSite();
    expect(themeButton('Switch to light theme')).toBeInTheDocument();
    await goToMatrix();
    expect(themeButton('Switch to light theme')).toBeInTheDocument();

    await reload();
    expect(root).toHaveClass('dark');
    expect(themeButton('Switch to light theme')).toBeInTheDocument();

    setViewport({ colorScheme: 'dark' });
    setViewport({ colorScheme: 'light' });
    expect(root).toHaveClass('dark');
  });

  it('takes over the choice made in another tab', async () => {
    await renderHomePage();

    localStorage.setItem('theme', 'dark');
    act(() => {
      window.dispatchEvent(new StorageEvent('storage', { key: 'theme' }));
    });

    expect(root).toHaveClass('dark');
    expect(themeButton('Switch to light theme')).toBeInTheDocument();
  });

  it('leaves the other classes of <html> alone', async () => {
    root.classList.add('from-an-extension');
    const { user } = await renderHomePage();

    await user.click(themeButton('Switch to dark theme'));
    expect(root).toHaveClass('from-an-extension', 'dark');

    await user.click(themeButton('Switch to light theme'));
    expect(root).toHaveClass('from-an-extension', { exact: true });
  });

  it('has a neutral name in the HTML of the server, which knows no theme', async () => {
    const consoleError = jest.spyOn(console, 'error');
    const { reloadFromServer } = await renderHomePage({
      viewport: DARK_SYSTEM,
    });

    const serverHtml = await reloadFromServer();

    expect(
      serverHtml.querySelector('[aria-label="Switch theme"]'),
    ).not.toBeNull();
    expect(themeButton('Switch to light theme')).toBeInTheDocument();
    expect(consoleError).not.toHaveBeenCalled();
    consoleError.mockRestore();
  });

  it('switches where the storage is blocked', async () => {
    const { user } = await renderHomePage();
    const setItem = jest
      .spyOn(Storage.prototype, 'setItem')
      .mockImplementation(() => {
        throw new DOMException('Blocked', 'SecurityError');
      });

    await user.click(themeButton('Switch to dark theme'));

    expect(root).toHaveClass('dark');
    expect(themeButton('Switch to light theme')).toBeInTheDocument();
    setItem.mockRestore();
  });
});
