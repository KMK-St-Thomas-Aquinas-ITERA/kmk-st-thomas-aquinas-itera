# API Routes Documentation

## Overview
API Routes server-side untuk menggantikan operasi Firestore client-side. Semua endpoint menggunakan Firebase Admin SDK dan mengembalikan response format standar `{ success, data/error, code }`.

## Authentication
Semua endpoint mutasi (POST, PUT, DELETE) **memerlukan Firebase ID Token** di header `Authorization`:

```
Authorization: Bearer <firebase-id-token>
```

Endpoint GET bersifat publik dan tidak memerlukan autentikasi.

---

## Events API

### `GET /api/events`
Ambil semua event (publik, tidak perlu auth).

**Query Parameters:**
- `limit` (optional, default: 20, max: 100)
- `orderBy` (optional, default: "createdAt", allowed: createdAt, date, title, updatedAt)
- `order` (optional, default: "desc", allowed: asc, desc)

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "abc123",
      "title": "Malam Keakraban 2025",
      "category": "Pembinaan",
      "date": "2025-08-17",
      "location": "Aula Gedung A ITERA",
      "participants": 120,
      "description": "...",
      "imageUrl": "https://...",
      "galleryImageUrls": ["https://..."],
      "gdriveUrl": "https://...",
      "createdAt": "2025-05-14T10:00:00Z",
      "updatedAt": "2025-05-14T10:00:00Z"
    }
  ],
  "total": 42,
  "meta": {
    "limit": 20,
    "orderBy": "createdAt",
    "order": "desc"
  }
}
```

### `POST /api/events`
Buat event baru (**memerlukan autentikasi**).

**Request Body:**
```json
{
  "title": "Malam Keakraban 2025",
  "category": "Pembinaan",
  "date": "2025-08-17",
  "location": "Aula Gedung A ITERA",
  "participants": 120,
  "description": "...",
  "imageUrl": "https://...",
  "galleryImageUrls": ["https://..."],
  "gdriveUrl": "https://..."
}
```

**Validasi:**
- `title` (required, min 1 char)
- `category` (required, min 1 char)
- `date` (required, min 1 char)
- `imageUrl` (required, valid URL)
- `location` (optional, default: "")
- `participants` (optional, integer >= 0, default: 0)
- `description` (optional, default: "")
- `galleryImageUrls` (optional, array of URLs, default: [])
- `gdriveUrl` (optional, nullable URL, default: null)

**Response (201):**
```json
{
  "success": true,
  "data": { /* event object with id */ },
  "message": "Event berhasil dibuat"
}
```

### `GET /api/events/[id]`
Ambil detail satu event by ID (publik).

**Response (200):**
```json
{
  "success": true,
  "data": { /* event object */ }
}
```

**Response (404):**
```json
{
  "success": false,
  "error": "Event tidak ditemukan",
  "code": "NOT_FOUND"
}
```

### `PUT /api/events/[id]`
Update event (**memerlukan autentikasi**).

**Request Body:** Sama dengan POST

**Response (200):**
```json
{
  "success": true,
  "data": { /* updated event */ },
  "message": "Event berhasil diupdate"
}
```

### `DELETE /api/events/[id]`
Hapus event (**memerlukan autentikasi**).

**Response (200):**
```json
{
  "success": true,
  "message": "Event berhasil dihapus"
}
```

---

## Articles API

### `GET /api/articles`
Ambil semua artikel/berita (publik).

**Query Parameters:**
- `limit` (optional, default: 20, max: 100)
- `tag` (optional) - Filter berdasarkan tag (array-contains)

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "xyz789",
      "title": "Perayaan Paskah 2025",
      "slug": "perayaan-paskah-2025",
      "content": "<p>...</p>",
      "author": "Admin KMK",
      "date": "2025-04-20",
      "tags": ["PASKAH", "UMUM"],
      "imageUrl": "https://...",
      "createdAt": "2025-05-14T10:00:00Z",
      "updatedAt": "2025-05-14T10:00:00Z"
    }
  ],
  "total": 15,
  "meta": {
    "limit": 20,
    "tag": "PASKAH"
  }
}
```

### `POST /api/articles`
Buat artikel baru (**memerlukan autentikasi**).

**Request Body:**
```json
{
  "title": "Perayaan Paskah 2025",
  "content": "<p>Selamat merayakan Paskah...</p>",
  "author": "Admin KMK",
  "date": "2025-04-20",
  "tags": ["PASKAH", "UMUM"],
  "imageUrl": "https://..."
}
```

**Validasi:**
- `title` (required, min 1 char)
- `content` (required, min 1 char)
- `author` (optional, default: "")
- `date` (optional, default: "")
- `tags` (optional, array of strings, default: [])
- `imageUrl` (optional, nullable URL, default: null)

**Catatan Penting:**
- `slug` di-generate otomatis dari `title` di server
- Slug harus unique — jika sudah ada, return 409 Conflict

