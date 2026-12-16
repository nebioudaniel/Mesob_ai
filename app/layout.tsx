import type { Metadata } from 'next'
import { Bebas_Neue, IBM_Plex_Mono, IBM_Plex_Sans } from 'next/font/google'
import './globals.css'

const plexSans = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-sans',
})

const plexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  display: 'swap',
  variable: '--font-mono',
})

const bebas = Bebas_Neue({
  subsets: ['latin'],
  weight: '400',
  display: 'swap',
  variable: '--font-display',
})

export const metadata: Metadata = {
  title: 'Mesob AI',
  description:
    'A private AI that runs on the computers you already own. No cloud, no subscription. Pool several PCs so they can run one model together.',
  openGraph: {
    siteName: 'Mesob AI',
    title: 'Mesob AI',
    description:
      'A private AI that runs on the computers you already own. No cloud, no subscription.',
    type: 'website',
  },
}

/*
  Theme script: reads the saved theme from localStorage and applies the
  'light' / 'dark' class to <html> before React hydrates, preventing a flash
  of the wrong theme. Falls back to the system preference, then dark.
*/
export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <script
          id="theme-init"
          dangerouslySetInnerHTML={{
            __html: `
              (function(){
                const key = 'mesob-theme';
                const saved = localStorage.getItem(key);
                const root = document.documentElement;
                if (saved === 'light' || saved === 'dark') {
                  root.classList.remove('light', 'dark');
                  root.classList.add(saved);
                } else if (!saved && window.matchMedia('(prefers-color-scheme: light)').matches) {
                  root.classList.remove('dark');
                  root.classList.add('light');
                }
              })();
            `,
          }}
        />
        <link rel="icon" href="/favicon.svg" sizes="any" />
        <link rel="apple-touch-icon" href="/favicon.svg" />
        <link rel="icon" href="/brand/logo.png" />
      </head>
      <body
        className={`${plexSans.variable} ${plexMono.variable} ${bebas.variable} font-sans antialiased`}
      >
        <div className="bg-grid" aria-hidden="true" />
        <div className="noise-overlay" aria-hidden="true" />
        {children}
      </body>
    </html>
  )
}
