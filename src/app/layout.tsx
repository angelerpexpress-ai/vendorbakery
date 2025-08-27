import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Kopabe - Vendor Khusus Alat Pastry dan Bakery',
  description: 'Temukan berbagai alat pastry dan bakery berkualitas tinggi dari Kopabe. Oven deck, mixer, chiller, dan peralatan bakery lainnya untuk bisnis Anda.',
  keywords: 'alat pastry, alat bakery, oven deck, mixer roti, chiller, gastronom pan, kopabe',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
