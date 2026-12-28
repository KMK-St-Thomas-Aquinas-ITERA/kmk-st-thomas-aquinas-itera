import { collection, getDocs, limit, orderBy, query } from "firebase/firestore";
import { db } from "@/config/firebase";
import { serializeFirestoreDoc } from "@/lib/utils/seoHelpers";
import KumpulanDoaClient from "./KumpulanDoaClient";

const BASE_URL = "https://kmk.ukm.itera.ac.id";

async function getInitialPrayers() {
  try {
    const q = query(
      collection(db, "prayers"),
      orderBy("createdAt", "desc"),
      limit(200)
    );
    const snap = await getDocs(q);
    return snap.docs
      .map((d) =>
        serializeFirestoreDoc({
          id: d.id,
          ...d.data(),
        })
      )
      .filter(
        (d) => typeof d.title === "string" && typeof d.content === "string"
      );
  } catch (err) {
    console.warn("[kumpulan-doa/getInitialPrayers]", err.message);
    return [];
  }
}

export default async function KumpulanDoaPage() {
  const initialPrayers = await getInitialPrayers();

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
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <KumpulanDoaClient initialPrayers={initialPrayers} />
    </>
  );
}
