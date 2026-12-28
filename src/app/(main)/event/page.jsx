import { collection, getDocs, limit, query } from "firebase/firestore";
import { db } from "@/config/firebase";
import { serializeFirestoreDoc } from "@/lib/utils/seoHelpers";
import EventListClient from "./EventListClient";

const BASE_URL = "https://kmk.ukm.itera.ac.id";

async function getInitialEvents() {
  try {
    const q = query(collection(db, "events"), limit(500));
    const snap = await getDocs(q);
    return snap.docs.map((d) =>
      serializeFirestoreDoc({
        id: d.id,
        ...d.data(),
      })
    );
  } catch (err) {
    console.warn("[event/getInitialEvents]", err.message);
    return [];
  }
}

export default async function EventPage() {
  const initialEvents = await getInitialEvents();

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
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <EventListClient initialEvents={initialEvents} />
    </>
  );
}
