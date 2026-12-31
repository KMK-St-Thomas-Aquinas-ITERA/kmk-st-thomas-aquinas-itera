import dotenv from "dotenv";
import admin from "firebase-admin";

dotenv.config({ path: ".env" });

const sa = JSON.parse(
  Buffer.from(process.env.FIREBASE_SERVICE_ACCOUNT_BASE64, "base64").toString(
    "utf8"
  )
);

if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert(sa),
  });
}

const db = admin.firestore();

const slug =
  "hasil-pemilihan-ketua-pemira-kmk-st-thomas-aquinas-periode-20252026";

const articleData = {
  slug,
  title:
    "Hasil Pemilihan Ketua PEMIRA KMK St. Thomas Aquinas Periode 2025/2026",
  author: "Departemen Kominfo",
  date: "15 Desember 2025",
  imageUrl: "/berita/pemira-2025-2026.webp",
  tags: ["PEMIRA", "Kepengurusan", "KMK ITERA"],
  createdAt: admin.firestore.Timestamp.fromDate(
    new Date("2025-12-15T09:00:00+07:00")
  ),
  updatedAt: admin.firestore.Timestamp.fromDate(
    new Date("2025-12-15T09:00:00+07:00")
  ),
  content: `<p>Telah resmi terpilih <strong>Jona Batu Tarigan</strong> sebagai Ketua Umum KMK St. Thomas Aquinas ITERA untuk periode kepengurusan 2025/2026 melalui rangkaian Pemilihan Raya (PEMIRA) yang diselenggarakan secara demokratis dan penuh semangat persaudaraan.</p>
<p>Proses pemilihan ini diawali dengan tahap penjaringan bakal calon, masa kampanye dan pemaparan visi-misi, hingga pemungutan suara yang melibatkan partisipasi aktif seluruh anggota KMK St. Thomas Aquinas ITERA.</p>
<h3>Harapan untuk Kepengurusan Baru</h3>
<p>Dengan terpilihnya ketua umum yang baru, besar harapan seluruh keluarga besar KMK agar pelayanan rohani, persaudaraan, dan kegiatan sosial mahasiswa Katolik di lingkungan Institut Teknologi Sumatera dapat terus bertumbuh serta memberi dampak positif bagi sesama.</p>
<blockquote>"Semoga melalui kepemimpinan yang baru, KMK St. Thomas Aquinas ITERA semakin bertumbuh dalam iman, pelayanan, dan persaudaraan, serta membawa berkat bagi seluruh anggota maupun masyarakat kampus ITERA."</blockquote>
<p>Selamat mengemban tugas pelayanan kepada <strong>Jona Batu Tarigan</strong> beserta seluruh jajaran pengurus periode 2025/2026 yang akan segera terbentuk. Kiranya Tuhan senantiasa memberkati setiap langkah karya dan pelayanan kita bersama.</p>`,
};

async function main() {
  const existing = await db
    .collection("articles")
    .where("slug", "==", slug)
    .limit(1)
    .get();

  if (!existing.empty) {
    const docId = existing.docs[0].id;
    await db.collection("articles").doc(docId).update(articleData);
    console.log(`Updated existing article (${docId}): ${slug}`);
  } else {
    const ref = await db.collection("articles").add(articleData);
    console.log(`Created new article (${ref.id}): ${slug}`);
  }
  process.exit(0);
}

main().catch((err) => {
  console.error("Failed to save article:", err.message || err);
  process.exit(1);
});
