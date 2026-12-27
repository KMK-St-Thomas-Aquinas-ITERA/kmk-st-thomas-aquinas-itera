import { collection, doc, getDoc, getDocs, limit, query } from "firebase/firestore";
import { db } from "@/config/firebase";
import { extractPreview, generateKeywords } from "@/lib/utils/seoHelpers";
import EventDetailClient from "./EventDetailClient";

const BASE_URL = "https://kmk.ukm.itera.ac.id";

function serializeFirestoreDoc(obj) {
  if (!obj || typeof obj !== "object") return obj;
  const out = {};
  for (const [k, v] of Object.entries(obj)) {
    if (v && typeof v.toDate === "function") {
      out[k] = v.toDate().toISOString();
    } else if (v && typeof v === "object" && "seconds" in v && "nanoseconds" in v) {
      out[k] = new Date(v.seconds * 1000).toISOString();
    } else if (Array.isArray(v)) {
      out[k] = v.map(serializeFirestoreDoc);
    } else {
      out[k] = v;
    }
  }
  return out;
}

async function getEventData(id) {
  if (!id || id === "index") return null;
  try {
    const snap = await getDoc(doc(db, "events", id));
    if (snap.exists()) {
      return { id: snap.id, ...snap.data() };
    }
  } catch (error) {
    console.warn("[event/getEventData]", error.message);
  }
  return null;
}

export async function generateStaticParams() {
  try {
    const eventsQuery = query(collection(db, "events"), limit(500));
    const snapshot = await getDocs(eventsQuery);

    const params = snapshot.docs.map((d) => ({ id: String(d.id) }));
    return params.length > 0 ? params : [{ id: "index" }];
  } catch (error) {
    console.warn("[event/generateStaticParams] Fallback:", error.message);
    return [{ id: "index" }];
  }
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const event = await getEventData(id);

  if (!event) {
    return {
      title: "Detail Kegiatan",
      description:
        "Dokumentasi dan informasi kegiatan Keluarga Mahasiswa Katolik St. Thomas Aquinas ITERA.",
      alternates: {
        canonical: `${BASE_URL}/event/${id}/`,
      },
    };
  }

  const plainDesc = (event.description || "").replace(/<[^>]*>/g, " ");
  const description =
    extractPreview(plainDesc, 150) ||
    `Dokumentasi kegiatan ${event.title} oleh KMK St. Thomas Aquinas ITERA.`;
  const imageUrl = event.imageUrl || "/opengraph-image.png";

  return {
    title: event.title,
    description,
    keywords: generateKeywords([
      event.title,
      event.category || "kegiatan KMK ITERA",
      "event mahasiswa Katolik ITERA",
    ]),
    alternates: {
      canonical: `${BASE_URL}/event/${id}/`,
    },
    openGraph: {
      title: `${event.title} | KMK ITERA`,
      description,
      url: `${BASE_URL}/event/${id}/`,
      type: "article",
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: event.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${event.title} | KMK ITERA`,
      description,
      images: [imageUrl],
    },
  };
}

export default async function DetailEventPage({ params }) {
  const { id } = await params;
  const event = await getEventData(id);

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
        name: "Kegiatan",
        item: `${BASE_URL}/event/`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: event?.title || "Detail Kegiatan",
        item: `${BASE_URL}/event/${id}/`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <EventDetailClient initialEvent={serializeFirestoreDoc(event)} />
    </>
  );
}
