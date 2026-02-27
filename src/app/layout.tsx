import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Henry Pulse — NPS Surveys for Small Business',
  description: 'Send post-service NPS surveys in seconds. Know what your customers really think. Free alternative to Delighted.',
  keywords: 'NPS survey, Net Promoter Score, customer feedback, small business',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
