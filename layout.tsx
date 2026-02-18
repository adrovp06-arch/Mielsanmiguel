import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: 'San Miguel | Miel Artesanal de Guatemala',
  description: 'Miel 100% pura y artesanal de Finca San Miguel, Quetzaltenango. Sin aditivos, sin procesos industriales. Directa de la colmena a tu mesa.',
  keywords: ['miel artesanal', 'miel pura', 'Guatemala', 'Quetzaltenango', 'San Miguel', 'miel natural'],
  openGraph: {
    title: 'San Miguel | Miel Artesanal de Guatemala',
    description: 'Miel 100% pura y artesanal de Finca San Miguel, Quetzaltenango.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  themeColor: '#FDFAF5',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={inter.variable}>
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
