import { NextResponse } from "next/server";

const DEFAULT_ALLOWED_ORIGINS = [
  "https://kmk.ukm.itera.ac.id",
  "https://www.kmkitera.com",
  "http://localhost:3000",
  "http://127.0.0.1:3000",
];

function getAllowedOrigins() {
  const extra = (process.env.ALLOWED_ORIGINS || "")
    .split(",")
    .map((origin) => origin.trim().replace(/\/+$/, ""))
    .filter(Boolean);

  return new Set([...DEFAULT_ALLOWED_ORIGINS, ...extra]);
}

/**
 * Returns CORS headers only when the request Origin strictly matches the
 * explicit allowlist (no wildcard `*`), always including Vary: Origin.
 */
export function getCorsHeaders(request, methods = "GET, OPTIONS") {
  const origin = request.headers.get("origin");
  const allowedOrigins = getAllowedOrigins();

  const headers = {
    Vary: "Origin",
    "Access-Control-Allow-Methods": methods,
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    "Access-Control-Max-Age": "86400",
  };

  if (origin && allowedOrigins.has(origin)) {
    headers["Access-Control-Allow-Origin"] = origin;
  }

  return headers;
}

export function withCors(response, request, methods = "GET, OPTIONS") {
  const corsHeaders = getCorsHeaders(request, methods);
  for (const [key, value] of Object.entries(corsHeaders)) {
    response.headers.set(key, value);
  }
  return response;
}

export function handleCorsPreflight(request, methods = "GET, OPTIONS") {
  const origin = request.headers.get("origin");
  const allowedOrigins = getAllowedOrigins();

  if (origin && !allowedOrigins.has(origin)) {
    return new NextResponse(null, { status: 403, headers: { Vary: "Origin" } });
  }

  return new NextResponse(null, {
    status: 204,
    headers: getCorsHeaders(request, methods),
  });
}
