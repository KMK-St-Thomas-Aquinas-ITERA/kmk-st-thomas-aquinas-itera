// src/scripts/migrateGallery.js

const admin = require("firebase-admin");
// Hanya impor galleryData
const { galleryData } = require("../lib/galleryData.js");
require("dotenv").config();

// Fungsi untuk inisialisasi Firebase Admin SDK (tetap sama)
function getFirebaseAdmin() {
  if (!admin.apps.length) {
    const base64 = process.env.FIREBASE_SERVICE_ACCOUNT_BASE64;
    if (!base64) {
      throw new Error("FIREBASE_SERVICE_ACCOUNT_BASE64 tidak diatur di .env");
    }
    const jsonString = Buffer.from(base64, "base64").toString("utf-8");
    const serviceAccount = JSON.parse(jsonString);

    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
    });
  }
  return admin;
}

const db = getFirebaseAdmin().firestore();

// Fungsi untuk memformat data agar sesuai dengan struktur di Firestore
const formatEventData = (item) => {
  return {
    title: item.title,
    category: item.category || "Lainnya", // Default jika tidak ada
    date: item.date,
    location: item.location || "ITERA",
    participants: item.participants || 0,
    description: item.description,
    imageUrl: item.image,
    createdAt: new Date(), // Tambahkan timestamp kapan data dibuat
  };
};

// Fungsi utama untuk migrasi
async function migrateGalleryData() {
  console.log("Memulai migrasi data dari galleryData.js...");

  const eventsToMigrate = galleryData;
  console.log(`Ditemukan ${eventsToMigrate.length} event untuk dimigrasi.`);

  const batch = db.batch();
  const eventsCollectionRef = db.collection("events");

  eventsToMigrate.forEach((item) => {
    const formattedData = formatEventData(item);
    // Buat referensi dokumen baru (Firestore akan generate ID unik)
    const docRef = eventsCollectionRef.doc();
    batch.set(docRef, formattedData);
  });

  try {
    await batch.commit();
    console.log(`Migrasi selesai! ${eventsToMigrate.length} event berhasil ditambahkan ke koleksi 'events' di Firestore.`);
  } catch (error) {
    console.error("Error saat melakukan migrasi:", error);
  }
}

// Jalankan fungsi migrasi
migrateGalleryData().then(() => {
    console.log("Skrip migrasi selesai.");
    process.exit(0);
}).catch(err => {
    console.error(err);
    process.exit(1);
});