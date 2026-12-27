import { generateKeywords } from "@/lib/utils/seoHelpers";

const title = "Profil, Sejarah & Struktur Organisasi";
const description =
  "Mengenal sejarah, visi misi, dan struktur kepengurusan Keluarga Mahasiswa Katolik (KMK) St. Thomas Aquinas Institut Teknologi Sumatera dari masa ke masa.";

export const metadata = {
  title,
  description,
  keywords: generateKeywords([
    "profil KMK ITERA",
    "sejarah KMK St Thomas Aquinas ITERA",
    "visi misi KMK ITERA",
    "struktur organisasi KMK ITERA",
    "pengurus UKM Katolik ITERA",
  ]),
  alternates: {
    canonical: "https://kmk.ukm.itera.ac.id/profil/",
  },
  openGraph: {
    title: `${title} | KMK ITERA`,
    description,
    url: "https://kmk.ukm.itera.ac.id/profil/",
    type: "website",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Profil KMK St. Thomas Aquinas ITERA",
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

export default function ProfilLayout({ children }) {
  return children;
}
