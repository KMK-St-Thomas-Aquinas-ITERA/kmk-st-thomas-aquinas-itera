import Link from "next/link";
import { ArrowLeft, BookText } from "lucide-react";
import { collection, getDocs, limit, orderBy, query } from "firebase/firestore";
import { db } from "@/config/firebase";
import {
  clampTitleBase,
  extractPreview,
  generateKeywords,
  generateSlug,
  parseToIsoDate,
} from "@/lib/utils/seoHelpers";
import { notFound } from "next/navigation";

const BASE_URL = "https://kmk.ukm.itera.ac.id";

async function getAllPrayers() {
  try {
    const q = query(
      collection(db, "prayers"),
      orderBy("createdAt", "desc"),
      limit(200)
    );
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => {
        const raw = d.data();
        const slug = generateSlug(raw.title) || d.id;
        return {
          id: d.id,
          slug,
          title: raw.title || "",
          content: raw.content || "",
          createdAt: raw.createdAt,
          updatedAt: raw.updatedAt,
        };
      })
      .filter((p) => p.title && p.content);
  } catch (err) {
    console.warn("[kumpulan-doa/getAllPrayers]", err.message);
    return [];
  }
}

export async function generateStaticParams() {
  const prayers = await getAllPrayers();
  return prayers.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const prayers = await getAllPrayers();
  const prayer = prayers.find((p) => p.slug === slug || p.id === slug);

  if (!prayer) {
    return {
      title: "Doa Katolik",
      description: "Kumpulan doa harian dan devosi Katolik KMK St. Thomas Aquinas ITERA.",
      alternates: {
        canonical: `${BASE_URL}/kumpulan-doa/${slug}/`,
      },
    };
  }

  const baseTitle = clampTitleBase(`${prayer.title} (Teks Doa Katolik)`, 48);
  const prefix = `Teks lengkap ${prayer.title}: `;
  const preview = extractPreview(
    prayer.content,
    Math.max(40, 154 - prefix.length)
  );
  const description = `${prefix}${preview}`;

  return {
    title: baseTitle,
    description,
    keywords: generateKeywords([
      prayer.title,
      `teks ${prayer.title.toLowerCase()}`,
      "doa Katolik",
      "kumpulan doa harian Katolik",
    ]),
    alternates: {
      canonical: `${BASE_URL}/kumpulan-doa/${prayer.slug}/`,
    },
    openGraph: {
      title: `${prayer.title} | KMK ITERA`,
      description,
      url: `${BASE_URL}/kumpulan-doa/${prayer.slug}/`,
      type: "article",
      images: [
        {
          url: "/opengraph-image.png",
          width: 1200,
          height: 630,
          alt: `${prayer.title} - Doa Katolik KMK ITERA`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${prayer.title} | KMK ITERA`,
      description,
      images: ["/opengraph-image.png"],
    },
  };
}

export default async function PrayerDetailPage({ params }) {
  const { slug } = await params;
  const prayers = await getAllPrayers();
  const prayer = prayers.find((p) => p.slug === slug || p.id === slug);

  if (!prayer) {
    notFound();
  }

  const otherPrayers = prayers.filter((p) => p.id !== prayer.id);
  const publishedIso = parseToIsoDate(prayer.createdAt);
  const modifiedIso = parseToIsoDate(prayer.updatedAt) || publishedIso;

  const prayerSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: prayer.title,
    description: extractPreview(prayer.content, 150),
    text: prayer.content,
    inLanguage: "id-ID",
    ...(publishedIso ? { datePublished: publishedIso } : {}),
    ...(modifiedIso ? { dateModified: modifiedIso } : {}),
    author: {
      "@id": `${BASE_URL}/#organization`,
    },
    publisher: {
      "@id": `${BASE_URL}/#organization`,
    },
    mainEntityOfPage: `${BASE_URL}/kumpulan-doa/${prayer.slug}/`,
  };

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
        name: "Kumpulan Doa",
        item: `${BASE_URL}/kumpulan-doa/`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: prayer.title,
        item: `${BASE_URL}/kumpulan-doa/${prayer.slug}/`,
      },
    ],
  };

  return (
    <div className="min-h-screen bg-yellow-50 py-10 sm:py-16 px-4">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(prayerSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <main className="container mx-auto max-w-3xl">
        <div className="mb-5">
          <Link
            href="/kumpulan-doa"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#795900] hover:text-[#8B2E2F] transition-colors"
          >
            <ArrowLeft size={16} />
            Kembali ke Kumpulan Doa
          </Link>
        </div>

        <article className="bg-white rounded-2xl shadow-lg border border-yellow-200 p-6 sm:p-10">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 bg-gradient-to-br from-[#AD7E2D] to-[#8B2E2F] rounded-xl flex items-center justify-center flex-shrink-0">
              <BookText className="w-5 h-5 text-white" />
            </div>
            <span className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#AD7E2D]">
              Doa & Devosi Katolik
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-bold text-[#261A00] mb-6 leading-tight">
            {prayer.title}
          </h1>

          <div className="border-t border-yellow-100 pt-6 text-gray-800 leading-relaxed whitespace-pre-line text-base sm:text-lg">
            {prayer.content}
          </div>
        </article>

        {otherPrayers.length > 0 && (
          <section className="mt-10">
            <h2 className="text-lg sm:text-xl font-bold text-[#261A00] mb-4">
              Doa Katolik Lainnya
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {otherPrayers.map((item) => (
                <Link
                  key={item.id}
                  href={`/kumpulan-doa/${item.slug}`}
                  className="bg-white rounded-xl border border-yellow-200 p-4 hover:border-[#AD7E2D] hover:shadow-md transition-all font-semibold text-[#AD7E2D] text-sm sm:text-base"
                >
                  {item.title}
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
