import { NextResponse } from "next/server";
import * as cheerio from "cheerio";
import { dbAdmin } from "@/config/firebaseAdmin";
import { handleCorsPreflight, withCors } from "@/lib/cors";

export async function OPTIONS(request) {
  return handleCorsPreflight(request, "GET, OPTIONS");
}

export async function GET(request) {
  const authHeader = request.headers.get('authorization');

  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return withCors(
      new Response('Unauthorized', {
        status: 401,
      }),
      request,
      "GET, OPTIONS"
    );
  }
  
  try {
    const targetDate = new Date(
      new Date().toLocaleString("en-US", { timeZone: "Asia/Jakarta" })
    );
    targetDate.setDate(targetDate.getDate() - 1);
    const tahun = targetDate.getFullYear();
    const bulan = targetDate.getMonth() + 1;
    const hari = targetDate.getDate();

    console.log(`Mengambil renungan untuk tanggal: ${hari}/${bulan}/${tahun}`);
    const dataRenungan = await scrapeRenunganHariIni(tahun, bulan, hari);

    if (!dataRenungan) {
      return withCors(
        NextResponse.json(
          {
            success: false,
            message: "Tidak dapat mengambil data renungan untuk hari ini",
          },
          { status: 404 }
        ),
        request,
        "GET, OPTIONS"
      );
    }

    await simpanKeFirestore(dataRenungan, tahun, bulan, hari);

    return withCors(
      NextResponse.json({
        success: true,
        data: dataRenungan,
        tanggal: `${tahun}-${bulan.toString().padStart(2, "0")}-${hari
          .toString()
          .padStart(2, "0")}`,
      }),
      request,
      "GET, OPTIONS"
    );
  } catch (error) {
    console.error("Error dalam GET /api/renunganData:", error);
    return withCors(
      NextResponse.json(
        {
          success: false,
          message: "Terjadi kesalahan saat mengambil data renungan",
          error: error.message,
        },
        { status: 500 }
      ),
      request,
      "GET, OPTIONS"
    );
  }
}

async function scrapeRenunganHariIni(tahun, bulan, hari) {
  try {
    const tanggalFormatted = `${tahun}${bulan.toString().padStart(2, "0")}${hari
      .toString()
      .padStart(2, "0")}`;
    const url = `https://www.renunganpkarmcse.com/m.php?p=p${tanggalFormatted}`;

    console.log(`Mengambil data dari URL: ${url}`);

    const response = await fetch(url, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36",
        Accept:
          "text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8",
        "Accept-Language": "id-ID,id;q=0.9,en;q=0.8",
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const html = await response.text();
    const $ = cheerio.load(html);

    const judulElement = $(".fonjudul");
    const ayatPembukaElement = $(".fonquote");
    const isiRenunganElement = $(".fonisi");

    let judul = judulElement.text().trim();
    let ayatPembuka = ayatPembukaElement.text().trim();
    let isiRenunganFullText = isiRenunganElement.text().trim();
    let isiRenungan = "";

    const sumberRegex = /Sumber:([\s\S]*)$/i;
    const match = isiRenunganFullText.match(sumberRegex);

    if (match) {
      isiRenungan = isiRenunganFullText.replace(match[0], "").trim();
    } else {
      isiRenungan = isiRenunganFullText;
    }

    if (!judul && !ayatPembuka && !isiRenungan) {
      console.log("Tidak ada data yang ditemukan di halaman");
      return null;
    }

    return {
      judul: judul || "Judul tidak ditemukan",
      ayatPembuka: ayatPembuka || "Ayat pembuka tidak ditemukan",
      isiRenungan: isiRenungan || "Isi renungan tidak ditemukan",
    };
  } catch (error) {
    console.error(
      `Gagal scraping renungan untuk ${tahun}-${bulan}-${hari}:`,
      error.message
    );
    return null;
  }
}

async function simpanKeFirestore(dataRenungan, tahun, bulan, hari) {
  try {
    const tanggalString = `${tahun}-${bulan.toString().padStart(2, "0")}-${hari
      .toString()
      .padStart(2, "0")}`;
    const docRef = dbAdmin.collection("renungan").doc(tanggalString);

    await docRef.set(dataRenungan);

    console.log(`Data renungan berhasil disimpan untuk ${tanggalString}`);
  } catch (error) {
    console.error("Error menyimpan ke Firestore:", error);
    throw error;
  }
}
