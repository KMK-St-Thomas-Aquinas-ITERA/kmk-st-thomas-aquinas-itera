// src/app/sitemap.js

import { getDocs, collection } from "firebase/firestore";
import { db } from "@/config/firebase";

// URL dasar website Anda. Pastikan ini sesuai dengan domain utama Anda.
const URL = "https://kmk-st-thomas-aquinas-itera.vercel.app";

export default async function sitemap() {
  // 1. Halaman Statis
  // Daftarkan semua halaman utama yang tidak dinamis.
  // Beri prioritas tertinggi pada halaman utama.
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
  // Ambil semua dokumen dari koleksi 'lagu-misa'
  const laguMisaSnapshot = await getDocs(collection(db, "lagu-misa"));
  const laguMisaUrls = laguMisaSnapshot.docs.map((doc) => {
    const data = doc.data();
    // Gunakan tanggal update jika ada, jika tidak gunakan tanggal dibuat, jika tidak ada juga gunakan tanggal hari ini
    const lastModified =
      data.updatedAt || data.createdAt?.toDate() || new Date();
    return {
      url: `${URL}/lagu-misa/${doc.id}`,
      lastModified: new Date(lastModified).toISOString(),
      changeFrequency: "monthly",
      priority: 0.7,
    };
  });

  // 3. Halaman Dinamis: Berita/Artikel
  // Ambil semua dokumen dari koleksi 'articles'
  const articlesSnapshot = await getDocs(collection(db, "articles"));
  const articleUrls = articlesSnapshot.docs.map((doc) => {
    const data = doc.data();
    const lastModified =
      data.updatedAt || data.createdAt?.toDate() || new Date();
    return {
      url: `${URL}/berita/${data.slug}`, // Pastikan link menggunakan 'slug'
      lastModified: new Date(lastModified).toISOString(),
      changeFrequency: "weekly",
      priority: 0.9, // Beri prioritas tinggi karena kontennya sering baru
    };
  });

  // 4. Halaman Dinamis: Detail Event/Galeri
  // Ambil semua dokumen dari koleksi 'events'
  const eventsSnapshot = await getDocs(collection(db, "events"));
  const eventUrls = eventsSnapshot.docs.map((doc) => {
    const data = doc.data();
    const lastModified =
      data.updatedAt || data.createdAt?.toDate() || new Date();
    return {
      url: `${URL}/event/${doc.id}`,
      lastModified: new Date(lastModified).toISOString(),
      changeFrequency: "monthly",
      priority: 0.6,
    };
  });

  // Gabungkan semua URL menjadi satu array
  return [...staticRoutes, ...laguMisaUrls, ...articleUrls, ...eventUrls];
}
