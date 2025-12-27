import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Mud House Auli - Authentic Himalayan Retreat | Best Stay in Auli, Uttarakhand',
  description: 'Experience authentic mountain living at Mud House Auli. A sustainable, handcrafted retreat in the pristine Himalayas offering warmth, comfort, skiing, trekking and unforgettable memories. Book your stay in Auli today.',
  keywords: 'Mud House Auli, Auli accommodation, Auli hotel, best stay in Auli, Auli homestay, Himalayan retreat, sustainable stay Auli, mountain lodge Auli, Auli skiing, Auli trekking, Uttarakhand tourism, Joshimath accommodation, Gorson Bugyal, eco-friendly stay Himalaya, winter sports Auli, Auli resort, mountain vacation India, Kamal Kishor Dimri',
  authors: [{ name: 'Mud House Auli' }],
  creator: 'Mud House Auli',
  publisher: 'Mud House Auli',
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
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://mud-house-auli.vercel.app',
    siteName: 'Mud House Auli',
    title: 'Mud House Auli - Authentic Himalayan Retreat in Auli, Uttarakhand',
    description: 'Experience authentic mountain living at Mud House Auli. Sustainable accommodation with skiing, trekking, local cuisine and breathtaking Himalayan views.',
    images: [
      {
        url: '/images/hero/hero-background.jpg',
        width: 1200,
        height: 630,
        alt: 'Mud House Auli - Himalayan Mountain Retreat',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mud House Auli - Authentic Himalayan Retreat',
    description: 'Experience authentic mountain living in Auli, Uttarakhand. Sustainable stay with skiing, trekking and local hospitality.',
    images: ['/images/hero/hero-background.jpg'],
  },
  alternates: {
    canonical: 'https://mud-house-auli.vercel.app',
  },
  verification: {
    google: 'your-google-verification-code', // Add after Google Search Console setup
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="theme-color" content="#9d7f5c" />
        <meta name="geo.region" content="IN-UT" />
        <meta name="geo.placename" content="Auli, Uttarakhand" />
        <meta name="geo.position" content="30.5340288;79.5717733" />
        <meta name="ICBM" content="30.5340288, 79.5717733" />
      </head>
      <body>{children}</body>
    </html>
  )
}