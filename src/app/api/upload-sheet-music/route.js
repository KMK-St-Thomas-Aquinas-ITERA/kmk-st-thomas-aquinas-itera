import { NextResponse } from "next/server";
import { v2 as cloudinary } from "cloudinary";
import { handleCorsPreflight, withCors } from "@/lib/cors";

// Konfigurasi Cloudinary dengan environment variables
cloudinary.config({
  cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export async function OPTIONS(request) {
  return handleCorsPreflight(request, "POST, OPTIONS");
}

export async function POST(request) {
  const formData = await request.formData();
  const file = formData.get("file");

  if (!file) {
    return withCors(
      NextResponse.json({ error: "No file uploaded." }, { status: 400 }),
      request,
      "POST, OPTIONS"
    );
  }

  try {
    // Ubah file menjadi buffer
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Upload ke Cloudinary menggunakan upload_stream
    const uploadResult = await new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        {
          // Opsi tambahan jika diperlukan, misal folder
          folder: "lagu_misa_sheets",
          // Format bisa diatur agar selalu dioptimalkan
          fetch_format: "auto",
          quality: "auto"
        },
        (error, result) => {
          if (error) {
            return reject(error);
          }
          resolve(result);
        }
      );
      uploadStream.end(buffer);
    });

    // Kirim kembali URL yang aman dari Cloudinary
    return withCors(
      NextResponse.json({
        success: true,
        url: uploadResult.secure_url,
      }),
      request,
      "POST, OPTIONS"
    );

  } catch (error) {
    console.error("Cloudinary upload error:", error);
    return withCors(
      NextResponse.json({ error: "Failed to upload file." }, { status: 500 }),
      request,
      "POST, OPTIONS"
    );
  }
}