import { generateKeywords } from "@/lib/utils/seoHelpers";

const title = "Kegiatan, Acara Rohani & Dokumentasi Event";
const description =
  "Daftar kegiatan rohani, rekoleksi, misa kampus, kaderisasi, pelayanan sosial, dan dokumentasi acara Keluarga Mahasiswa Katolik St. Thomas Aquinas ITERA.";

export const metadata = {
  title: {
    default: title,
    template: "%s | KMK ITERA",
  },
  description,
  keywords: generateKeywords([
    "event KMK ITERA",
    "kegiatan rohani mahasiswa Katolik",
    "rekoleksi KMK ITERA",
    "misa kampus ITERA",
    "pelayanan sosial KMK ITERA",
  ]),
  alternates: {
    canonical: "https://kmk.ukm.itera.ac.id/event/",
  },
  openGraph: {
    title: `${title} | KMK ITERA`,
    description,
    url: "https://kmk.ukm.itera.ac.id/event/",
    type: "website",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Kegiatan & Event KMK St. Thomas Aquinas ITERA",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | KMK ITERA`,
    description,
    images: ["/opengraph-image.png"],
  },
};

export default function EventLayout({ children }) {
  return children;
}
