import { NextResponse } from "next/server";
import { dbAdmin } from "@/config/firebaseAdmin";

export async function GET(request, context) {
  try {
    // Await the params object before accessing its properties
    const params = await context.params;
    const tahunParam = params.tahun;
    const bulanParam = params.bulan; 
    const hariParam = params.hari;

    // Konversi parameter string menjadi angka integer
    const year = parseInt(tahunParam, 10);
    const month = parseInt(bulanParam, 10);
    const day = parseInt(hariParam, 10);

    // Get month name and capitalize first letter
    const namaBulan = new Date(year, month - 1).toLocaleString('id-ID', { month: 'long' });
    const capitalizedNamaBulan = namaBulan.charAt(0).toUpperCase() + namaBulan.slice(1);

    console.log('Fetching data for:', { tahun: tahunParam, bulan: bulanParam, hari: hariParam, capitalizedNamaBulan });

    // Get document from Firestore
    const docRef = dbAdmin
      .collection("renungan")
      .doc(tahunParam)
      .collection(capitalizedNamaBulan)
      .doc(hariParam);

    const docSnap = await docRef.get();

    if (docSnap.exists) {
      return NextResponse.json(docSnap.data());
    } else {
      console.log('Tidak ada data renungan untuk tanggal ini di Firestore.');
      return new NextResponse(null, { status: 404 });
    }

  } catch (error) {
    console.error('Error fetching renungan:', error);
    return new NextResponse(null, { status: 500 });
  }
}