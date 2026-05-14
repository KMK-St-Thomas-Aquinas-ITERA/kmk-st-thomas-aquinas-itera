import { NextResponse } from "next/server";
import { dbAdmin } from "@/config/firebaseAdmin";
import { z } from "zod";
import { verifyToken } from "@/lib/verifyAuth";

// ═══════════════════════════════════════════
// VALIDATION SCHEMA (sama dengan route.js utama)
// ═══════════════════════════════════════════
const ArticlePayloadSchema = z.object({
  title: z.string().min(1, "Judul tidak boleh kosong"),
  content: z.string().min(1, "Konten tidak boleh kosong"),
  author: z.string().optional().default(""),
  date: z.string().optional().default(""),
  tags: z.array(z.string()).optional().default([]),
  imageUrl: z.string().url().nullable().optional().default(null),
});

// ═══════════════════════════════════════════
// GET /api/articles/[id]
// ═══════════════════════════════════════════
export async function GET(request, { params }) {
  try {
    const { id } = params;

    if (!id) {
      return NextResponse.json(
        {
          success: false,
          error: "ID artikel tidak ditemukan",
          code: "MISSING_ID",
        },
        { status: 400 }
      );
    }

    // Ambil document dari Firestore
    const docRef = dbAdmin.collection("articles").doc(id);
    const doc = await docRef.get();

    if (!doc.exists) {
      return NextResponse.json(
        {
          success: false,
          error: "Artikel tidak ditemukan",
          code: "NOT_FOUND",
        },
        { status: 404 }
      );
    }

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
    console.error("Error fetching article:", error);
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

// ═══════════════════════════════════════════
// PUT /api/articles/[id]
// ═══════════════════════════════════════════
export async function PUT(request, { params }) {
  try {
    // Verifikasi token terlebih dahulu
    try {
      await verifyToken(request);
    } catch (authError) {
      return NextResponse.json(
        {
          success: false,
          error: authError.message,
          code: authError.code || "UNAUTHORIZED",
        },
        { status: 401 }
      );
    }

    const { id } = params;

    if (!id) {
      return NextResponse.json(
        {
          success: false,
          error: "ID artikel tidak ditemukan",
          code: "MISSING_ID",
        },
        { status: 400 }
      );
    }

    // Parse request body
    const body = await request.json();

    // Validasi menggunakan Zod
    const validationResult = ArticlePayloadSchema.safeParse(body);

    if (!validationResult.success) {
      const errors = validationResult.error.errors.map((err) => ({
        field: err.path.join("."),
        message: err.message,
      }));

      return NextResponse.json(
        {
          success: false,
          error: "Validasi gagal",
          code: "VALIDATION_ERROR",
          details: errors,
        },
        { status: 400 }
      );
    }

    const validatedData = validationResult.data;

    // Cek apakah document exists
    const docRef = dbAdmin.collection("articles").doc(id);
    const doc = await docRef.get();

    if (!doc.exists) {
      return NextResponse.json(
        {
          success: false,
          error: "Artikel tidak ditemukan",
          code: "NOT_FOUND",
        },
        { status: 404 }
      );
    }

    // PENTING: Jangan ubah slug meskipun title berubah
    // Ini untuk menjaga URL SEO tetap stabil
    const existingData = doc.data();

    // Update data
    const now = new Date().toISOString();
    const updateData = {
      ...validatedData,
      slug: existingData.slug, // Preserve slug lama
      updatedAt: now,
      // createdAt tidak perlu di-set karena sudah ada
    };

    await docRef.update(updateData);

    // Ambil data yang sudah diupdate
    const updatedDoc = await docRef.get();
    const updatedArticle = {
      id: updatedDoc.id,
      ...updatedDoc.data(),
    };

    return NextResponse.json(
      {
        success: true,
        data: updatedArticle,
        message: "Artikel berhasil diupdate",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error updating article:", error);

    // Handle JSON parse error
    if (error instanceof SyntaxError) {
      return NextResponse.json(
        {
          success: false,
          error: "Request body tidak valid (bukan JSON)",
          code: "INVALID_JSON",
        },
        { status: 400 }
      );
    }

    return NextResponse.json(
      {
        success: false,
        error: "Gagal mengupdate artikel",
        code: "UPDATE_ERROR",
        details: error.message,
      },
      { status: 500 }
    );
  }
}

// ═══════════════════════════════════════════
// DELETE /api/articles/[id]
// ═══════════════════════════════════════════
export async function DELETE(request, { params }) {
  try {
    // Verifikasi token terlebih dahulu
    try {
      await verifyToken(request);
    } catch (authError) {
      return NextResponse.json(
        {
          success: false,
          error: authError.message,
          code: authError.code || "UNAUTHORIZED",
        },
        { status: 401 }
      );
    }

    const { id } = params;

    if (!id) {
      return NextResponse.json(
        {
          success: false,
          error: "ID artikel tidak ditemukan",
          code: "MISSING_ID",
        },
        { status: 400 }
      );
    }

    // Cek apakah document exists
    const docRef = dbAdmin.collection("articles").doc(id);
    const doc = await docRef.get();

    if (!doc.exists) {
      return NextResponse.json(
        {
          success: false,
          error: "Artikel tidak ditemukan",
          code: "NOT_FOUND",
        },
        { status: 404 }
      );
    }

    // Hapus document
    await docRef.delete();

    return NextResponse.json(
      {
        success: true,
        message: "Artikel berhasil dihapus",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error deleting article:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Gagal menghapus artikel",
        code: "DELETE_ERROR",
        details: error.message,
      },
      { status: 500 }
    );
  }
}
