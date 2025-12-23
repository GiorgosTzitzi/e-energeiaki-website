import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'E-ENERGEIAKI - Solar Energy Parks in Greece',
  description: 'Leading provider of solar energy parks in Greece, committed to sustainable energy solutions',
  icons: {
    icon: '/icon.png',
  },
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

