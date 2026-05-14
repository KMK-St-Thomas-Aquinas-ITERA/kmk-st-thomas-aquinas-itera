import { getFirebaseAdmin } from "@/config/firebaseAdmin";

/**
 * Verifikasi Firebase ID Token dari request header
 * 
 * @param {Request} request - Next.js Request object
 * @returns {Promise<Object>} Decoded token dengan uid dan claims
 * @throws {Error} Jika token tidak ada, format salah, atau tidak valid
 */
export async function verifyToken(request) {
  // Ambil header Authorization
  const authHeader = request.headers.get("authorization");

  // Cek apakah header Authorization ada
  if (!authHeader) {
    const error = new Error("Token tidak ditemukan. Header Authorization diperlukan.");
    error.code = "MISSING_TOKEN";
    throw error;
  }

  // Cek format Bearer token
  if (!authHeader.startsWith("Bearer ")) {
    const error = new Error("Format token tidak valid. Gunakan format: Bearer <token>");
    error.code = "INVALID_TOKEN_FORMAT";
    throw error;
  }

  // Extract token dari "Bearer <token>"
  const token = authHeader.substring(7);

  if (!token || token.trim() === "") {
    const error = new Error("Token kosong. Berikan token yang valid.");
    error.code = "EMPTY_TOKEN";
    throw error;
  }

  try {
    // Verifikasi token menggunakan Firebase Admin SDK
    const decodedToken = await getFirebaseAdmin().auth().verifyIdToken(token);

    // Return decoded token yang berisi uid, email, dan custom claims
    return decodedToken;
  } catch (firebaseError) {
    // Handle berbagai jenis error dari Firebase
    let errorMessage = "Token tidak valid atau sudah expired.";
    let errorCode = "INVALID_TOKEN";

    if (firebaseError.code === "auth/id-token-expired") {
      errorMessage = "Token sudah expired. Silakan login ulang.";
      errorCode = "TOKEN_EXPIRED";
    } else if (firebaseError.code === "auth/id-token-revoked") {
      errorMessage = "Token sudah dicabut. Silakan login ulang.";
      errorCode = "TOKEN_REVOKED";
    } else if (firebaseError.code === "auth/argument-error") {
      errorMessage = "Format token tidak valid.";
      errorCode = "MALFORMED_TOKEN";
    }

    const error = new Error(errorMessage);
    error.code = errorCode;
    error.originalError = firebaseError;
    throw error;
  }
}

/**
 * Verifikasi token dan cek apakah user adalah admin
 * (Optional: untuk implementasi role-based access control di masa depan)
 * 
 * @param {Request} request - Next.js Request object
 * @returns {Promise<Object>} Decoded token jika user adalah admin
 * @throws {Error} Jika bukan admin
 */
export async function verifyAdmin(request) {
  const decodedToken = await verifyToken(request);

  // Cek custom claim 'admin'
  // Catatan: Custom claim harus di-set terlebih dahulu via Firebase Admin SDK
  if (!decodedToken.admin) {
    const error = new Error("Akses ditolak. Hanya admin yang dapat melakukan operasi ini.");
    error.code = "FORBIDDEN";
    throw error;
  }

  return decodedToken;
}
