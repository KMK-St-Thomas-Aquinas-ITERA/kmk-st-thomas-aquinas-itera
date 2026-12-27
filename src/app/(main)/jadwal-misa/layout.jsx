import { generateKeywords } from "@/lib/utils/seoHelpers";

const title = "Jadwal Misa Gereja Katolik Lampung & ITERA";
const description =
  "Informasi lengkap jadwal misa harian & mingguan gereja Katolik di Bandar Lampung dan sekitar kampus ITERA beserta alamat, peta lokasi, dan kontak paroki.";

export const metadata = {
  title,
  description,
  keywords: generateKeywords([
    "jadwal misa Lampung",
    "jadwal misa Bandar Lampung",
    "gereja Katolik dekat ITERA",
    "jadwal misa Kedaton",
    "jadwal misa Sukarame",
    "Keuskupan Tanjungkarang",
    "misa mingguan Lampung",
  ]),
  alternates: {
    canonical: "https://kmk.ukm.itera.ac.id/jadwal-misa/",
  },
  openGraph: {
    title: `${title} | KMK ITERA`,
    description,
    url: "https://kmk.ukm.itera.ac.id/jadwal-misa/",
    type: "website",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Jadwal Misa Gereja Katolik Sekitar ITERA & Bandar Lampung",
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

export default function JadwalMisaLayout({ children }) {
  return children;
}
