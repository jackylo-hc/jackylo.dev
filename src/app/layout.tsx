import './globals.css'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/next'
import clsx from 'clsx'
import type { Metadata } from 'next'
import { Inconsolata } from 'next/font/google'
import { ThemeToggle } from '@/components/theme-toggle'

const inconsolata = Inconsolata({ subsets: ['latin'], display: 'auto' })

const title = 'Jacky Lo | Software Engineer'
const description = 'Jacky Lo is a 8+ years experience Software Engineer currently located in Hong Kong'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.jackylo.dev'),
  title,
  description,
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
  openGraph: {
    title,
    description,
    url: '/',
    siteName: 'Jacky Lo',
    locale: 'en_HK',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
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

const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.setAttribute("data-theme",t)}catch(e){}})();`

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head>
        <script
          // biome-ignore lint/security/noDangerouslySetInnerHtml: apply theme before first paint
          dangerouslySetInnerHTML={{ __html: themeScript }}
        />
      </head>
      <body className={clsx(inconsolata.className, 'text-themeGray bg-themePage')}>
        <div className="fixed top-3 right-4 z-50">
          <ThemeToggle />
        </div>
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
