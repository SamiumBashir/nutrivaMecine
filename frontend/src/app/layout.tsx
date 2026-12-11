import './globals.css'
import { Inter, Playfair_Display } from 'next/font/google'
import type { Metadata } from 'next'
import { AuthProvider } from '@/context/AuthContext'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-body',
  preload: true,
  fallback: ['system-ui', 'sans-serif'],
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-heading',
  preload: true,
  weight: ['400', '500', '600', '700', '900'],
  fallback: ['Georgia', 'serif'],
})

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: {
    default: 'NUTRIVA | Premium Daily Wellness',
    template: '%s | NUTRIVA',
  },
  description: 'Science-backed formulations and natural ingredients for everyday health. Premium supplements for immune support, energy, stress resilience, and better sleep.',
  keywords: ['supplements', 'wellness', 'vitamins', 'daily greens', 'omega-3', 'adaptogens', 'immunity', 'sleep', 'digestion'],
  authors: [{ name: 'NUTRIVA' }],
  creator: 'NUTRIVA',
  publisher: 'NUTRIVA',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://nutriva.com',
    siteName: 'NUTRIVA',
    title: 'NUTRIVA | Premium Daily Wellness',
    description: 'Science-backed formulations and natural ingredients for everyday health.',
    images: [
      {
        url: '/assets/og-image\.svg',
        width: 1200,
        height: 630,
        alt: 'NUTRIVA Premium Wellness Supplements',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NUTRIVA | Premium Daily Wellness',
    description: 'Science-backed formulations and natural ingredients for everyday health.',
    images: ['/assets/og-image\.svg'],
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16\.svg',
    apple: '/apple-touch-icon\.svg',
  },
  manifest: '/site.webmanifest',
  verification: {
    google: 'google-site-verification-code',
  },
}

export const viewport = {
  themeColor: '#14532d',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} scroll-smooth`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="bg-nutriva-warm-white text-nutriva-charcoal antialiased selection:bg-nutriva-forest-500 selection:text-white">
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  )
}
