const RAW_API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "";

export const API_BASE_URL = RAW_API_BASE_URL.replace(/\/+$/, "");

/**
 * Build a full API URL for hybrid deployments (static frontend on cPanel,
 * API routes on Vercel). Falls back to same-origin relative path when
 * NEXT_PUBLIC_API_BASE_URL is empty.
 */
export function apiUrl(path) {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return API_BASE_URL ? `${API_BASE_URL}${normalizedPath}` : normalizedPath;
}
