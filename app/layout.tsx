import type { Metadata } from 'next'
import { Cormorant_Garamond, Inter, Playfair_Display } from 'next/font/google'
import './globals.css'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-cormorant',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-playfair',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Floral Boutique | Handcrafted Flower Bouquets',
  description: 'Custom handmade flower bouquets crafted with love. Each bouquet is uniquely designed based on your preferences. Perfect for birthdays, anniversaries, weddings, and special occasions.',
  keywords: ['flower bouquet', 'handmade flowers', 'custom bouquet', 'flower delivery', 'flower shop', 'florist'],
  authors: [{ name: 'Floral Boutique' }],
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: process.env.NEXT_PUBLIC_SITE_URL,
    title: 'Floral Boutique | Handcrafted Flower Bouquets',
    description: 'Custom handmade flower bouquets crafted with love',
    siteName: process.env.NEXT_PUBLIC_SITE_NAME,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Floral Boutique | Handcrafted Flower Bouquets',
    description: 'Custom handmade flower bouquets crafted with love',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable} ${playfair.variable}`}>
      <body className="min-h-screen">
        {children}
      </body>
    </html>
  )
}
