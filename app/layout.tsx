import type { Metadata } from 'next'
import { Cormorant_Garamond, Inter } from 'next/font/google'
import './globals.css'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://maiqifei-test.vercel.app'),
  title: {
    default: "EVA'S TEMPT | Private Label Perfume OEM/ODM",
    template: "%s | EVA'S TEMPT",
  },
  description:
    "EVA'S TEMPT by Guangzhou Maiqifei Cross Border Supply Chain Co., Ltd. — luxury private-label perfume development, OEM/ODM production, fragrance customization, and global B2B supply chain.",
  keywords: [
    'private label perfume',
    'OEM perfume',
    'ODM perfume',
    'perfume manufacturer',
    'fragrance customization',
    'wholesale perfume',
    'B2B perfume supplier',
    'Guangzhou perfume factory',
  ],
  authors: [{ name: 'EVA\'S TEMPT' }],
  creator: "EVA'S TEMPT",
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: "EVA'S TEMPT",
    title: "EVA'S TEMPT | Private Label Perfume OEM/ODM",
    description:
      "Luxury private-label perfume development and B2B OEM/ODM production by EVA'S TEMPT.",
  },
  twitter: {
    card: 'summary_large_image',
    title: "EVA'S TEMPT | Private Label Perfume OEM/ODM",
    description:
      "Luxury private-label perfume development and B2B OEM/ODM production by EVA'S TEMPT.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-[#faf7f2]">
      <head>
        <meta name="theme-color" content="#faf7f2" />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
      </head>
      <body className={`${inter.className} antialiased`}>
        <a href="#main-content" className="skip-to-content">
          Skip to main content
        </a>
        {children}
      {process.env.NODE_ENV === 'production' && process.env.NEXT_PUBLIC_TENANT_ID && (
        <script
          async
          src={`https://admin.globle-trade.com/api/public/analytics.js?tenantId=${encodeURIComponent(process.env.NEXT_PUBLIC_TENANT_ID)}`}
        />
      )}
      </body>
    </html>
  )
}
