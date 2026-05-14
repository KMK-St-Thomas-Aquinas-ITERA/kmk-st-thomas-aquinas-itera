# Panduan Testing Authentication API

## Cara Mendapatkan Firebase ID Token untuk Testing

### Metode 1: Dari Browser Console (Paling Mudah)

1. Buka website di browser dan login sebagai admin
2. Buka Developer Console (F12)
3. Jalankan script ini:

```javascript
// Pastikan sudah login
firebase.auth().currentUser.getIdToken().then(token => {
  console.log("Token:", token);
  // Copy token ini untuk testing
});
```

Atau jika menggunakan Firebase v9+ modular:

```javascript
import { getAuth } from "firebase/auth";

const auth = getAuth();
const token = await auth.currentUser.getIdToken();
console.log("Token:", token);
```

### Metode 2: Dari Halaman Login Admin

Tambahkan tombol temporary di halaman admin untuk copy token:

```jsx
// Di src/app/admin/page.jsx
import { auth } from "@/config/firebase";

// Tambahkan button ini sementara untuk testing
<button onClick={async () => {
  const token = await auth.currentUser.getIdToken();
  navigator.clipboard.writeText(token);
  alert("Token copied to clipboard!");
}}>
  Copy Auth Token
</button>
```

### Metode 3: Menggunakan Firebase REST API

```bash
# Login dengan email/password
curl 'https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=YOUR_API_KEY' \
  -H 'Content-Type: application/json' \
  -d '{
    "email": "admin@example.com",
    "password": "your-password",
    "returnSecureToken": true
  }'

# Response akan berisi idToken yang bisa digunakan
```

---

## Testing Endpoints dengan cURL

### 1. Test POST Event (Dengan Auth)

```bash
# Ganti YOUR_TOKEN dengan token yang didapat dari metode di atas
curl -X POST http://localhost:3000/api/events \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "title": "Test Event dengan Auth",
    "category": "Testing",
    "date": "2025-12-31",
    "imageUrl": "https://example.com/test.jpg",
    "location": "Test Location",
    "participants": 50,
    "description": "Event untuk testing auth"
  }'
```

**Expected Response (Success):**
```json
{
  "success": true,
  "data": {
    "id": "abc123",
    "title": "Test Event dengan Auth",
    ...
  },
  "message": "Event berhasil dibuat"
}
```

**Expected Response (Tanpa Token):**
```json
{
  "success": false,
  "error": "Token tidak ditemukan. Header Authorization diperlukan.",
  "code": "MISSING_TOKEN"
}
```

### 2. Test POST Event (Tanpa Auth - Harus Gagal)

```bash
curl -X POST http://localhost:3000/api/events \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Test Event tanpa Auth",
    "category": "Testing",
    "date": "2025-12-31",
    "imageUrl": "https://example.com/test.jpg"
  }'
```

**Expected Response:**
```json
{
  "success": false,
  "error": "Token tidak ditemukan. Header Authorization diperlukan.",
  "code": "MISSING_TOKEN"
}
```

### 3. Test PUT Event (Update)

```bash
# Ganti EVENT_ID dengan ID event yang ada
curl -X PUT http://localhost:3000/api/events/EVENT_ID \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "title": "Event Updated",
    "category": "Testing",
    "date": "2025-12-31",
    "imageUrl": "https://example.com/test.jpg",
    "location": "Updated Location",
    "participants": 100
  }'
```

### 4. Test DELETE Event

```bash
curl -X DELETE http://localhost:3000/api/events/EVENT_ID \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### 5. Test POST Article

```bash
curl -X POST http://localhost:3000/api/articles \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "title": "Test Artikel dengan Auth",
    "content": "<p>Ini adalah konten artikel untuk testing auth</p>",
    "author": "Admin Test",
    "date": "2025-05-14",
    "tags": ["TEST", "AUTH"],
    "imageUrl": "https://example.com/article.jpg"
  }'
```

---

## Testing dengan Postman

### Setup Environment Variable

1. Buat environment baru di Postman
2. Tambahkan variable:
   - `base_url`: `http://localhost:3000`
   - `auth_token`: (paste token dari Firebase)

