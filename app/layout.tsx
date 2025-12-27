import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Mud House Auli - An Earthen Escape in the Himalayas',
  description: 'Experience authentic mountain living at Mud House Auli. A sustainable, handcrafted retreat nestled in the pristine Himalayas, offering warmth, comfort, and unforgettable memories.',
  keywords: 'Mud House Auli, Auli accommodation, Himalayan retreat, sustainable stay, mountain lodge, Auli hotel',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

