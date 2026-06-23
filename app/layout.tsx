import type { Metadata } from "next";
import "./globals.css";
import { SITE_URL, NEGOCIO, SEDES, ZONAS, GOOGLE_SITE_VERIFICATION } from "@/lib/site";
import { GeoBanner } from "./GeoBanner";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Adiós Vellos | Depilación Láser de Diodo en Cúcuta, Ibagué y Barranquilla",
    template: "%s | Adiós Vellos",
  },
  description: NEGOCIO.descripcion,
  keywords: ["depilación láser", "depilación láser diodo", "depilación Cúcuta", "depilación Ibagué", "depilación Barranquilla", "depilación láser permanente"],
  openGraph: {
    type: "website",
    locale: "es_CO",
    siteName: "Adiós Vellos",
    title: "Adiós Vellos | Depilación Láser de Diodo",
    description: NEGOCIO.descripcion,
    images: ["/assets/logo-purple.png"],
  },
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  verification: GOOGLE_SITE_VERIFICATION ? { google: GOOGLE_SITE_VERIFICATION } : undefined,
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "HealthAndBeautyBusiness",
  "@id": `${SITE_URL}/#org`,
  name: NEGOCIO.nombre,
  slogan: NEGOCIO.tagline,
  description: NEGOCIO.descripcion,
  url: SITE_URL,
  image: `${SITE_URL}/assets/logo-purple.png`,
  sameAs: [NEGOCIO.instagram],
  areaServed: SEDES.map((s) => ({ "@type": "City", name: s.ciudad })),
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Depilación láser de diodo por zona",
    itemListElement: ZONAS.map((z) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: `Depilación láser de ${z.nombre.toLowerCase()}`, serviceType: NEGOCIO.servicio },
    })),
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-CO">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Oswald:wght@200;300;400;500;600&family=Jost:wght@300;400;500;600&family=Cormorant+Garamond:ital,wght@0,400;0,500;1,400;1,500&display=swap" rel="stylesheet" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
        {/* marca JS activo ANTES del paint: el estado oculto de las animaciones solo aplica con JS,
            así los crawlers de IA sin JS ven todo el contenido visible */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js-anim')" }} />
      </head>
      <body>
        <a href="#contenido" className="skip-link">Saltar al contenido</a>
        <GeoBanner />
        <main id="contenido">{children}</main>
      </body>
    </html>
  );
}