**Response (201):**
```json
{
  "success": true,
  "data": { /* article object with id and slug */ },
  "message": "Artikel berhasil dibuat"
}
```

**Response (409) - Duplicate Slug:**
```json
{
  "success": false,
  "error": "Artikel dengan judul serupa sudah ada",
  "code": "DUPLICATE_SLUG",
  "details": "Slug \"perayaan-paskah-2025\" sudah digunakan"
}
```

### `GET /api/articles/[id]`
Ambil artikel by ID (publik).

**Response (200):**
```json
{
  "success": true,
  "data": { /* article object */ }
}
```

### `PUT /api/articles/[id]`
Update artikel (**memerlukan autentikasi**).

**Request Body:** Sama dengan POST

**Catatan Penting:**
- Meskipun `title` berubah, `slug` TIDAK akan diubah
- Ini untuk menjaga URL SEO tetap stabil

**Response (200):**
```json
{
  "success": true,
  "data": { /* updated article */ },
  "message": "Artikel berhasil diupdate"
}
```

### `DELETE /api/articles/[id]`
Hapus artikel (**memerlukan autentikasi**).

**Response (200):**
```json
{
  "success": true,
  "message": "Artikel berhasil dihapus"
}
```

### `GET /api/articles/slug/[slug]`
Ambil artikel by slug (publik).

**Contoh:** `/api/articles/slug/perayaan-paskah-2025`

**Response (200):**
```json
{
  "success": true,
  "data": { /* article object */ }
}
```

**Response (404):**
```json
{
  "success": false,
  "error": "Artikel tidak ditemukan",
  "code": "NOT_FOUND"
}
```

---

## Error Response Format

Semua error mengikuti format standar:

```json
{
  "success": false,
  "error": "Pesan error yang user-friendly",
  "code": "ERROR_CODE",
  "details": "Detail teknis (optional)"
}
```

**Error Codes:**
- `MISSING_TOKEN` (401) - Token tidak ditemukan di header
- `INVALID_TOKEN_FORMAT` (401) - Format token salah (bukan Bearer)
- `EMPTY_TOKEN` (401) - Token kosong
- `INVALID_TOKEN` (401) - Token tidak valid
- `TOKEN_EXPIRED` (401) - Token sudah expired
- `TOKEN_REVOKED` (401) - Token sudah dicabut
- `MALFORMED_TOKEN` (401) - Format token rusak
- `VALIDATION_ERROR` (400) - Input tidak valid
- `INVALID_JSON` (400) - Request body bukan JSON
- `MISSING_ID` (400) - Parameter ID tidak ada
- `MISSING_SLUG` (400) - Parameter slug tidak ada
- `NOT_FOUND` (404) - Resource tidak ditemukan
- `DUPLICATE_SLUG` (409) - Slug sudah digunakan
- `FETCH_ERROR` (500) - Gagal mengambil data
- `CREATE_ERROR` (500) - Gagal membuat data
- `UPDATE_ERROR` (500) - Gagal mengupdate data
- `DELETE_ERROR` (500) - Gagal menghapus data

---

## Authentication Implementation

Auth middleware sudah diimplementasikan menggunakan `src/lib/verifyAuth.js`.

### Cara Mendapatkan Token di Frontend

```javascript
import { auth } from "@/config/firebase";

// Setelah user login
const user = auth.currentUser;
if (user) {
  const token = await user.getIdToken();
  
  // Gunakan token untuk request
  const response = await fetch("/api/events", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`
    },
    body: JSON.stringify(eventData)
  });
}
```

### Role-Based Access Control (Optional)

Untuk implementasi admin-only access, gunakan `verifyAdmin()` alih-alih `verifyToken()`:

```javascript
import { verifyAdmin } from "@/lib/verifyAuth";

// Di dalam handler
try {
  await verifyAdmin(request); // Akan throw error jika bukan admin
  // ... lanjutkan operasi
} catch (authError) {
  return NextResponse.json({
    success: false,
    error: authError.message,
    code: authError.code
  }, { status: authError.code === "FORBIDDEN" ? 403 : 401 });
}
```

**Catatan:** Custom claim `admin` harus di-set terlebih dahulu via Firebase Admin SDK.

---

## Testing

### Test dengan cURL:

**GET Events:**
```bash
curl http://localhost:3000/api/events?limit=5&orderBy=date&order=desc
```

**POST Event (dengan auth):**
```bash
# Ganti YOUR_FIREBASE_ID_TOKEN dengan token dari Firebase Auth
curl -X POST http://localhost:3000/api/events \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_FIREBASE_ID_TOKEN" \
  -d '{
    "title": "Test Event",
    "category": "Test",
    "date": "2025-12-31",
    "imageUrl": "https://example.com/image.jpg"
  }'
```

**GET Articles by Tag:**
```bash
curl http://localhost:3000/api/articles?tag=PASKAH&limit=10
```

**GET Article by Slug:**
```bash
curl http://localhost:3000/api/articles/slug/perayaan-paskah-2025
```