### Request Collection

**1. POST Event**
- Method: POST
- URL: `{{base_url}}/api/events`
- Headers:
  - `Content-Type`: `application/json`
  - `Authorization`: `Bearer {{auth_token}}`
- Body (raw JSON):
```json
{
  "title": "Postman Test Event",
  "category": "Testing",
  "date": "2025-12-31",
  "imageUrl": "https://example.com/test.jpg"
}
```

**2. GET Events (No Auth Required)**
- Method: GET
- URL: `{{base_url}}/api/events?limit=10`
- Headers: (tidak perlu Authorization)

**3. PUT Event**
- Method: PUT
- URL: `{{base_url}}/api/events/{{event_id}}`
- Headers: sama dengan POST
- Body: sama dengan POST

**4. DELETE Event**
- Method: DELETE
- URL: `{{base_url}}/api/events/{{event_id}}`
- Headers:
  - `Authorization`: `Bearer {{auth_token}}`

---

## Testing Error Cases

### 1. Token Expired

Token Firebase biasanya valid selama 1 jam. Setelah itu akan expired.

```bash
# Gunakan token yang sudah expired
curl -X POST http://localhost:3000/api/events \
  -H "Authorization: Bearer EXPIRED_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"title":"Test"}'
```

**Expected Response:**
```json
{
  "success": false,
  "error": "Token sudah expired. Silakan login ulang.",
  "code": "TOKEN_EXPIRED"
}
```

### 2. Invalid Token Format

```bash
curl -X POST http://localhost:3000/api/events \
  -H "Authorization: InvalidFormat" \
  -H "Content-Type: application/json" \
  -d '{"title":"Test"}'
```

**Expected Response:**
```json
{
  "success": false,
  "error": "Format token tidak valid. Gunakan format: Bearer <token>",
  "code": "INVALID_TOKEN_FORMAT"
}
```

### 3. Malformed Token

```bash
curl -X POST http://localhost:3000/api/events \
  -H "Authorization: Bearer not-a-valid-jwt-token" \
  -H "Content-Type: application/json" \
  -d '{"title":"Test"}'
```

**Expected Response:**
```json
{
  "success": false,
  "error": "Format token tidak valid.",
  "code": "MALFORMED_TOKEN"
}
```

---

## Checklist Testing

- [ ] POST /api/events dengan token valid → 201 Created
- [ ] POST /api/events tanpa token → 401 Unauthorized
- [ ] POST /api/events dengan token expired → 401 Token Expired
- [ ] POST /api/events dengan token invalid → 401 Invalid Token
- [ ] PUT /api/events/[id] dengan token valid → 200 OK
- [ ] PUT /api/events/[id] tanpa token → 401 Unauthorized
- [ ] DELETE /api/events/[id] dengan token valid → 200 OK
- [ ] DELETE /api/events/[id] tanpa token → 401 Unauthorized
- [ ] GET /api/events tanpa token → 200 OK (publik)
- [ ] POST /api/articles dengan token valid → 201 Created
- [ ] POST /api/articles tanpa token → 401 Unauthorized
- [ ] PUT /api/articles/[id] dengan token valid → 200 OK
- [ ] DELETE /api/articles/[id] dengan token valid → 200 OK

---

## Troubleshooting

### Error: "FIREBASE_SERVICE_ACCOUNT_BASE64 is not set"

Pastikan file `.env.local` sudah ada dan berisi:
```
FIREBASE_SERVICE_ACCOUNT_BASE64=your_base64_encoded_service_account
```

### Error: "Cannot read properties of null (reading 'getIdToken')"

User belum login. Pastikan sudah login terlebih dahulu di aplikasi.

### Token selalu expired

Token Firebase valid selama 1 jam. Untuk testing, generate token baru setiap kali testing atau buat script untuk auto-refresh token.

### CORS Error saat testing dari browser

Jika testing dari frontend yang berbeda origin, pastikan Next.js API Routes sudah dikonfigurasi untuk CORS (biasanya tidak perlu jika frontend dan backend sama-sama Next.js).
