import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import AppShell from "@/components/AppShell";
import { AuthProvider } from "@/context/AuthContext";
import PWAManager from "@/components/PWAManager";
import WelcomeModal from "@/components/welcomemodal/WelcomeModal";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
  variable: "--font-poppins",
});

export const metadata = {
  metadataBase: new URL("https://www.kmkitera.com"),
  title: {
    default:
      "KMK St. Thomas Aquinas ITERA | Keluarga Mahasiswa Katolik Institut Teknologi Sumatera",
    template: "%s | KMK St. Thomas Aquinas ITERA",
  },
  description:
    "Keluarga Mahasiswa Katolik yang bersatu dalam iman, bertumbuh dalam pengetahuan, dan berbagi dalam pelayanan di Institut Teknologi Sumatera. Bergabunglah dengan kegiatan rohani, sosial, dan pengembangan diri.",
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
    url: "https://kmkitera.com",
    siteName: "KMK St. Thomas Aquinas ITERA",
    title: "KMK St. Thomas Aquinas ITERA | Keluarga Mahasiswa Katolik",
    description:
      "Keluarga Mahasiswa Katolik yang bersatu dalam iman, bertumbuh dalam pengetahuan, dan berbagi dalam pelayanan di Institut Teknologi Sumatera.",
    images: [
      {
        url: "/logokmk.png",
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
      { url: "/favicon.ico" },
      { url: "/logo-kmk-72.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/logo-kmk-180.png", sizes: "180x180", type: "image/png" }],
    other: [
      {
        rel: "mask-icon",
        url: "/logokmk.png",
        color: "#FC696D",
      },
    ],
  },
  manifest: "/manifest.js",
  alternates: {
    canonical: "https://www.kmkitera.com",
    languages: {
      "id-ID": "https://www.kmkitera.com",
    },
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
    <html lang="id" className={`${inter.variable} ${poppins.variable}`}>
      <head>
        <meta name="application-name" content="KMK St. Thomas Aquinas ITERA" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="KMK ITERA" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="msapplication-config" content="/browserconfig.xml" />
        <meta name="msapplication-TileColor" content="#FC696D" />
        <meta name="msapplication-tap-highlight" content="no" />

        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=Crimson+Text:ital,wght@0,400;0,600;1,400&display=swap"
          rel="stylesheet"
        />
        <link rel="preconnect" href="https://res.cloudinary.com" />
        <link rel="preconnect" href="https://www.google-analytics.com" />
        <link rel="dns-prefetch" href="//fonts.googleapis.com" />
        <link rel="dns-prefetch" href="//fonts.gstatic.com" />
        <link rel="dns-prefetch" href="//res.cloudinary.com" />
        <link rel="dns-prefetch" href="//firestore.googleapis.com" />
        <link rel="preload" href="/logokmk.png" as="image" type="image/png" />
        <link rel="icon" href="/favicon.ico" sizes="any" />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "@id": "https://www.kmkitera.com/profil",
              name: "KMK St. Thomas Aquinas ITERA",
              alternateName:
                "Keluarga Mahasiswa Katolik St. Thomas Aquinas Institut Teknologi Sumatera",
              url: "https://www.kmkitera.com",
              logo: "https://www.kmkitera.com/logokmk.png",
              sameAs: [
                "https://www.instagram.com/kmkitera",
                "https://www.youtube.com/@kmkitera",
                "https://open.spotify.com/artist/1tUkmTNgsYiwQjtIXsLlCO",
              ],
              contactPoint: {
                "@type": "ContactPoint",
                contactType: "general",
                availableLanguage: ["Indonesian"],
              },
              address: {
                "@type": "PostalAddress",
                addressLocality: "Lampung Selatan",
                addressRegion: "Lampung",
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
              "@id": "https://www.kmkitera.com",
              url: "https://www.kmkitera.com",
              name: "KMK St. Thomas Aquinas ITERA",
              description:
                "Website resmi Keluarga Mahasiswa Katolik St. Thomas Aquinas Institut Teknologi Sumatera",
              publisher: {
                "@id": "https://www.kmkitera.com/profil",
              },
              potentialAction: {
                "@type": "SearchAction",
                target:
                  "https://www.kmkitera.com/lagu-misa?search={search_term_string}",
                "query-input": "required name=search_term_string",
              },
              inLanguage: "id-ID",
            }),
          }}
        />
      </head>
      <body className="font-inter antialiased">
        <AuthProvider>
          <AppShell>{children}</AppShell>
          <PWAManager />
          <WelcomeModal />
        </AuthProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
