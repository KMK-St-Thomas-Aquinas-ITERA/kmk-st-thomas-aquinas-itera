import { NextResponse } from "next/server";
import * as cheerio from "cheerio";
import { dbAdmin } from "@/config/firebaseAdmin";
import { handleCorsPreflight, withCors } from "@/lib/cors";

export async function OPTIONS(request) {
  return handleCorsPreflight(request, "GET, OPTIONS");
}

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const tahunParam = parseInt(searchParams.get("tahun") || "", 10);
    const tahun =
      !isNaN(tahunParam) && tahunParam >= 2020 && tahunParam <= 2100
        ? tahunParam
        : new Date().getFullYear();

    const hasilScraping = [];

    for (let bulan = 1; bulan <= 12; bulan++) {
      const dataPerBulan = await scrapeDataBulan(bulan, tahun);
      hasilScraping.push(...dataPerBulan);
    }

    await simpanKeFirestore(hasilScraping);

    return withCors(
      NextResponse.json({
        success: true,
        inserted: hasilScraping.length,
        tahun: tahun,
      }),
      request,
      "GET, OPTIONS"
    );
  } catch (error) {
    console.error("Error dalam GET /api/liturgiData:", error);
    return withCors(
      NextResponse.json(
        {
          success: false,
          message: "Terjadi kesalahan saat memperbarui kalender liturgi",
          error: error.message,
        },
        { status: 500 }
      ),
      request,
      "GET, OPTIONS"
    );
  }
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
      const hari = tanggal.split(" ")[0];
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
  const dataPerBulan = {};
  
  dataKalender.forEach(item => {
    const bulan = item.metadata.bulan;
    if (!dataPerBulan[bulan]) {
      dataPerBulan[bulan] = [];
    }
    dataPerBulan[bulan].push(item);
  });
  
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