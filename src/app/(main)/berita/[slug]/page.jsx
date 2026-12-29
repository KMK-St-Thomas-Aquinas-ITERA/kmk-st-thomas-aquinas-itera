import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  where,
} from "firebase/firestore";
import { db } from "@/config/firebase";
import {
  clampTitleBase,
  extractPreview,
  generateKeywords,
  parseToIsoDate,
  serializeFirestoreDoc,
} from "@/lib/utils/seoHelpers";
import BeritaDetailClient from "./BeritaDetailClient";

const BASE_URL = "https://kmk.ukm.itera.ac.id";

async function getArticleBySlug(slug) {
  if (!slug || slug === "index") return null;

  try {
    const q = query(
      collection(db, "articles"),
      where("slug", "==", slug),
      limit(1)
    );
    const snap = await getDocs(q);
    if (!snap.empty) {
      const d = snap.docs[0];
      return { id: d.id, ...d.data() };
    }

    const byId = await getDoc(doc(db, "articles", slug));
    if (byId.exists()) {
      return { id: byId.id, ...byId.data() };
    }
  } catch (error) {
    console.warn("[berita/getArticleBySlug]", error.message);
  }
  return null;
}

export async function generateStaticParams() {
  try {
    const articlesQuery = query(collection(db, "articles"), limit(200));
    const snapshot = await getDocs(articlesQuery);

    const params = snapshot.docs
      .map((d) => {
        const data = d.data();
        const slug = data.slug || d.id;
        return slug ? { slug: String(slug) } : null;
      })
      .filter(Boolean);

    return params.length > 0 ? params : [{ slug: "index" }];
  } catch (error) {
    console.warn("[berita/generateStaticParams] Fallback:", error.message);
    return [{ slug: "index" }];
  }
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);

  if (!article) {
    return {
      title: "Berita & Artikel Rohani",
      description:
        "Artikel, berita kegiatan, dan refleksi rohani Keluarga Mahasiswa Katolik St. Thomas Aquinas ITERA.",
      alternates: {
        canonical: `${BASE_URL}/berita/${slug}/`,
      },
    };
  }

  const shortTitle = clampTitleBase(article.title, 48);
  const plainContent = (article.content || "").replace(/<[^>]*>/g, " ");
  const description =
    extractPreview(plainContent, 150) ||
    `Baca artikel "${article.title}" dari KMK St. Thomas Aquinas ITERA.`;
  const tags = Array.isArray(article.tags) ? article.tags : [];
  const imageUrl = article.imageUrl || "/opengraph-image.png";

  return {
    title: shortTitle,
    description,
    keywords: generateKeywords(
      ["berita KMK ITERA", "artikel rohani Katolik"],
      tags
    ),
    alternates: {
      canonical: `${BASE_URL}/berita/${slug}/`,
    },
    openGraph: {
      title: `${article.title} | KMK ITERA`,
      description,
      url: `${BASE_URL}/berita/${slug}/`,
      type: "article",
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: article.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${article.title} | KMK ITERA`,
      description,
      images: [imageUrl],
    },
  };
}

async function getRelatedArticles(currentSlug) {
  try {
    const snap = await getDocs(query(collection(db, "articles"), limit(20)));
    return snap.docs
      .map((d) => {
        const raw = d.data();
        return serializeFirestoreDoc({
          id: d.id,
          slug: raw.slug || d.id,
          title: raw.title || "",
          date: raw.date || "",
          imageUrl: raw.imageUrl || "",
        });
      })
      .filter((item) => item.slug && item.slug !== currentSlug)
      .slice(0, 3);
  } catch {
    return [];
  }
}

export default async function DetailBeritaPage({ params }) {
  const { slug } = await params;
  const [article, relatedArticles] = await Promise.all([
    getArticleBySlug(slug),
    getRelatedArticles(slug),
  ]);

  const plainContent = (article?.content || "").replace(/<[^>]*>/g, " ");
  const publishedIso =
    parseToIsoDate(article?.date) || parseToIsoDate(article?.createdAt);
  const modifiedIso =
    parseToIsoDate(article?.updatedAt) || publishedIso;

  const articleSchema = article
    ? {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: article.title,
        description: extractPreview(plainContent, 155),
        image: article.imageUrl
          ? [article.imageUrl]
          : [`${BASE_URL}/opengraph-image.png`],
        ...(publishedIso ? { datePublished: publishedIso } : {}),
        ...(modifiedIso ? { dateModified: modifiedIso } : {}),
        author: {
          "@type": "Person",
          name: article.author || "Tim Media KMK ITERA",
        },
        publisher: {
          "@id": `${BASE_URL}/#organization`,
        },
        mainEntityOfPage: `${BASE_URL}/berita/${slug}/`,
        inLanguage: "id-ID",
      }
    : null;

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
        name: "Berita",
        item: `${BASE_URL}/berita/`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: article?.title || "Artikel",
        item: `${BASE_URL}/berita/${slug}/`,
      },
    ],
  };

  return (
    <>
      {articleSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
        />
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <BeritaDetailClient
        initialArticle={serializeFirestoreDoc(article)}
        relatedArticles={relatedArticles}
      />
    </>
  );
}
