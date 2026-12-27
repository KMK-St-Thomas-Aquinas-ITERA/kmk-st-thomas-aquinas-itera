import { collection, getDocs, limit, query } from "firebase/firestore";
import { db } from "@/config/firebase";
import BeritaDetailClient from "./BeritaDetailClient";

export async function generateStaticParams() {
  try {
    const articlesQuery = query(collection(db, "articles"), limit(200));
    const snapshot = await getDocs(articlesQuery);

    const params = snapshot.docs
      .map((doc) => {
        const data = doc.data();
        const slug = data.slug || doc.id;
        return slug ? { slug: String(slug) } : null;
      })
      .filter(Boolean);

    return params.length > 0 ? params : [{ slug: "index" }];
  } catch (error) {
    console.warn("[berita/generateStaticParams] Fallback:", error.message);
    return [{ slug: "index" }];
  }
}

export default function DetailBeritaPage() {
  return <BeritaDetailClient />;
}
