import React from "react";
import { db } from "@/config/firebase";
import { doc, getDoc } from "firebase/firestore";
import { notFound } from "next/navigation";
import LaguDetailView from "@/components/laguMisa/LaguDetailView";

async function getLaguData(id) {
  const docRef = doc(db, "lagu-misa", id);
  const docSnap = await getDoc(docRef);

  if (docSnap.exists()) {
    const data = docSnap.data();

    const serializableData = {
      id: docSnap.id,
      ...data,
    };

    if (data.updatedAt && typeof data.updatedAt.toDate === "function") {
      serializableData.updatedAt = data.updatedAt.toDate().toISOString();
    } else {
      serializableData.updatedAt = data.updatedAt || null;
    }

    if (data.createdAt && typeof data.createdAt.toDate === "function") {
      serializableData.createdAt = data.createdAt.toDate().toISOString();
    } else {
      serializableData.createdAt = data.createdAt || null;
    }

    return serializableData;
  } else {
    return null;
  }
}

export async function generateMetadata({ params }) {
  const lagu = await getLaguData(params.id);

  if (!lagu) {
    return {
      title: "Lagu Tidak Ditemukan",
      description: "Lagu yang Anda cari tidak tersedia di database KMK ITERA.",
    };
  }

  const baseUrl =
    process.env.NEXT_PUBLIC_BASE_URL ||
    "https://kmk-st-thomas-aquinas.vercel.app";
  const url = `${baseUrl}/lagu-misa/${lagu.id}`;
  const title = `${lagu.tipe}-${lagu.nomorLagu} ${lagu.judul} | Lirik & Partitur KMK ITERA`;
  const description = `Lirik lengkap dan informasi lagu ${lagu.tipe} ${lagu.nomorLagu}, "${lagu.judul}". Kategori: ${lagu.kategori}. Disediakan oleh Keluarga Mahasiswa Katolik St. Thomas Aquinas ITERA.`;
  const imageUrl = lagu.sheetMusicUrl || `${baseUrl}/og-image.jpg`;

  const keywords = [
    lagu.judul,
    `${lagu.tipe} ${lagu.nomorLagu}`,
    `Lirik lagu ${lagu.judul}`,
    "Lagu Misa Katolik",
    "Puji Syukur",
    "Madah Bakti",
    lagu.kategori,
    "KMK ITERA",
  ];

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: "KMK St. Thomas Aquinas ITERA",
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: `Partitur atau gambar untuk lagu ${lagu.judul}`,
        },
      ],
      type: "article",
      publishedTime: lagu.createdAt,
      authors: ["KMK St. Thomas Aquinas ITERA"],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}

export default async function LaguDetailPage({ params }) {
  const lagu = await getLaguData(params.id);

  if (!lagu) {
    notFound();
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MusicComposition",
    name: lagu.judul,
    lyrics: {
      "@type": "CreativeWork",
      text: lagu.lirik
        ? lagu.lirik.replace(/\\n/g, "\n")
        : "Lirik tidak tersedia.",
    },
    inLanguage: "id-ID",
    composer: {
      "@type": "Person",
      name: "N/A",
    },
    publisher: {
      "@type": "Organization",
      name: "KMK St. Thomas Aquinas ITERA",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <LaguDetailView lagu={lagu} />
    </>
  );
}
