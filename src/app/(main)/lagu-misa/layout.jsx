import { generateKeywords } from "@/lib/utils/seoHelpers";

const title = "Koleksi Lirik & Partitur Lagu Misa Katolik";
const description =
  "Kumpulan lirik dan partitur lagu misa Katolik (Madah Bakti, Puji Syukur, Ordinarium, Pembuka, Komuni, Penutup) dari Caecilia Choir KMK ITERA.";

export const metadata = {
  title: {
    default: title,
    template: "%s | KMK ITERA",
  },
  description,
  keywords: generateKeywords([
    "lagu misa Katolik",
    "lirik lagu misa",
    "partitur lagu misa",
    "Madah Bakti",
    "Puji Syukur",
    "lagu liturgi Katolik",
    "Caecilia Choir ITERA",
  ]),
  alternates: {
    canonical: "https://kmk.ukm.itera.ac.id/lagu-misa/",
  },
  openGraph: {
    title: `${title} | KMK ITERA`,
    description,
    url: "https://kmk.ukm.itera.ac.id/lagu-misa/",
    type: "website",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Koleksi Lirik & Partitur Lagu Misa - KMK ITERA",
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

export default function LaguMisaLayout({ children }) {
  return children;
}
