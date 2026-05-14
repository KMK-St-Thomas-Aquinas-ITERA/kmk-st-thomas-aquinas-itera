# API Routes Documentation

## Overview
API Routes server-side untuk menggantikan operasi Firestore client-side. Semua endpoint menggunakan Firebase Admin SDK dan mengembalikan response format standar `{ success, data/error, code }`.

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
Buat event baru (memerlukan auth - belum diimplementasi).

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
Update event (memerlukan auth - belum diimplementasi).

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
Hapus event (memerlukan auth - belum diimplementasi).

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
Buat artikel baru (memerlukan auth - belum diimplementasi).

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
Update artikel (memerlukan auth - belum diimplementasi).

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
Hapus artikel (memerlukan auth - belum diimplementasi).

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

## TODO: Authentication

Semua endpoint mutasi (POST, PUT, DELETE) perlu ditambahkan middleware auth:

```javascript
// Contoh implementasi di setiap route
import { getFirebaseAdmin } from "@/config/firebaseAdmin";

async function verifyAuth(request) {
  const authHeader = request.headers.get("authorization");
  if (!authHeader?.startsWith("Bearer ")) {
    throw new Error("UNAUTHORIZED");
  }
  
  const token = authHeader.substring(7);
  const decodedToken = await getFirebaseAdmin().auth().verifyIdToken(token);
  return decodedToken;
}

// Di dalam handler POST/PUT/DELETE:
try {
  const user = await verifyAuth(request);
  // ... lanjutkan operasi
} catch (error) {
  return NextResponse.json({
    success: false,
    error: "Unauthorized",
    code: "UNAUTHORIZED"
  }, { status: 401 });
}
```

---

## Testing

### Test dengan cURL:

**GET Events:**
```bash
curl http://localhost:3000/api/events?limit=5&orderBy=date&order=desc
```

**POST Event:**
```bash
curl -X POST http://localhost:3000/api/events \
  -H "Content-Type: application/json" \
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
