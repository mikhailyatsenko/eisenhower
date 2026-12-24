import { act, render, screen } from '@testing-library/react';
import { RootLayout } from './RootLayout';

jest.mock('next/headers', () => ({
  cookies: jest.fn().mockReturnValue({
    get: jest.fn().mockReturnValue({ value: 'dark' }),
  }),
}));

jest.mock('@/shared/lib/Favicons', () => ({
  Favicons: () => <link rel="icon" href="/favicon.ico" />,
}));

jest.mock('@/shared/lib/HeadScripts', () => ({
  HeadScripts: () => (
    <script>console.log(&apos;HeadScripts Component&apos;);</script>
  ),
}));

jest.mock('next/font/google', () => ({
  Geist: jest.fn().mockReturnValue(() => <style>{`.geist {}`}</style>),
  Geist_Mono: jest
    .fn()
    .mockReturnValue(() => <style>{`.geist-mono {}`}</style>),
}));

describe('RootLayout', () => {
  it('has the theme, the head and the page, and leaves the header to the groups', async () => {
    const page = await RootLayout({ children: <div>Child Component</div> });

    await act(async () => {
      render(page, { container: document });
    });

    expect(document.documentElement).toHaveClass('dark');
    expect(document.querySelector('link[rel="icon"]')).toBeInTheDocument();
    expect(document.querySelector('script')).toBeInTheDocument();
    expect(screen.getByText('Child Component')).toBeInTheDocument();
    expect(screen.queryByRole('banner')).not.toBeInTheDocument();
    expect(screen.queryByRole('contentinfo')).not.toBeInTheDocument();
  });
});
