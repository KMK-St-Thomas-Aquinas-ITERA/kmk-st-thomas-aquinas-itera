import { NextResponse } from "next/server";
import { dbAdmin } from "@/config/firebaseAdmin";
import { z } from "zod";
import { verifyToken } from "@/lib/verifyAuth";

// ═══════════════════════════════════════════
// VALIDATION SCHEMA (berdasarkan OpenAPI ArticlePayload)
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
// HELPER: Generate slug dari title
// ═══════════════════════════════════════════
function createSlug(title) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "") // Buang karakter non-alfanumerik kecuali spasi dan strip
    .trim()
    .replace(/\s+/g, "-") // Ganti spasi dengan strip
    .replace(/-+/g, "-"); // Ganti multiple strip dengan single strip
}

// ═══════════════════════════════════════════
// GET /api/articles
// ═══════════════════════════════════════════
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);

    // Query params dengan default values
    const limit = parseInt(searchParams.get("limit") || "20", 10);
    const tagFilter = searchParams.get("tag"); // Filter berdasarkan tag

    // Query Firestore menggunakan Admin SDK
    let query = dbAdmin.collection("articles").orderBy("createdAt", "desc");

    // Filter berdasarkan tag jika dikirim
    if (tagFilter) {
      query = query.where("tags", "array-contains", tagFilter);
    }

    // Apply limit
    if (limit > 0 && limit <= 100) {
      query = query.limit(limit);
    }

    const snapshot = await query.get();

    // Transform data
    const articles = [];
    snapshot.forEach((doc) => {
      articles.push({
        id: doc.id,
        ...doc.data(),
      });
    });

    // Get total count (optional)
    let totalQuery = dbAdmin.collection("articles");
    if (tagFilter) {
      totalQuery = totalQuery.where("tags", "array-contains", tagFilter);
    }
    const totalSnapshot = await totalQuery.count().get();
    const total = totalSnapshot.data().count;

    return NextResponse.json(
      {
        success: true,
        data: articles,
        total: total,
        meta: {
          limit,
          tag: tagFilter || null,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error fetching articles:", error);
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
// POST /api/articles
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

    // Generate slug dari title
    const slug = createSlug(validatedData.title);

    // Cek apakah slug sudah ada (untuk mencegah duplikasi)
    const existingSlugQuery = await dbAdmin
      .collection("articles")
      .where("slug", "==", slug)
      .limit(1)
      .get();

    if (!existingSlugQuery.empty) {
      return NextResponse.json(
        {
          success: false,
          error: "Artikel dengan judul serupa sudah ada",
          code: "DUPLICATE_SLUG",
          details: `Slug "${slug}" sudah digunakan`,
        },
        { status: 409 }
      );
    }

    // Prepare data untuk disimpan ke Firestore
    const now = new Date().toISOString();
    const articleData = {
      ...validatedData,
      slug: slug,
      createdAt: now,
      updatedAt: now,
    };

    // Insert ke Firestore menggunakan Admin SDK
    const docRef = await dbAdmin.collection("articles").add(articleData);

    // Ambil data yang baru dibuat
    const newDoc = await docRef.get();
    const newArticle = {
      id: newDoc.id,
      ...newDoc.data(),
    };

    return NextResponse.json(
      {
        success: true,
        data: newArticle,
        message: "Artikel berhasil dibuat",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error creating article:", error);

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
        error: "Gagal membuat artikel",
        code: "CREATE_ERROR",
        details: error.message,
      },
      { status: 500 }
    );
  }
}
