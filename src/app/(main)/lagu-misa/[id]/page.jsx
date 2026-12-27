import React from "react";
import { notFound } from "next/navigation";
import { doc, getDoc } from "firebase/firestore";
import { db } from "@/config/firebase";
import LaguDetailView from "@/components/features/lagu-misa/LaguDetailView";
import {
  generateKeywords,
  createBreadcrumbs,
  extractPreview,
  formatLaguNumber,
} from "@/lib/utils/seoHelpers";

function convertTimestampToISOString(timestamp) {
  try {
    if (timestamp && typeof timestamp.toDate === "function") {
      return timestamp.toDate().toISOString();
    }
    if (timestamp && timestamp.seconds) {
      return new Date(timestamp.seconds * 1000).toISOString();
    }
    if (timestamp instanceof Date) {
      return timestamp.toISOString();
    }
    if (typeof timestamp === "string") {
      return new Date(timestamp).toISOString();
    }
    return new Date().toISOString();
  } catch (error) {
    console.warn("Error converting timestamp:", error);
    return new Date().toISOString();
  }
}

async function getLaguData(id) {
  try {
    const docRef = doc(db, "lagu-misa", id);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      const data = docSnap.data();

      const cleanData = {
        id: docSnap.id,
        judul: data.judul || "",
        kategori: data.kategori || "",
        tipe: data.tipe || "MB",
        nomorLagu: data.nomorLagu || "",
        lirik: data.lirik ? data.lirik.replace(/\\n/g, "\n") : "",
        sheetMusicUrl: data.sheetMusicUrl || "",
        lirikPreview: data.lirikPreview || "",
        updatedAt: data.updatedAt
          ? convertTimestampToISOString(data.updatedAt)
          : new Date().toISOString(),
        createdAt: data.createdAt
          ? convertTimestampToISOString(data.createdAt)
          : new Date().toISOString(),
      };

      delete cleanData.updatedAt;
      delete cleanData.createdAt;

      return {
        ...cleanData,
        lastModifiedISO: data.updatedAt
          ? convertTimestampToISOString(data.updatedAt)
          : undefined,
      };
    }
    return null;
  } catch (error) {
    console.error("Error fetching lagu:", error);
    return null;
  }
}

