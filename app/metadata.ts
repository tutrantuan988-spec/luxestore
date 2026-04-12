import type { Metadata } from 'next'

export const defaultMetadata: Metadata = {
  title: {
    default: 'LuxeStore - Premium E-commerce Experience',
    template: '%s | LuxeStore'
  },
  description: 'Discover our curated collection of premium products. Luxury minimalism meets exceptional quality.',
  keywords: ['luxury', 'premium', 'e-commerce', 'fashion', 'accessories', 'watches', 'jewelry'],
  authors: [{ name: 'LuxeStore' }],
  creator: 'LuxeStore',
  publisher: 'LuxeStore',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://luxestore.vercel.app'),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://luxestore.vercel.app',
    siteName: 'LuxeStore',
    title: 'LuxeStore - Premium E-commerce Experience',
    description: 'Discover our curated collection of premium products',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'LuxeStore',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'LuxeStore - Premium E-commerce Experience',
    description: 'Discover our curated collection of premium products',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
}
