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

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="icon" href="/favicon.svg" sizes="any" />
        <link rel="apple-touch-icon" href="/favicon.svg" />
      </head>
      <body className={`${inter.variable} font-sans antialiased`}>{children}</body>
    </html>
  )
}
