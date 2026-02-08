import React from "react"
import type { Metadata, Viewport } from 'next'
import { Playfair_Display, Poppins } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const playfair = Playfair_Display({ 
  subsets: ["latin"],
  variable: '--font-playfair',
  display: 'swap',
})

const poppins = Poppins({ 
  subsets: ["latin"],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-poppins',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Natalia Souza Beauty — Sobrancelhas & Lash Lifting | Design Profissional',
  description: 'Realce seu olhar com design de sobrancelhas e lash lifting profissional. Atendimento personalizado, técnicas certificadas e resultados naturais em São Paulo.',
  keywords: ['design de sobrancelhas', 'lash lifting', 'sobrancelhas', 'cílios', 'brow lamination', 'salão de beleza', 'estética', 'São Paulo'],
  authors: [{ name: 'Natalia Souza Beauty' }],
  creator: 'Natalia Souza Beauty',
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: 'https://nataliasouzabeauty.com.br',
    siteName: 'Natalia Souza Beauty',
    title: 'Natalia Souza Beauty — Sobrancelhas & Lash Lifting',
    description: 'Realce seu olhar com design de sobrancelhas e lash lifting profissional. Atendimento personalizado e resultados naturais.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Natalia Souza Beauty - Design de Sobrancelhas e Lash Lifting',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Natalia Souza Beauty — Sobrancelhas & Lash Lifting',
    description: 'Realce seu olhar com design de sobrancelhas e lash lifting profissional.',
  },
  robots: {
    index: true,
    follow: true,
  },
    generator: 'v0.app'
}

export const viewport: Viewport = {
  themeColor: '#C4956A',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BeautySalon",
              "name": "Natalia Souza Beauty",
              "description": "Design de sobrancelhas e lash lifting profissional",
              "url": "https://nataliasouzabeauty.com.br",
              "telephone": "+55 11 99999-9999",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Rua das Flores, 123",
                "addressLocality": "São Paulo",
                "addressRegion": "SP",
                "postalCode": "01234-567",
                "addressCountry": "BR"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": "-23.5505",
                "longitude": "-46.6333"
              },
              "openingHours": ["Mo-Fr 09:00-19:00", "Sa 09:00-17:00"],
              "priceRange": "$$",
              "image": "/og-image.jpg"
            })
          }}
        />
      </head>
      <body className={`${playfair.variable} ${poppins.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
