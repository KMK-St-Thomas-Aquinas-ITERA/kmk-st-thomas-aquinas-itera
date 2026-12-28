export const dynamic = "force-static";

export default function manifest() {
  return {
    name: "KMK St. Thomas Aquinas ITERA",
    short_name: "KMK ITERA",
    description:
      "Unit Kegiatan Mahasiswa Katolik St. Thomas Aquinas Institut Teknologi Sumatera - Bersatu dalam iman, bertumbuh dalam pengetahuan, berbagi dalam pelayanan.",
    start_url: "/",
    display: "standalone",
    background_color: "#FEFCE8",
    theme_color: "#FC696D",
    orientation: "portrait-primary",
    scope: "/",
    lang: "id",
    categories: ["education", "lifestyle", "social"],
    icons: [
      {
        src: "/favicon.ico",
        sizes: "16x16 32x32 48x48",
        type: "image/x-icon",
        purpose: "any",
      },
      {
        src: "/logo-kmk-72.png",
        sizes: "72x72",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/logo-kmk-96.png",
        sizes: "96x96",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/logo-kmk-128.png",
        sizes: "128x128",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/logo-kmk-144.png",
        sizes: "144x144",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/logo-kmk-152.png",
        sizes: "152x152",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/logo-kmk-180.png",
        sizes: "180x180",
        type: "image/png",
        purpose: "any apple-touch-icon",
      },
      {
        src: "/logo-kmk-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any maskable",
      },
      {
        src: "/logo-kmk-384.png",
        sizes: "384x384",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/logo-kmk-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any maskable",
      },
    ],
    shortcuts: [
      {
        name: "Lagu Misa",
        short_name: "Lagu",
        description: "Koleksi lagu misa dan liturgi",
        url: "/lagu-misa/",
        icons: [{ src: "/logo-kmk-96.png", sizes: "96x96", purpose: "any" }],
      },
      {
        name: "Jadwal Misa",
        short_name: "Jadwal",
        description: "Jadwal perayaan misa dan kegiatan rohani",
        url: "/jadwal-misa/",
        icons: [{ src: "/logo-kmk-96.png", sizes: "96x96", purpose: "any" }],
      },
      {
        name: "Galeri",
        short_name: "Galeri",
        description: "Dokumentasi kegiatan KMK",
        url: "/event/",
        icons: [{ src: "/logo-kmk-96.png", sizes: "96x96", purpose: "any" }],
      },
    ],
    prefer_related_applications: false,
  };
}
