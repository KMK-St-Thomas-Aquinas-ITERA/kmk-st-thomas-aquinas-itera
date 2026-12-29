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
  normalizeTitleCase,
  clampTitleBase,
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
      const d = new Date(timestamp);
      if (!isNaN(d.getTime())) return d.toISOString();
    }
    return undefined;
  } catch {
    return undefined;
  }
}

async function getLaguData(id) {
  try {
    const docRef = doc(db, "lagu-misa", id);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      const data = docSnap.data();
      const normalizedJudul = normalizeTitleCase(data.judul || "");

      return {
        id: docSnap.id,
        judul: normalizedJudul,
        kategori: data.kategori || "",
        tipe: data.tipe || "MB",
        nomorLagu: data.nomorLagu || "",
        lirik: data.lirik ? data.lirik.replace(/\\n/g, "\n") : "",
        sheetMusicUrl: data.sheetMusicUrl || "",
        lirikPreview: data.lirikPreview || "",
        lastModifiedISO: convertTimestampToISOString(data.updatedAt),
      };
    }
    return null;
  } catch (error) {
    console.error("Error fetching lagu:", error);
    return null;
  }
}

function buildSongTitle(nomorLagu, judul, kategori) {
  const baseNoCat = `${nomorLagu} - ${judul}`;
  const lowerJudul = judul.toLowerCase();
  const lowerKat = (kategori || "").toLowerCase();

  if (kategori && !lowerJudul.includes(lowerKat)) {
    const withCat = `${baseNoCat} (Lagu ${kategori})`;
    if (withCat.length <= 48) return withCat;
  }
  return clampTitleBase(baseNoCat, 48);
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const lagu = await getLaguData(id);

  if (!lagu) {
    return {
      title: "Lagu Tidak Ditemukan",
      description:
        "Lagu yang Anda cari tidak ditemukan dalam koleksi lagu misa KMK St. Thomas Aquinas ITERA.",
    };
  }

  const nomorLagu = formatLaguNumber(lagu.tipe, lagu.nomorLagu);
  const title = buildSongTitle(nomorLagu, lagu.judul, lagu.kategori);
  const descPrefix = `Lirik & partitur lagu misa ${lagu.judul} (${nomorLagu}) kategori ${lagu.kategori}: `;
  const maxPreviewLen = Math.max(32, 154 - descPrefix.length);
  const lirikPreview = extractPreview(lagu.lirik, maxPreviewLen);
  const description = lirikPreview
    ? `${descPrefix}${lirikPreview}`
    : `Partitur dan informasi lagu misa ${lagu.judul} (${nomorLagu}) untuk bagian ${lagu.kategori} dalam perayaan Ekaristi Katolik di koleksi KMK ITERA.`;

  const keywords = generateKeywords([
    lagu.judul,
    nomorLagu,
    lagu.kategori,
    "lagu misa",
    "liturgi katolik",
    "lirik lagu gereja",
    "partitur misa",
    "caecilia choir",
  ]);

  return {
    title,
    description,
    keywords,
    openGraph: {
      title: `${title} | KMK ITERA`,
      description,
      url: `https://kmk.ukm.itera.ac.id/lagu-misa/${id}/`,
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
      canonical: `https://kmk.ukm.itera.ac.id/lagu-misa/${id}/`,
    },
  };
}

export default async function LaguDetailPage({ params }) {
  const { id } = await params;
  const lagu = await getLaguData(id);

  if (!lagu) {
    notFound();
  }

  const nomorLagu = formatLaguNumber(lagu.tipe, lagu.nomorLagu);

  const songSchema = {
    "@context": "https://schema.org",
    "@type": "MusicComposition",
    "@id": `https://kmk.ukm.itera.ac.id/lagu-misa/${id}/#song`,
    name: lagu.judul,
    description: `Lagu misa ${lagu.judul} (${nomorLagu}) dalam kategori ${lagu.kategori} untuk perayaan liturgi Katolik.`,
    composer: {
      "@type": "Organization",
      name: "Gereja Katolik",
    },
    ...(lagu.lirik
      ? {
          lyrics: {
            "@type": "CreativeWork",
            text: lagu.lirik,
            inLanguage: "id",
          },
        }
      : {}),
    genre: ["Liturgical Music", "Sacred Music", "Catholic Hymn"],
    inLanguage: "id-ID",
    isPartOf: {
      "@type": "MusicAlbum",
      name: "Kumpulan Lagu Misa KMK St. Thomas Aquinas ITERA",
      albumProductionType: "https://schema.org/StudioAlbum",
    },
    publisher: {
      "@id": "https://kmk.ukm.itera.ac.id/#organization",
    },
    about: {
      "@type": "Thing",
      name: lagu.kategori,
      description: `Lagu untuk bagian ${lagu.kategori} dalam perayaan misa Katolik`,
    },
    ...(lagu.lastModifiedISO ? { dateModified: lagu.lastModifiedISO } : {}),
    image:
      lagu.sheetMusicUrl || "https://kmk.ukm.itera.ac.id/opengraph-image.png",
    url: `https://kmk.ukm.itera.ac.id/lagu-misa/${id}/`,
  };

  const breadcrumbItems = createBreadcrumbs(`/lagu-misa/${id}`, {
    "lagu-misa": "Lagu Misa",
    [id]: lagu.judul,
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

    return snapshot.docs.map((d) => ({
      id: d.id,
    }));
  } catch (error) {
    console.error("Error generating static params:", error);
    return [];
  }
}

export const runtime = "nodejs";
export const dynamic = "force-static";
export const revalidate = 3600;
