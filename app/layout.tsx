import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { CartProvider } from "@/lib/cart";
import CartDrawer from "@/components/CartDrawer";
import Analytics from "@/components/Analytics";
// Segunda fuente de medición, independiente de Google: cuenta en el borde de
// Vercel, así que no la frenan los bloqueadores de anuncios ni depende de
// cookies. Sirve para contrastar cifras, no para reemplazar a GA4.
import { Analytics as VercelAnalytics } from "@vercel/analytics/next";
import WhatsAppFab from "@/components/WhatsAppFab";
import ImageGuard from "@/components/ImageGuard";
import IntroLoader from "@/components/IntroLoader";
import { STORE_URL } from "@/lib/woocommerce";
import { UPLOADS } from "@/lib/cms";
import { jsonLd } from "@/components/RatingJsonLd";
import BarraPromo from "@/components/BarraPromo";
import BarraTemporada from "@/components/BarraTemporada";
import RastreoWhatsApp from "@/components/RastreoWhatsApp";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

// La indexación la gobierna el middleware con la cabecera X-Robots-Tag: corre en
// cada petición, así que el sitio se abre a los buscadores solo en el instante
// del lanzamiento, sin que haya que redesplegar ni tocar una variable.

export const metadata: Metadata = {
  metadataBase: new URL("https://lafab.com.co"),
  title: {
    default: "LaFab | Fabricantes de muebles a la medida en Medellín",
    template: "%s | LaFab",
  },
  // "Fabricantes de muebles en Medellín" es, de lejos, el término con el que
  // más gente llega a LaFab desde Google. La portada es la página que compite
  // por él, así que el título y esta descripción lo dicen con esas palabras.
  description:
    "Fabricantes de muebles a la medida en Medellín: sofás, comedores, alcobas y poltronas de nuestro taller en Itagüí. Envío incluido en el área metropolitana.",
  icons: {
    icon: `${UPLOADS}/2024/11/cropped-favicon-lafab-270x270.png`,
  },
  robots: { index: true, follow: true },
  // Verificación de Search Console.
  //
  // Va por etiqueta meta y no por el método de Google Analytics, que era el
  // camino corto: el verificador de Google lee el HTML del servidor y GA4 lo
  // inyecta Next con JavaScript, así que no lo encuentra y falla. Esta etiqueta
  // sí sale en el HTML inicial de todas las páginas.
  //
  // No se puede borrar aunque la verificación ya esté hecha: Google la vuelve a
  // comprobar cada cierto tiempo y si desaparece, la propiedad se cae y se
  // pierde el histórico. Ya pasó una vez.
  verification: { google: "Aw1zVXpUc17KYwEjUtfi10lZMhkvcmvLgdeBogak2as" },
  // Canónica siempre al dominio propio: el alias *.vercel.app no compite.
  alternates: { canonical: "./" },
  // Imagen por defecto al compartir. Sin esto, la portada, la tienda y las
  // landings se compartían en WhatsApp y redes como una tarjeta gris sin foto:
  // justo las páginas que más se pegan en un chat o en un anuncio. Las fichas
  // y las categorías siguen poniendo la suya y pisan esta.
  openGraph: {
    type: "website",
    locale: "es_CO",
    siteName: "LaFab",
    images: [
      {
        url: `${UPLOADS}/2026/10/lafab-muebles-a-la-medida-medellin-og.jpg`,
        width: 1200,
        height: 630,
        alt: "LaFab · Muebles a la medida con fabricación propia en Medellín",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: [`${UPLOADS}/2026/10/lafab-muebles-a-la-medida-medellin-og.jpg`],
  },
};

const BUSINESS_JSONLD = {
  "@context": "https://schema.org",
  "@type": "FurnitureStore",
  name: "LaFab · La Fábrica de Muebles",
  image:
    `${UPLOADS}/2022/12/LaFab-negro.png`,
  url: "https://lafab.com.co",
  telephone: "+573054602395",
  email: "info@lafab.com.co",
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Cl. 64 #44-74, Barrio La Esmeralda",
    addressLocality: "Itagüí",
    addressRegion: "Antioquia",
    addressCountry: "CO",
  },
  areaServed: "Medellín y Colombia",
  // La calificación agregada NO va aquí: este bloque sale en las 86 páginas y
  // Google exige que las reseñas estén visibles en la misma página donde se
  // declaran. La emite components/RatingJsonLd.tsx desde los bloques de reseñas.
  sameAs: [
    "https://www.instagram.com/lafabricamed/",
    "https://www.facebook.com/LaFabricaMed",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es-CO" className={poppins.variable}>
      <head>
        {/* Adelanta la conexión (DNS + TLS) al host de imágenes para que carguen antes.
            Las fotos del catálogo salen de STORE_URL, que hoy es staging: sin este
            preconnect el navegador perdía el handshake completo en la primera foto. */}
        <link rel="preconnect" href={STORE_URL} crossOrigin="anonymous" />
        <link rel="dns-prefetch" href={STORE_URL} />
        {/* La fuente de marca se pide de una vez, no al final de la cascada */}
        <link
          rel="preload"
          href="/fonts/morality.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        {/* Adelanta DNS de scripts de terceros (analítica) sin bloquear el render */}
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://www.clarity.ms" />
        <link rel="dns-prefetch" href="https://connect.facebook.net" />
      </head>
      <body className="font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd(BUSINESS_JSONLD) }}
        />
        <Analytics />
        <VercelAnalytics />
        <IntroLoader />
        <CartProvider>
          {/* Va antes del header y NO es sticky: se ve al entrar y se va con
              el scroll, dejando el header pegado arriba como siempre. */}
          <BarraPromo />
          <BarraTemporada />
          <Header />
          <CartDrawer />
          <main className="min-h-screen">{children}</main>
          <Footer />
          <WhatsAppFab />
          {/* Mide los clics que se van a WhatsApp desde cualquier parte del
              sitio. No pinta nada. */}
          <RastreoWhatsApp />
          <ImageGuard />
        </CartProvider>
      </body>
    </html>
  );
}
