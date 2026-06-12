import type { Metadata } from 'next'
import './globals.css'
import { SessionProvider } from 'next-auth/react'
import { auth } from '@/lib/auth'
import { LanguageProvider } from '@/lib/LanguageContext'
import Nav from '@/components/Nav'
import CookieBanner from '@/components/CookieBanner'
import dynamic from 'next/dynamic'

const CosmosCanvas = dynamic(() => import('@/components/CosmosCanvas'), { ssr: false })

export const metadata: Metadata = {
  title: "KaalVakra — Where the Wheel of Time Meets the Seeker's Fate",
  description:
    'Expert astrology, Vastu, numerology, and spiritual consultation services. Book a personal reading with KaalVakra.',
  keywords: 'astrology, jyotish, vastu, numerology, spiritual reading, kundli, KaalVakra, काल वक्र',
  openGraph: {
    title: 'KaalVakra — Astrology & Spiritual Guidance',
    description: 'Where the wheel of time meets the seeker\'s fate.',
    type: 'website',
  },
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const session = await auth()

  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        <SessionProvider session={session}>
          <LanguageProvider>
            <CosmosCanvas />
            <Nav />
            {children}
            <CookieBanner />
          </LanguageProvider>
        </SessionProvider>
      </body>
    </html>
  )
}
