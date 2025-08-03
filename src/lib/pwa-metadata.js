export const viewport = {
  themeColor: "#FC696D",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: "no",
  viewportFit: "cover",
};

export const metadata = {
  title: "KMK St. Thomas Aquinas ITERA",
  description:
    "Unit Kegiatan Mahasiswa Katolik St. Thomas Aquinas Institut Teknologi Sumatera - Bersatu dalam iman, bertumbuh dalam pengetahuan, berbagi dalam pelayanan.",
  keywords: [
    "KMK",
    "ITERA",
    "Katolik",
    "Mahasiswa",
    "Misa",
    "Liturgi",
    "St. Thomas Aquinas",
    "Institut Teknologi Sumatera",
    "Lampung",
    "Komunitas",
    "Rohani",
  ],
  authors: [{ name: "KMK St. Thomas Aquinas ITERA" }],
  creator: "KMK St. Thomas Aquinas ITERA",
  publisher: "KMK St. Thomas Aquinas ITERA",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "KMK ITERA",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/logo-kmk-192.png", sizes: "192x192", type: "image/png" },
      { url: "/logo-kmk-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/logo-kmk-180.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "https://kmk-st-thomas-aquinas-itera.vercel.app",
    siteName: "KMK St. Thomas Aquinas ITERA",
    title: "KMK St. Thomas Aquinas ITERA",
    description:
      "Unit Kegiatan Mahasiswa Katolik St. Thomas Aquinas Institut Teknologi Sumatera - Bersatu dalam iman, bertumbuh dalam pengetahuan, berbagi dalam pelayanan.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "KMK St. Thomas Aquinas ITERA",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "KMK St. Thomas Aquinas ITERA",
    description:
      "Unit Kegiatan Mahasiswa Katolik St. Thomas Aquinas Institut Teknologi Sumatera - Bersatu dalam iman, bertumbuh dalam pengetahuan, berbagi dalam pelayanan.",
    images: ["/og-image.jpg"],
  },
};
