import { generateKeywords } from "@/lib/utils/seoHelpers";

const title = "Kumpulan Doa Harian & Devosi Katolik Lengkap";
const description =
  "Kumpulan doa pokok, doa harian, rosario, novena, doa sebelum belajar/ujian, dan devosi Katolik lengkap untuk mahasiswa serta umat Katolik.";

export const metadata = {
  title: {
    default: title,
    template: "%s | KMK ITERA",
  },
  description,
  keywords: generateKeywords([
    "kumpulan doa Katolik",
    "doa harian Katolik",
    "doa pokok Katolik",
    "doa sebelum belajar Katolik",
    "doa rosario",
    "devosi Katolik",
  ]),
  alternates: {
    canonical: "https://kmk.ukm.itera.ac.id/kumpulan-doa/",
  },
  openGraph: {
    title: `${title} | KMK ITERA`,
    description,
    url: "https://kmk.ukm.itera.ac.id/kumpulan-doa/",
    type: "website",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Kumpulan Doa Harian & Devosi Katolik - KMK ITERA",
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

export default function KumpulanDoaLayout({ children }) {
  return children;
}