export async function generateMetadata({ params }) {
  const lagu = await getLaguData(params.id);

  if (!lagu) {
    return {
      title: "Lagu Tidak Ditemukan",
      description:
        "Lagu yang Anda cari tidak ditemukan dalam koleksi lagu misa KMK St. Thomas Aquinas ITERA.",
    };
  }

  const nomorLagu = formatLaguNumber(lagu.tipe, lagu.nomorLagu);
  const title = `${nomorLagu} - ${lagu.judul} (Lagu ${lagu.kategori})`;
  const lirikPreview = extractPreview(lagu.lirik, 95);
  const description = `Lirik & partitur lagu misa ${lagu.judul} (${nomorLagu}) kategori ${lagu.kategori}: ${lirikPreview}`;

  const keywords = generateKeywords([
    lagu.judul,
    nomorLagu,
    lagu.kategori,
    "lagu misa",
    "liturgi katolik",
    "lirik lagu gereja",
    "musik gereja",
    "caecilia choir",
    "nyanyian misa",
  ]);

  return {
    title,
    description,
    keywords,
    openGraph: {
      title: `${title} | KMK ITERA`,
      description,
      url: `https://kmk.ukm.itera.ac.id/lagu-misa/${params.id}/`,
      type: "article",
      images: [
        {
          url: lagu.sheetMusicUrl || "/opengraph-image.png",
          width: 1200,
          height: 630,
          alt: `Partitur ${lagu.judul} - ${nomorLagu}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | KMK ITERA`,
      description,
      images: [lagu.sheetMusicUrl || "/opengraph-image.png"],
    },
    alternates: {
      canonical: `https://kmk.ukm.itera.ac.id/lagu-misa/${params.id}/`,
    },
  };
}

export default async function LaguDetailPage({ params }) {
  const lagu = await getLaguData(params.id);

  if (!lagu) {
    notFound();
  }

  const nomorLagu = formatLaguNumber(lagu.tipe, lagu.nomorLagu);

  const songSchema = {
    "@context": "https://schema.org",
    "@type": "MusicComposition",
    "@id": `https://kmk.ukm.itera.ac.id/lagu-misa/${params.id}#song`,
    name: lagu.judul,
    description: `Lagu misa ${lagu.judul} (${nomorLagu}) dalam kategori ${lagu.kategori} untuk perayaan liturgi Katolik.`,
    composer: {
      "@type": "Organization",
      name: "Traditional Catholic Church",
    },
    lyrics: {
      "@type": "CreativeWork",
      text: lagu.lirik || "",
      inLanguage: "id",
    },
    genre: ["Liturgical Music", "Sacred Music", "Catholic Hymn"],
    inLanguage: "id-ID",
    isPartOf: {
      "@type": "MusicAlbum",
      name: "Kumpulan Lagu Misa KMK St. Thomas Aquinas ITERA",
      albumProductionType: "https://schema.org/StudioAlbum",
    },
    publisher: {
      "@type": "Organization",
      name: "KMK St. Thomas Aquinas ITERA",
      url: "https://kmk.ukm.itera.ac.id",
    },
    about: {
      "@type": "Thing",
      name: lagu.kategori,
      description: `Lagu untuk bagian ${lagu.kategori} dalam perayaan misa Katolik`,
    },
    ...(lagu.lastModifiedISO ? { dateModified: lagu.lastModifiedISO } : {}),
    image:
      lagu.sheetMusicUrl ||
      "https://kmk.ukm.itera.ac.id/opengraph-image.png",
    url: `https://kmk.ukm.itera.ac.id/lagu-misa/${params.id}/`,
  };

  const faqData = [
    {
      question: `Bagaimana cara menggunakan lagu ${lagu.judul} dalam misa?`,
      answer: `Lagu ${lagu.judul} termasuk dalam kategori ${
        lagu.kategori
      }, sehingga cocok digunakan pada bagian ${lagu.kategori.toLowerCase()} dalam perayaan Ekaristi. ${
        lagu.sheetMusicUrl
          ? "Partitur tersedia untuk membantu paduan suara."
          : ""
      }`,
    },
    {
      question: `Apakah lagu ${nomorLagu} cocok untuk semua perayaan?`,
      answer: `Lagu ini dirancang khusus untuk kategori ${lagu.kategori} dalam liturgi Katolik. Penggunaannya disesuaikan dengan kalender liturgi dan tema perayaan.`,
    },
    {
      question: "Bisakah saya mengunduh partitur lagu ini?",
      answer: lagu.sheetMusicUrl
        ? "Ya, partitur tersedia dan dapat diunduh dengan mengklik tombol 'Lihat Partitur' kemudian pilih opsi download."
        : "Partitur untuk lagu ini belum tersedia dalam bentuk digital. Silakan hubungi pengurus untuk informasi lebih lanjut.",
    },
    {
      question: "Siapa yang boleh menggunakan lagu-lagu dari koleksi ini?",
      answer:
        "Koleksi lagu misa ini terbuka untuk semua umat Katolik, paduan suara gereja, dan Unit Kegiatan Mahasiswa yang membutuhkan untuk keperluan liturgi dan perayaan iman.",
    },
  ];

  const breadcrumbItems = createBreadcrumbs(`/lagu-misa/${params.id}`, {
    "lagu-misa": "Lagu Misa",
    [params.id]: lagu.judul,
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(songSchema),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqData.map((item) => ({
              "@type": "Question",
              name: item.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: item.answer,
              },
            })),
          }),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: breadcrumbItems.map((crumb, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: crumb.name,
              item: `https://kmk.ukm.itera.ac.id${crumb.url}`,
            })),
          }),
        }}
      />

      <LaguDetailView lagu={lagu} />
    </>
  );
}

export async function generateStaticParams() {
  try {
    const { collection, getDocs, query, limit } = await import(
      "firebase/firestore"
    );

    const laguQuery = query(collection(db, "lagu-misa"), limit(500));

    const snapshot = await getDocs(laguQuery);

    return snapshot.docs.map((doc) => ({
      id: doc.id,
    }));
  } catch (error) {
    console.error("Error generating static params:", error);
    return [];
  }
}

export const runtime = "nodejs";
export const dynamic = "force-static";
export const revalidate = 3600;
