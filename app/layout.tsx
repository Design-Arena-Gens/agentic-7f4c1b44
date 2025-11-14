import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Medieval Council - War Room Scene',
  description: 'A cinematic medieval knights council discussing naval reinforcements',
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
