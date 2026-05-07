import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Poppins } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const cormorant = Cormorant_Garamond({ 
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-cormorant'
})

const poppins = Poppins({ 
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-poppins'
})

export const metadata: Metadata = {
  title: 'Govindam Sarees | Elegance in Every Thread',
  description: 'Discover exquisite handcrafted sarees at Govindam Sarees. Premium Banarasi, Kanjivaram, and designer sarees for weddings and special occasions.',
  keywords: ['sarees', 'silk sarees', 'banarasi', 'kanjivaram', 'indian wear', 'wedding sarees'],
}

export const viewport: Viewport = {
  themeColor: '#d4a574',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${poppins.variable}`}>
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
