import type { Metadata, Viewport } from 'next';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import '@fontsource-variable/fraunces/opsz.css';
import '@fontsource-variable/fraunces/opsz-italic.css';
import './globals.css';
import { hero, site } from './content';

const description = `${site.name} is a ${site.title.toLowerCase()} at ${site.company} focused on localization automation, agentic architecture, marketing workflow automation, personalization and experimentation.`;

export const metadata: Metadata = {
  // Origin only: Next adds the base path (e.g. /hs-portfolio on GitHub Pages) to image URLs itself.
  metadataBase: new URL(new URL(site.url).origin),
  title: `${site.name} | ${hero.eyebrow}`,
  description,
  openGraph: {
    title: site.name,
    description,
    url: site.url,
    siteName: site.name,
    type: 'profile',
  },
  twitter: { card: 'summary_large_image', title: site.name, description },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f7f5f0' },
    { media: '(prefers-color-scheme: dark)', color: '#141413' },
  ],
};

// Runs before paint so the saved (or system) theme applies without a flash.
const themeScript = `(function(){try{var t=localStorage.getItem('theme');var d=t?t==='dark':matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.classList.toggle('dark',d)}catch(e){}})()`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body id="top">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
