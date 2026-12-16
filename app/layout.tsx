import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], display: 'swap', variable: '--font-inter' })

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
      <body className={`${inter.variable} font-sans antialiased`}>
        <div className="bg-grid" aria-hidden="true" />
        {children}
      </body>
    </html>
  )
}
