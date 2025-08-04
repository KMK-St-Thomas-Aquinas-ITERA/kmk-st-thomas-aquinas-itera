import { NextResponse } from "next/server";
import { dbAdmin } from "@/config/firebaseAdmin";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const tanggalParam = searchParams.get("tanggal");

    let tanggalString;
    if (tanggalParam) {
      tanggalString = tanggalParam;
    } else {
      const today = new Date();
      const tahun = today.getFullYear();
      const bulan = today.getMonth() + 1;
      const hari = today.getDate() - 1;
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
      return NextResponse.json(
        {
          success: false,
          message: "Data renungan tidak ditemukan untuk tanggal ini",
          tanggal: tanggalString,
        },
        { status: 404 }
      );
    }

    const data = doc.data();

    return NextResponse.json({
      success: true,
      data: data,
      tanggal: tanggalString,
    });
  } catch (error) {
    console.error("Error dalam GET /api/getRenungan:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Terjadi kesalahan saat mengambil data renungan",
        error: error.message,
      },
      { status: 500 }
    );
  }
}
