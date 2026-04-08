import type { Metadata, Viewport } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const spaceGrotesk = Space_Grotesk({ 
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Smart.R | AI-Powered Applicant Tracking System',
  description: 'Your Recruiting Agentic Partner. 100x your hiring with AI-powered candidate sourcing, intelligent matching, and seamless pipeline management. Built by recruiters, for recruiters.',
  keywords: ['ATS', 'applicant tracking system', 'AI recruiting', 'hiring software', 'candidate sourcing', 'recruitment automation'],
  authors: [{ name: 'Smart.R' }],
  openGraph: {
    title: 'Smart.R | AI-Powered Applicant Tracking System',
    description: 'Your Recruiting Agentic Partner. 100x your hiring with AI-powered candidate sourcing and automation.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Smart.R | AI-Powered Applicant Tracking System',
    description: 'Your Recruiting Agentic Partner. 100x your hiring with AI-powered candidate sourcing and automation.',
  },
}

export const viewport: Viewport = {
  themeColor: '#14b8a6',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
