import { NextResponse } from "next/server";
import { dbAdmin } from "@/config/firebaseAdmin";
import { z } from "zod";
import { verifyToken } from "@/lib/verifyAuth";

// ═══════════════════════════════════════════
// VALIDATION SCHEMA (sama dengan route.js utama)
// ═══════════════════════════════════════════
const EventPayloadSchema = z.object({
  title: z.string().min(1, "Judul tidak boleh kosong"),
  category: z.string().min(1, "Kategori tidak boleh kosong"),
  date: z.string().min(1, "Tanggal tidak boleh kosong"),
  imageUrl: z.string().url("imageUrl harus berupa URL yang valid"),
  location: z.string().optional().default(""),
  participants: z.number().int().min(0).optional().default(0),
  description: z.string().optional().default(""),
  galleryImageUrls: z.array(z.string().url()).optional().default([]),
  gdriveUrl: z.string().url().nullable().optional().default(null),
});

// ═══════════════════════════════════════════
// GET /api/events/[id]
// ═══════════════════════════════════════════
export async function GET(request, { params }) {
  try {
    const { id } = params;

    if (!id) {
      return NextResponse.json(
        {
          success: false,
          error: "ID event tidak ditemukan",
          code: "MISSING_ID",
        },
        { status: 400 }
      );
    }

    // Ambil document dari Firestore
    const docRef = dbAdmin.collection("events").doc(id);
    const doc = await docRef.get();

    if (!doc.exists) {
      return NextResponse.json(
        {
          success: false,
          error: "Event tidak ditemukan",
          code: "NOT_FOUND",
        },
        { status: 404 }
      );
    }

    const event = {
      id: doc.id,
      ...doc.data(),
    };

    return NextResponse.json(
      {
        success: true,
        data: event,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error fetching event:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Gagal mengambil data event",
        code: "FETCH_ERROR",
        details: error.message,
      },
      { status: 500 }
    );
  }
}

// ═══════════════════════════════════════════
// PUT /api/events/[id]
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
          error: "ID event tidak ditemukan",
          code: "MISSING_ID",
        },
        { status: 400 }
      );
    }

    // Parse request body
    const body = await request.json();

    // Validasi menggunakan Zod
    const validationResult = EventPayloadSchema.safeParse(body);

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
    const docRef = dbAdmin.collection("events").doc(id);
    const doc = await docRef.get();

    if (!doc.exists) {
      return NextResponse.json(
        {
          success: false,
          error: "Event tidak ditemukan",
          code: "NOT_FOUND",
        },
        { status: 404 }
      );
    }

    // Update data
    const now = new Date().toISOString();
    const updateData = {
      ...validatedData,
      updatedAt: now,
      // Preserve createdAt dari document yang sudah ada
    };

    await docRef.update(updateData);

    // Ambil data yang sudah diupdate
    const updatedDoc = await docRef.get();
    const updatedEvent = {
      id: updatedDoc.id,
      ...updatedDoc.data(),
    };

    return NextResponse.json(
      {
        success: true,
        data: updatedEvent,
        message: "Event berhasil diupdate",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error updating event:", error);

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
        error: "Gagal mengupdate event",
        code: "UPDATE_ERROR",
        details: error.message,
      },
      { status: 500 }
    );
  }
}

// ═══════════════════════════════════════════
// DELETE /api/events/[id]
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
          error: "ID event tidak ditemukan",
          code: "MISSING_ID",
        },
        { status: 400 }
      );
    }

    // Cek apakah document exists
    const docRef = dbAdmin.collection("events").doc(id);
    const doc = await docRef.get();

    if (!doc.exists) {
      return NextResponse.json(
        {
          success: false,
          error: "Event tidak ditemukan",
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
        message: "Event berhasil dihapus",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error deleting event:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Gagal menghapus event",
        code: "DELETE_ERROR",
        details: error.message,
      },
      { status: 500 }
    );
  }
}
