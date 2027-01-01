import { collection, getDocs, limit, query } from "firebase/firestore";
import { db } from "@/config/firebase";
import {
  normalizeTitleCase,
  serializeFirestoreDoc,
} from "@/lib/utils/seoHelpers";
import LaguMisaClient from "./LaguMisaClient";

const BASE_URL = "https://kmk.ukm.itera.ac.id";

async function getInitialLaguMisa() {
  try {
    const q = query(collection(db, "lagu-misa"), limit(1000));
    const snap = await getDocs(q);
    const items = snap.docs.map((d) => {
      const raw = d.data();
      return serializeFirestoreDoc({
        id: d.id,
        ...raw,
        judul: normalizeTitleCase(raw.judul || ""),
      });
    });

    items.sort((a, b) => {
      const tA = a.tipe || "";
      const tB = b.tipe || "";
      if (tA !== tB) return tA.localeCompare(tB);
      return (parseInt(a.nomorLagu) || 0) - (parseInt(b.nomorLagu) || 0);
    });

    return items;
  } catch (err) {
    console.warn("[lagu-misa/getInitialLaguMisa]", err.message);
    return [];
  }
}

export default async function LaguMisaPage() {
  const initialLaguMisa = await getInitialLaguMisa();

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
        name: "Lagu Misa",
        item: `${BASE_URL}/lagu-misa/`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <LaguMisaClient initialLaguMisa={initialLaguMisa} />
    </>
  );
}
