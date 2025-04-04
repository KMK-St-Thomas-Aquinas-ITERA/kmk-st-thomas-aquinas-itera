import { NextResponse } from "next/server";
import * as cheerio from "cheerio";
import { dbAdmin } from "@/config/firebaseAdmin";

export async function GET() {
  const tahun = 2025;
  const hasilScraping = [];
  
  // Scrape data untuk setiap bulan
  for (let bulan = 1; bulan <= 12; bulan++) {
    const dataPerBulan = await scrapeDataBulan(bulan, tahun);
    hasilScraping.push(...dataPerBulan);
  }

  // Simpan ke Firestore
  await simpanKeFirestore(hasilScraping);

  return NextResponse.json({ 
    success: true, 
    inserted: hasilScraping.length,
    tahun: tahun
  });
}

async function scrapeDataBulan(bulan, tahun) {
  const url = `https://www.imankatolik.or.id/kalender.php?b=${bulan}&t=${tahun}`;
  
  const res = await fetch(url, {
    headers: {
      "User-Agent": "Mozilla/5.0",
      Accept: "text/html",
    },
  });

  const html = await res.text();
  const $ = cheerio.load(html);

  const daysWithData = [];

  $(".k_tbl_td").each((_, el) => {
    const tanggal = $(el).find(".k_tgl").text().trim();
    const perayaan = $(el).find(".k_perayaan").text().trim();
    const bacaan = $(el)
      .find(".k_alkitab")
      .text()
      .trim()
      .replace(/\s+/g, " ")
      .split(";")
      .map((b) => b.trim())
      .filter(Boolean);
    const warna = $(el).find(".k_pakaian").text().trim();

    if (tanggal && perayaan) {
      // Extract day from tanggal (format: "1 Senin" -> "1")
      const hari = tanggal.split(" ")[0];
      
      // Create padded values for better sorting
      const bulanPadded = bulan.toString().padStart(2, '0');
      const hariPadded = hari.toString().padStart(2, '0');
      
      daysWithData.push({ 
        tanggal, 
        perayaan, 
        bacaan, 
        warna,
        metadata: {
          hari: parseInt(hari),
          bulan: bulan,
          tahun: tahun,
          tanggalLengkap: `${tahun}-${bulanPadded}-${hariPadded}`,
          namaBulan: getNamaBulan(bulan)
        }
      });
    }
  });

  return daysWithData;
}

function getNamaBulan(bulan) {
  const namaBulan = [
    "Januari", "Februari", "Maret", "April", 
    "Mei", "Juni", "Juli", "Agustus", 
    "September", "Oktober", "November", "Desember"
  ];
  return namaBulan[bulan - 1];
}

async function simpanKeFirestore(dataKalender) {
  const batch = dbAdmin.batch();
  
  // Grup data berdasarkan bulan
  const dataPerBulan = {};
  
  dataKalender.forEach(item => {
    const bulan = item.metadata.bulan;
    if (!dataPerBulan[bulan]) {
      dataPerBulan[bulan] = [];
    }
    dataPerBulan[bulan].push(item);
  });
  
  // Simpan data ke struktur: kalender/bulan/tanggal
  Object.entries(dataPerBulan).forEach(([bulan, items]) => {
    const namaBulan = getNamaBulan(parseInt(bulan));
    
    items.forEach(item => {
      const hari = item.metadata.hari;
      const docRef = dbAdmin
        .collection("kalender")
        .doc(namaBulan)
        .collection("hari")
        .doc(hari.toString());
      
      batch.set(docRef, item);
    });
  });

  await batch.commit();
}