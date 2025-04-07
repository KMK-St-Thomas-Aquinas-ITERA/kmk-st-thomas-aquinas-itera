// scripts/migrateLaguToFirebase.js
import { dbAdmin } from "../../config/firebaseAdmin";
import { collection, doc, setDoc, writeBatch } from "firebase/firestore";
import { allLagu, categories } from "../../lib/laguMisaData";

/**
 * Fungsi untuk migrasi data lagu ke Firestore
 */
const migrateLaguToFirebase = async () => {
  try {
    console.log("Memulai migrasi data lagu ke Firebase...");
    const batch = writeBatch(dbAdmin);
    const laguCollection = collection(dbAdmin, "laguMisa");

    // Migrasi data lagu
    for (const lagu of allLagu) {
      const laguRef = doc(laguCollection, lagu.id);
      batch.set(laguRef, lagu);
      console.log(`Menambahkan lagu: ${lagu.judul}`);
    }

    // Menyimpan dokumen khusus untuk kategori
    const configRef = doc(dbAdmin, "config", "categories");
    batch.set(configRef, { categories });

    // Komit batch
    await batch.commit();
    console.log("Migrasi data lagu berhasil!");
  } catch (error) {
    console.error("Error selama migrasi data:", error);
  }
};

// Jalankan migrasi
migrateLaguToFirebase();

// Untuk menjalankan script: node -r esm scripts/migrateLaguToFirebase.js
// Pastikan Anda menginstal esm: npm install esm