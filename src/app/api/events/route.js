import { NextResponse } from "next/server";
import { dbAdmin } from "@/config/firebaseAdmin";
import { z } from "zod";
import { verifyToken } from "@/lib/verifyAuth";

// ═══════════════════════════════════════════
// VALIDATION SCHEMA (berdasarkan OpenAPI EventPayload)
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
// GET /api/events
// ═══════════════════════════════════════════
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    
    // Query params dengan default values
    const limit = parseInt(searchParams.get("limit") || "20", 10);
    const orderByField = searchParams.get("orderBy") || "createdAt";
    const order = searchParams.get("order") || "desc";

    // Validasi orderBy field (hanya izinkan field yang aman)
    const allowedOrderByFields = ["createdAt", "date", "title", "updatedAt"];
    const finalOrderBy = allowedOrderByFields.includes(orderByField)
      ? orderByField
      : "createdAt";

    // Validasi order direction
    const finalOrder = order === "asc" ? "asc" : "desc";

    // Query Firestore menggunakan Admin SDK
    let query = dbAdmin.collection("events").orderBy(finalOrderBy, finalOrder);

    if (limit > 0 && limit <= 100) {
      query = query.limit(limit);
    }

    const snapshot = await query.get();

    // Transform data
    const events = [];
    snapshot.forEach((doc) => {
      events.push({
        id: doc.id,
        ...doc.data(),
      });
    });

    // Get total count (optional, bisa di-comment jika tidak perlu untuk performa)
    const totalSnapshot = await dbAdmin.collection("events").count().get();
    const total = totalSnapshot.data().count;

    return NextResponse.json(
      {
        success: true,
        data: events,
        total: total,
        meta: {
          limit,
          orderBy: finalOrderBy,
          order: finalOrder,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error fetching events:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Gagal mengambil data events",
        code: "FETCH_ERROR",
        details: error.message,
      },
      { status: 500 }
    );
  }
}

// ═══════════════════════════════════════════
// POST /api/events
// ═══════════════════════════════════════════
export async function POST(request) {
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

    // Prepare data untuk disimpan ke Firestore
    const now = new Date().toISOString();
    const eventData = {
      ...validatedData,
      createdAt: now,
      updatedAt: now,
    };

    // Insert ke Firestore menggunakan Admin SDK
    const docRef = await dbAdmin.collection("events").add(eventData);

    // Ambil data yang baru dibuat
    const newDoc = await docRef.get();
    const newEvent = {
      id: newDoc.id,
      ...newDoc.data(),
    };

    return NextResponse.json(
      {
        success: true,
        data: newEvent,
        message: "Event berhasil dibuat",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error creating event:", error);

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
        error: "Gagal membuat event",
        code: "CREATE_ERROR",
        details: error.message,
      },
      { status: 500 }
    );
  }
}
