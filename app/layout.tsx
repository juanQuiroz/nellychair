import type React from "react"
import type { Metadata, Viewport } from "next"
import { WHATSAPP_PHONE } from "@/lib/site"
import "./globals.css"

export const metadata: Metadata = {
  title: "Deyssi — Fruta de Yauyos por caja | Manzana, palta y chirimoya",
  description:
    "Deyssi: empresa familiar de Yauyos que vende manzanas, paltas y chirimoyas por caja a mercados, juguerías y distribuidoras de todo el Perú. Pedidos solo por WhatsApp.",
  generator: "Next.js",
  keywords: "manzanas, palta, chirimoya, frutas, Yauyos, Perú, distribuidora, por caja, mayorista",
  openGraph: {
    title: "Deyssi — Fruta de Yauyos por caja",
    description: "Manzanas, paltas y chirimoyas de altura. Suministro confiable para mercados y negocios.",
    type: "website",
    locale: "es_PE",
    images: ["/manzanas-yauyos.jpg"],
  },
}

export const viewport: Viewport = {
  themeColor: "#15301f",
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Deyssi — Frutas de Yauyos",
  description: "Empresa familiar que distribuye manzanas, paltas y chirimoyas de Yauyos, Perú",
  image: "/manzanas-yauyos.jpg",
  telephone: `+${WHATSAPP_PHONE}`,
  address: {
    "@type": "PostalAddress",
    addressRegion: "Yauyos, Lima",
    addressCountry: "PE",
  },
  openingHours: "Mo-Sa 07:00-18:00",
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    telephone: `+${WHATSAPP_PHONE}`,
    availableLanguage: "Spanish",
  },
  sameAs: `https://wa.me/${WHATSAPP_PHONE}`,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link rel="preconnect" href="https://cdn.fontshare.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://api.fontshare.com/v2/css?f[]=general-sans@400,401,500,700&display=swap"
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
