import { NextResponse } from "next/server";
import { dbAdmin } from "@/config/firebaseAdmin";
import { handleCorsPreflight, withCors } from "@/lib/cors";

export async function OPTIONS(request) {
  return handleCorsPreflight(request, "GET, OPTIONS");
}

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const tanggalParam = searchParams.get("tanggal");

    let tanggalString;
    if (tanggalParam) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(tanggalParam)) {
        return withCors(
          NextResponse.json(
            {
              success: false,
              message: "Format tanggal tidak valid (gunakan YYYY-MM-DD)",
            },
            { status: 400 }
          ),
          request,
          "GET, OPTIONS"
        );
      }
      tanggalString = tanggalParam;
    } else {
      const nowWib = new Date(
        new Date().toLocaleString("en-US", { timeZone: "Asia/Jakarta" })
      );
      nowWib.setDate(nowWib.getDate() - 1);
      const tahun = nowWib.getFullYear();
      const bulan = nowWib.getMonth() + 1;
      const hari = nowWib.getDate();
      tanggalString = `${tahun}-${bulan.toString().padStart(2, "0")}-${hari
        .toString()
        .padStart(2, "0")}`;
    }

    console.log(
      `Mengambil renungan dari Firestore untuk tanggal: ${tanggalString}`
    );

    const docRef = dbAdmin.collection("renungan").doc(tanggalString);
    const doc = await docRef.get();

    if (!doc.exists) {
      return withCors(
        NextResponse.json(
          {
            success: false,
            message: "Data renungan tidak ditemukan untuk tanggal ini",
            tanggal: tanggalString,
          },
          { status: 404 }
        ),
        request,
        "GET, OPTIONS"
      );
    }

    const data = doc.data();

    return withCors(
      NextResponse.json({
        success: true,
        data: data,
        tanggal: tanggalString,
      }),
      request,
      "GET, OPTIONS"
    );
  } catch (error) {
    console.error("Error dalam GET /api/getRenungan:", error);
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
