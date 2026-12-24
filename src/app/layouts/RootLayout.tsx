import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import '../styles';
import { cookies } from 'next/headers';
import { SITE_URL } from '@/shared/consts';
import { Favicons } from '@/shared/lib/Favicons';
import { HeadScripts } from '@/shared/lib/HeadScripts';
import { RootBody } from './RootBody';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

// No canonical here: every page without its own would inherit it
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Eisenhower Matrix - Online App',
  description: 'Organize your priorities and workload',
};

export async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cookieStore = cookies();
  const themeCookie = (await cookieStore).get('theme');

  return (
    <html lang="en" className={themeCookie?.value === 'dark' ? 'dark' : ''}>
      <head>
        <HeadScripts />
        <Favicons />
        <meta name="msapplication-TileColor" content="#ffffff" />
        <meta name="msapplication-TileImage" content="/ms-icon-144x144.png" />
        <meta name="theme-color" content="#ffffff" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} relative flex min-h-screen flex-col antialiased`}
      >
        <RootBody>{children}</RootBody>
      </body>
    </html>
  );
}
