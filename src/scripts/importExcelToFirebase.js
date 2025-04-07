// src/scripts/importExcelToFirebase.js
const fs = require('fs');
const xlsx = require('xlsx');
const path = require('path');
const admin = require('firebase-admin');
require('dotenv').config(); // Load environment variables from .env file

// Inisialisasi Firebase Admin secara manual (tidak mengimpor dari file yang ada)
function getFirebaseAdmin() {
  if (!admin.apps.length) {
    const base64 = process.env.FIREBASE_SERVICE_ACCOUNT_BASE64;
    
    if (!base64) {
      throw new Error("FIREBASE_SERVICE_ACCOUNT_BASE64 is not set");
    }
    
    const jsonString = Buffer.from(base64, "base64").toString("utf-8");
    const serviceAccount = JSON.parse(jsonString);
    
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
    });
  }
  
  return admin;
}

// Dapatkan instance Firestore
const dbAdmin = getFirebaseAdmin().firestore();

// Fungsi untuk memproses format lirik dengan benar
function formatLirik(lirik) {
  if (!lirik) return "";
  
  // Mengubah newline dalam Excel ke format yang sesuai
  // Excel menggunakan char(10) untuk baris baru
  const formattedLirik = String(lirik).replace(/\r\n/g, '\n');
  
  return formattedLirik;
}

// Fungsi untuk menghasilkan preview lirik
function generateLirikPreview(lirik, lines = 2) {
  if (!lirik) return "";
  
  const allLines = lirik.split('\n');
  const preview = allLines.slice(0, lines).join('\n');
  
  return preview + (allLines.length > lines ? '...' : '');
}

async function importExcelToFirebase(excelFilePath) {
  try {
    console.log(`Membaca file Excel: ${excelFilePath}`);
    
    // Baca file Excel
    const workbook = xlsx.readFile(excelFilePath);
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];
    
    // Konversi ke JSON
    const data = xlsx.utils.sheet_to_json(worksheet);
    
    console.log(`Ditemukan ${data.length} lagu untuk diimpor.`);
    
    // Batch write untuk optimasi performa
    const batchSize = 500; // Firestore memiliki batas 500 operasi per batch
    let batch = dbAdmin.batch();
    let operationCount = 0;
    let importedCount = 0;
    
    for (const row of data) {
      // Pastikan ada nomor lagu untuk dijadikan ID dokumen
      if (!row.nomorLagu) {
        console.warn(`Melewatkan baris tanpa nomor lagu:`, row);
        continue;
      }
      
      // Proses data
      const formattedLirik = formatLirik(row.lirik || "");
      
      const laguData = {
        id: row.id || String(importedCount + 1), // Gunakan ID dari Excel atau generate secara otomatis 
        nomorLagu: String(row.nomorLagu).trim(),
        judul: row.judul || "Tanpa Judul",
        kategori: row.kategori || "Lainnya",
        lirik: formattedLirik,
        // Gunakan lirikPreview dari Excel jika ada, jika tidak generate dari lirik
        lirikPreview: row.lirikPreview || generateLirikPreview(formattedLirik),
        updatedAt: new Date().toISOString()
      };
      
      // Tambahkan ke batch
      const docRef = dbAdmin.collection("lagu-misa").doc(String(laguData.nomorLagu));
      batch.set(docRef, laguData);
      
      operationCount++;
      importedCount++;
      
      // Jika mencapai batas batch, commit dan buat batch baru
      if (operationCount >= batchSize) {
        console.log(`Committing batch ${Math.ceil(importedCount / batchSize)}...`);
        await batch.commit();
        batch = dbAdmin.batch();
        operationCount = 0;
      }
    }
    
    // Commit batch terakhir jika ada operasi yang tersisa
    if (operationCount > 0) {
      console.log(`Committing final batch...`);
      await batch.commit();
    }
    
    console.log(`Import selesai! ${importedCount} lagu berhasil diimpor ke Firebase.`);
    
  } catch (error) {
    console.error("Error selama import data:", error);
  } finally {
    // Keluar dari proses setelah selesai
    process.exit(0);
  }
}

// Path file Excel - ganti dengan path ke file Excel Anda
const excelFilePath = process.argv[2];

if (!excelFilePath) {
  console.error('Error: Harap berikan path ke file Excel.');
  console.log('Penggunaan: node importExcelToFirebase.js <path/ke/file.xlsx>');
  process.exit(1);
}

// Periksa apakah file ada
if (!fs.existsSync(excelFilePath)) {
  console.error(`Error: File Excel tidak ditemukan di ${excelFilePath}`);
  process.exit(1);
}

// Jalankan proses import
importExcelToFirebase(excelFilePath);