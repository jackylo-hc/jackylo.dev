import './globals.css'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/next'
import clsx from 'clsx'
import type { Metadata } from 'next'
import { Inconsolata } from 'next/font/google'

const inconsolata = Inconsolata({ subsets: ['latin'], display: 'auto' })

export const metadata: Metadata = {
  title: 'Jacky Lo | Software Engineer',
  description: 'Jacky Lo is a 8+ years experience Software Engineer currently located in Hong Kong',
  keywords: [
    'jackylo.dev',
    'jackylo',
    'Jacky Lo',
    'jacky lo',
    'jackylo.hc@gmail.com',
    'hong kong',
    'front end developer',
    'front end engineer',
    'software engineer',
    'software developer',
  ],
  authors: {
    name: 'Jacky Lo',
  },
  alternates: {
    types: {
      'text/markdown': [{ url: '/ai', title: 'Agent-readable profile' }],
    },
  },
  other: {
    rel: 'describedby',
    url: '/llms.txt',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={clsx(inconsolata.className, 'text-themeGray')}>
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
