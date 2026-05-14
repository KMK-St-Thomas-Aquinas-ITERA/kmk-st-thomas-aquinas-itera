import { auth } from "@/config/firebase";

/**
 * Fetch dengan autentikasi Firebase ID Token
 * 
 * @param {string} url - URL endpoint API
 * @param {RequestInit} options - Fetch options (method, body, etc)
 * @returns {Promise<any>} Response JSON
 * @throws {Error} Jika user belum login atau request gagal
 */
export async function fetchWithAuth(url, options = {}) {
  // Cek apakah user sudah login
  const currentUser = auth.currentUser;
  
  if (!currentUser) {
    throw new Error("User belum login. Silakan login terlebih dahulu.");
  }

  try {
    // Ambil Firebase ID Token (force refresh untuk memastikan token masih valid)
    const token = await currentUser.getIdToken(true);

    // Merge headers dengan Authorization dan Content-Type
    const headers = {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`,
      ...options.headers, // Allow override headers jika diperlukan
    };

    // Lakukan fetch dengan token
    const response = await fetch(url, {
      ...options,
      headers,
    });

    // Parse response JSON
    const data = await response.json();

    // Jika response tidak OK, throw error dengan pesan dari server
    if (!response.ok) {
      const error = new Error(data.error || `HTTP Error: ${response.status}`);
      error.code = data.code;
      error.status = response.status;
      error.details = data.details;
      throw error;
    }

    return data;
  } catch (error) {
    // Re-throw error dengan context yang lebih jelas
    if (error.message.includes("auth/")) {
      throw new Error("Gagal mendapatkan token autentikasi. Silakan login ulang.");
    }
    throw error;
  }
}

/**
 * Fetch tanpa autentikasi (untuk endpoint publik)
 * 
 * @param {string} url - URL endpoint API
 * @param {RequestInit} options - Fetch options
 * @returns {Promise<any>} Response JSON
 */
export async function fetchPublic(url, options = {}) {
  const response = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    const error = new Error(data.error || `HTTP Error: ${response.status}`);
    error.code = data.code;
    error.status = response.status;
    error.details = data.details;
    throw error;
  }

  return data;
}
