// scripts/migrateLaguToFirebase.js
import { db } from '../config/firebase';
import { collection, addDoc, writeBatch, doc } from 'firebase/firestore';
import { allLagu, categories } from '../lib/laguMisaData';

async function migrateLaguMisaData() {
  try {
    console.log('Memulai migrasi data lagu misa ke Firestore...');
    
    // Menggunakan batch untuk menulis banyak dokumen sekaligus
    const batch = writeBatch(db);
    
    // Referensi koleksi lagu
    const laguCollectionRef = collection(db, 'laguMisa');
    
    // Tambahkan setiap lagu ke batch
    allLagu.forEach((lagu) => {
      const docRef = doc(laguCollectionRef);
      batch.set(docRef, {
        ...lagu,
        createdAt: new Date(),
        updatedAt: new Date()
      });
    });
    
    // Commit batch write
    await batch.commit();
    console.log(`Berhasil memigrasikan ${allLagu.length} lagu ke Firestore!`);
    
    // Simpan kategori sebagai dokumen dalam koleksi terpisah
    const categoryCollectionRef = collection(db, 'laguCategories');
    const categoryDoc = await addDoc(categoryCollectionRef, { 
      categories,
      createdAt: new Date()
    });
    
    console.log(`Kategori lagu berhasil disimpan dengan ID: ${categoryDoc.id}`);
    console.log('Migrasi data selesai!');
    
  } catch (error) {
    console.error('Error dalam migrasi data:', error);
  }
}

// Jalankan migrasi
migrateLaguMisaData();

// Untuk menjalankan script ini:
// 1. Buat file baru di folder scripts
// 2. Pastikan konfigurasi Firebase sudah benar
// 3. Jalankan dengan: node -r esm scripts/migrateLaguToFirebase.js