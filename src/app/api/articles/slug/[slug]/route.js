import { NextResponse } from "next/server";
import { dbAdmin } from "@/config/firebaseAdmin";

// ═══════════════════════════════════════════
// GET /api/articles/slug/[slug]
// ═══════════════════════════════════════════
export async function GET(request, { params }) {
  try {
    const { slug } = params;

    if (!slug) {
      return NextResponse.json(
        {
          success: false,
          error: "Slug artikel tidak ditemukan",
          code: "MISSING_SLUG",
        },
        { status: 400 }
      );
    }

    // Query Firestore untuk mencari artikel dengan slug yang cocok
    const querySnapshot = await dbAdmin
      .collection("articles")
      .where("slug", "==", slug)
      .limit(1)
      .get();

    // Cek apakah artikel ditemukan
    if (querySnapshot.empty) {
      return NextResponse.json(
        {
          success: false,
          error: "Artikel tidak ditemukan",
          code: "NOT_FOUND",
        },
        { status: 404 }
      );
    }

    // Ambil document pertama (seharusnya hanya ada 1 karena slug unique)
    const doc = querySnapshot.docs[0];
    const article = {
      id: doc.id,
      ...doc.data(),
    };

    return NextResponse.json(
      {
        success: true,
        data: article,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error fetching article by slug:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Gagal mengambil data artikel",
        code: "FETCH_ERROR",
        details: error.message,
      },
      { status: 500 }
    );
  }
}
