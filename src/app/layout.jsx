import { Playfair_Display, Lato } from "next/font/google";
import "./globals.css";
import AppShell from "@/components/layout/AppShell";
import { AuthProvider } from "@/context/AuthContext";
import PWAManager from "@/components/common/PWAManager";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
  variable: "--font-playfair",
});

const lato = Lato({
  subsets: ["latin"],
  weight: ["100", "300", "400", "700", "900"],
  display: "swap",
  variable: "--font-lato",
});

export const metadata = {
  metadataBase: new URL("https://kmk.ukm.itera.ac.id"),
  title: {
    default: "KMK St. Thomas Aquinas ITERA | UKM Katolik ITERA",
    template: "%s | KMK ITERA",
  },
  description:
    "Website resmi KMK St. Thomas Aquinas ITERA: jadwal misa Lampung, lirik & partitur lagu misa, kumpulan doa Katolik, berita, dan kegiatan mahasiswa Katolik.",
  keywords: [
    "KMK ITERA",
    "Keluarga Mahasiswa Katolik",
    "St. Thomas Aquinas",
    "Institut Teknologi Sumatera",
    "UKM Katolik ITERA",
    "mahasiswa katolik lampung",
    "kegiatan rohani kampus",
    "misa kampus",
    "caecilia choir",
    "lagu misa",
    "liturgi katolik",
    "persaudaraan kristiani",
    "pelayanan sosial",
    "pengembangan iman",
  ].join(", "),
  authors: [{ name: "KMK St. Thomas Aquinas ITERA" }],
  creator: "KMK St. Thomas Aquinas ITERA",
  publisher: "KMK St. Thomas Aquinas ITERA",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "https://kmk.ukm.itera.ac.id",
    siteName: "KMK St. Thomas Aquinas ITERA",
    title: "KMK St. Thomas Aquinas ITERA | Keluarga Mahasiswa Katolik",
    description:
      "Keluarga Mahasiswa Katolik yang bersatu dalam iman, bertumbuh dalam pengetahuan, dan berbagi dalam pelayanan di Institut Teknologi Sumatera.",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "KMK St. Thomas Aquinas ITERA",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/logo-kmk-96.png", sizes: "96x96", type: "image/png" },
      { url: "/logo-kmk-144.png", sizes: "144x144", type: "image/png" },
      { url: "/logo-kmk-192.png", sizes: "192x192", type: "image/png" },
    ],
    shortcut: [{ url: "/favicon.ico" }],
    apple: [{ url: "/logo-kmk-180.png", sizes: "180x180", type: "image/png" }],
    other: [
      {
        rel: "mask-icon",
        url: "/logokmk.png",
        color: "#FC696D",
      },
    ],
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION,
  },
  category: "education",
  classification: "Religious Organization, Educational Community",
  referrer: "origin-when-cross-origin",
};

export const viewport = {
  themeColor: [{ media: "(prefers-color-scheme: light)", color: "#FC696D" }],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  colorScheme: "light",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={`${playfairDisplay.variable} ${lato.variable}`}>
      <head>
        <meta name="application-name" content="KMK St. Thomas Aquinas ITERA" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="KMK ITERA" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="msapplication-TileColor" content="#FC696D" />
        <meta name="msapplication-tap-highlight" content="no" />

        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link rel="preconnect" href="https://res.cloudinary.com" />
        <link rel="dns-prefetch" href="//fonts.googleapis.com" />
        <link rel="dns-prefetch" href="//fonts.gstatic.com" />
        <link rel="dns-prefetch" href="//res.cloudinary.com" />
        <link rel="dns-prefetch" href="//firestore.googleapis.com" />
        <link rel="icon" href="/favicon.ico" sizes="any" />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "@id": "https://kmk.ukm.itera.ac.id/#organization",
              name: "KMK St. Thomas Aquinas ITERA",
              alternateName: [
                "Keluarga Mahasiswa Katolik St. Thomas Aquinas Institut Teknologi Sumatera",
                "Unit Kegiatan Mahasiswa Katolik St. Thomas Aquinas ITERA",
                "KMK ITERA",
              ],
              url: "https://kmk.ukm.itera.ac.id/",
              logo: "https://kmk.ukm.itera.ac.id/logokmk.png",
              image: "https://kmk.ukm.itera.ac.id/opengraph-image.png",
              foundingDate: "2019",
              parentOrganization: {
                "@type": "EducationalOrganization",
                name: "Institut Teknologi Sumatera",
                url: "https://www.itera.ac.id",
              },
              memberOf: {
                "@type": "Organization",
                name: "Keuskupan Tanjungkarang",
              },
              sameAs: [
                "https://www.instagram.com/kmkitera",
                "https://www.youtube.com/@kmkitera6600",
                "https://www.tiktok.com/@kmk.itera",
                "https://open.spotify.com/artist/1tUkmTNgsYiwQjtIXsLlCO",
              ],
              contactPoint: {
                "@type": "ContactPoint",
                contactType: "general",
                email: "katolikitera@gmail.com",
                availableLanguage: ["Indonesian"],
              },
              address: {
                "@type": "PostalAddress",
                streetAddress: "Jl. Terusan Ryacudu, Way Huwi, Kec. Jati Agung",
                addressLocality: "Lampung Selatan",
                addressRegion: "Lampung",
                postalCode: "35365",
                addressCountry: "ID",
              },
            }),
          }}
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              "@id": "https://kmk.ukm.itera.ac.id/#website",
              url: "https://kmk.ukm.itera.ac.id/",
              name: "KMK St. Thomas Aquinas ITERA",
              description:
                "Website resmi Keluarga Mahasiswa Katolik St. Thomas Aquinas Institut Teknologi Sumatera",
              publisher: {
                "@id": "https://kmk.ukm.itera.ac.id/#organization",
              },
              inLanguage: "id-ID",
            }),
          }}
        />
      </head>
      
      <body className="font-lato antialiased">
        <AuthProvider>
          <AppShell>{children}</AppShell>
          <PWAManager />
          {/* <WelcomeModal /> */}
        </AuthProvider>
        {process.env.NEXT_PUBLIC_STATIC_EXPORT !== "true" && (
          <>
            <Analytics />
            <SpeedInsights />
          </>
        )}
      </body>
    </html>
  );
}
