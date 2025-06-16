import { getDocs, collection } from "firebase/firestore";
import { db } from "@/config/firebase";

const URL = "https://kmk-st-thomas-aquinas-itera.vercel.app";

// Fungsi helper untuk memproses tanggal dengan aman
const getSafeLastModified = (data) => {
  const dateValue = data.updatedAt || data.createdAt;
  if (!dateValue) return new Date().toISOString();
  if (typeof dateValue.toDate === "function") {
    return dateValue.toDate().toISOString();
  }
  try {
    const d = new Date(dateValue);
    if (!isNaN(d.getTime())) return d.toISOString();
  } catch (e) {}
  return new Date().toISOString();
};

export default async function sitemap() {
  // 1. Halaman Statis
  const staticRoutes = [
    {
      url: URL,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${URL}/profil`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${URL}/event`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${URL}/lagu-misa`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${URL}/jadwal-misa`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${URL}/kumpulan-doa`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${URL}/login`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.1,
    },
  ];

  // 2. Halaman Dinamis: Lagu Misa
  try {
    const laguMisaSnapshot = await getDocs(collection(db, "lagu-misa"));
    const laguMisaUrls = laguMisaSnapshot.docs
      .filter((doc) => doc.id) // Hanya sertakan jika dokumen punya ID
      .map((doc) => ({
        url: `${URL}/lagu-misa/${doc.id}`,
        lastModified: getSafeLastModified(doc.data()),
        changeFrequency: "monthly",
        priority: 0.7,
      }));
    // 3. Halaman Dinamis: Berita/Artikel
    const articlesSnapshot = await getDocs(collection(db, "articles"));
    const articleUrls = articlesSnapshot.docs
      .filter((doc) => doc.data().slug) // Hanya sertakan jika artikel punya 'slug'
      .map((doc) => ({
        url: `${URL}/berita/${doc.data().slug}`,
        lastModified: getSafeLastModified(doc.data()),
        changeFrequency: "weekly",
        priority: 0.9,
      }));
    // 4. Halaman Dinamis: Detail Event/Galeri
    const eventsSnapshot = await getDocs(collection(db, "events"));
    const eventUrls = eventsSnapshot.docs
      .filter((doc) => doc.id) // Hanya sertakan jika event punya ID
      .map((doc) => ({
        url: `${URL}/event/${doc.id}`,
        lastModified: getSafeLastModified(doc.data()),
        changeFrequency: "monthly",
        priority: 0.6,
      }));
    // Gabungkan semua URL
    return [...staticRoutes, ...laguMisaUrls, ...articleUrls, ...eventUrls];
  } catch (error) {
    console.error(
      "Gagal membuat sitemap, mengembalikan hanya halaman statis:",
      error
    );
    // Jika terjadi error saat mengambil data dari Firestore,
    // kembalikan hanya halaman statis agar proses build tidak gagal total.
    return staticRoutes;
  }
}
