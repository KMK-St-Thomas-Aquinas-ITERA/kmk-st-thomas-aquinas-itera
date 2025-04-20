const fs = require("fs");
const xlsx = require("xlsx");
const path = require("path");
const admin = require("firebase-admin");
require("dotenv").config();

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

const dbAdmin = getFirebaseAdmin().firestore();

function formatLirik(lirik) {
  if (!lirik) return "";
  const formattedLirik = String(lirik).replace(/\r\n/g, "\n");
  return formattedLirik;
}

function generateLirikPreview(lirik, lines = 2) {
  if (!lirik) return "";

  const allLines = lirik.split("\n");
  const preview = allLines.slice(0, lines).join("\n");

  return preview + (allLines.length > lines ? "..." : "");
}

async function importExcelToFirebase(excelFilePath) {
  try {
    console.log(`Membaca file Excel: ${excelFilePath}`);

    const workbook = xlsx.readFile(excelFilePath);
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];

    const data = xlsx.utils.sheet_to_json(worksheet);
    console.log(`Ditemukan ${data.length} lagu untuk diimpor.`);

    const batchSize = 500;
    let batch = dbAdmin.batch();
    let operationCount = 0;
    let importedCount = 0;

    for (const row of data) {
      if (!row.nomorLagu) {
        console.warn(`Melewatkan baris tanpa nomor lagu:`, row);
        continue;
      }

      const formattedLirik = formatLirik(row.lirik || "");
      const laguData = {
        id: String(row.id) || String(importedCount + 1),
        nomorLagu: String(row.nomorLagu).trim(),
        judul: row.judul || "Tanpa Judul",
        kategori: row.kategori || "Lainnya",
        lirik: formattedLirik,
        lirikPreview: row.lirikPreview || generateLirikPreview(formattedLirik),
        updatedAt: new Date().toISOString(),
      };

      const docRef = dbAdmin
        .collection("lagu-misa")
        .doc(String(laguData.nomorLagu));
      batch.set(docRef, laguData);

      operationCount++;
      importedCount++;

      if (operationCount >= batchSize) {
        console.log(
          `Committing batch ${Math.ceil(importedCount / batchSize)}...`
        );
        await batch.commit();
        batch = dbAdmin.batch();
        operationCount = 0;
      }
    }

    if (operationCount > 0) {
      console.log(`Committing final batch...`);
      await batch.commit();
    }

    console.log(
      `Import selesai! ${importedCount} lagu berhasil diimpor ke Firebase.`
    );
  } catch (error) {
    console.error("Error selama import data:", error);
  } finally {
    process.exit(0);
  }
}

const excelFilePath = process.argv[2];

if (!excelFilePath) {
  console.error("Error: Harap berikan path ke file Excel.");
  console.log("Penggunaan: node importExcelToFirebase.js <path/ke/file.xlsx>");
  process.exit(1);
}

if (!fs.existsSync(excelFilePath)) {
  console.error(`Error: File Excel tidak ditemukan di ${excelFilePath}`);
  process.exit(1);
}

importExcelToFirebase(excelFilePath);
