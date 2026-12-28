import Image from "next/image";
import Link from "next/link";
import { Calendar, User, ArrowRight } from "lucide-react";
import { collection, getDocs, limit, orderBy, query } from "firebase/firestore";
import { db } from "@/config/firebase";
import {
  extractPreview,
  generateKeywords,
  serializeFirestoreDoc,
} from "@/lib/utils/seoHelpers";

const BASE_URL = "https://kmk.ukm.itera.ac.id";
const title = "Berita, Artikel & Renungan Rohani";
const description =
  "Arsip berita kegiatan, refleksi iman, dan artikel rohani Keluarga Mahasiswa Katolik (KMK) St. Thomas Aquinas Institut Teknologi Sumatera.";

export const metadata = {
  title,
  description,
  keywords: generateKeywords([
    "berita KMK ITERA",
    "artikel rohani Katolik",
    "renungan mahasiswa Katolik",
    "kegiatan UKM Katolik ITERA",
  ]),
  alternates: {
    canonical: `${BASE_URL}/berita/`,
  },
  openGraph: {
    title: `${title} | KMK ITERA`,
    description,
    url: `${BASE_URL}/berita/`,
    type: "website",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Berita & Artikel KMK St. Thomas Aquinas ITERA",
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

async function getAllArticles() {
  try {
    const q = query(
      collection(db, "articles"),
      orderBy("createdAt", "desc"),
      limit(200)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) =>
      serializeFirestoreDoc({
        id: d.id,
        slug: d.data().slug || d.id,
        ...d.data(),
      })
    );
  } catch (err) {
    console.warn("[berita/getAllArticles]", err.message);
    return [];
  }
}

export default async function BeritaIndexPage() {
  const articles = await getAllArticles();

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Beranda",
        item: `${BASE_URL}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Berita & Artikel",
        item: `${BASE_URL}/berita/`,
      },
    ],
  };

  return (
    <div className="min-h-screen bg-yellow-50 pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <section className="relative mt-4 md:mt-2 h-56 sm:h-64 md:h-72 overflow-hidden">
        <Image
          src="/comp-bg-profil.webp"
          alt="Berita dan Artikel KMK St. Thomas Aquinas ITERA"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-75"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#261A00]/75 via-[#261A00]/60 to-[#261A00]/75" />
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-3 leading-tight drop-shadow-lg">
            Berita & Artikel Rohani
          </h1>
          <div className="h-1 w-20 bg-yellow-300 mx-auto mb-4" />
          <p className="text-sm sm:text-base md:text-lg text-white/95 max-w-2xl">
            Kabar kegiatan, refleksi iman, dan tulisan mahasiswa Katolik KMK St.
            Thomas Aquinas ITERA
          </p>
        </div>
      </section>

      <main className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-10">
        {articles.length === 0 ? (
          <p className="text-center text-gray-600 py-16">
            Belum ada artikel yang dipublikasikan.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {articles.map((article) => {
              const plain = (article.content || "").replace(/<[^>]*>/g, " ");
              const excerpt = extractPreview(plain, 140);
              return (
                <article
                  key={article.id}
                  className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden flex flex-col"
                >
                  <Link
                    href={`/berita/${article.slug}`}
                    className="relative h-48 bg-gray-100 block overflow-hidden"
                  >
                    {article.imageUrl ? (
                      <Image
                        src={article.imageUrl}
                        alt={article.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-400 text-sm">
                        KMK ITERA
                      </div>
                    )}
                  </Link>

                  <div className="p-6 flex flex-col flex-1 justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500 mb-3">
                        {article.date && (
                          <span className="inline-flex items-center gap-1">
                            <Calendar size={13} />
                            {article.date}
                          </span>
                        )}
                        {article.author && (
                          <span className="inline-flex items-center gap-1">
                            <User size={13} />
                            {article.author}
                          </span>
                        )}
                      </div>

                      <h2 className="text-lg sm:text-xl font-bold text-[#261A00] mb-3 hover:text-[#FC696D] transition-colors line-clamp-2">
                        <Link href={`/berita/${article.slug}`}>
                          {article.title}
                        </Link>
                      </h2>

                      <p className="text-sm text-gray-600 mb-5 line-clamp-3">
                        {excerpt}
                      </p>
                    </div>

                    <Link
                      href={`/berita/${article.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#795900] hover:text-[#FC696D] transition-colors"
                    >
                      Baca Artikel
                      <ArrowRight size={15} />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
