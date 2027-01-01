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

// Ordered so "Doa Kepada St. Thomas Aquinas" gets the newest createdAt (#1 on Page 1)
const PRAYERS = [
  {
    title: "Doa Kepada St. Thomas Aquinas",
    offsetMinutes: 100,
    content: `Pencipta yang tak terperikan,
Engkau yang dari kekayaan kebijaksanaan-Mu telah menetapkan tiga tingkatan para malaikat dan menempatkan mereka dalam tata tertib yang mengagumkan di atas langit yang tertinggi, serta menyusun segala bagian alam semesta dengan sangat indah.

Engkaulah sumber sejati terang dan kebijaksanaan, serta asal mula segala sesuatu yang luhur.
Sudilah mencurahkan seberkas terang-Mu ke dalam kegelapan akal budiku, dan halaukanlah dariku kegelapan ganda yang melekat padaku sejak lahir, yakni dosa dan kebodohan.

Engkau yang membuat lidah anak-anak kecil menjadi fasih, bimbinglah lidahku dan curahkanlah rahmat berkat-Mu ke atas bibirku.
Berilah aku ketajaman untuk memahami, daya ingat untuk menyimpan, cara dan kemudahan untuk belajar, ketepatan dalam menafsirkan, serta rahmat kelimpahan dalam bertutur kata.

Bimbinglah awal studiku, arahkanlah prosesnya, dan sempurnakanlah hasilnya.
Engkaulah Allah sejati dan manusia sejati, yang hidup dan berkuasa sepanjang segala masa.

Santo Thomas Aquinas, pelindung para pelajar dan mahasiswa, doakanlah kami.
Amin.`,
  },
  {
    title: "Doa Sebelum Belajar",
    offsetMinutes: 90,
    content: `Allah Bapa yang Mahabaik,
Engkaulah sumber segala hikmat dan pengetahuan.
Sebentar lagi kami akan belajar untuk mengembangkan akal budi dan talenta yang telah Engkau percayakan kepada kami.

Utuslah Roh Kudus-Mu untuk menerangi pikiran kami, agar kami mampu memahami pelajaran dengan baik, tekun dalam berusaha, dan rendah hati dalam menerima ilmu.
Jauhkanlah kami dari rasa malas dan gangguan yang menghambat konsentrasi kami.

Semoga apa yang kami pelajari hari ini kelak dapat berguna bagi sesama, Gereja, dan kemuliaan nama-Mu.
Demi Kristus, Tuhan dan Pengantara kami.
Amin.`,
  },
  {
    title: "Doa Sebelum Ujian",
    offsetMinutes: 80,
    content: `Tuhan Yesus Kristus,
Engkau mengetahui segala usaha dan persiapan yang telah kami lakukan untuk menghadapi ujian ini.
Pada saat ini kami menyerahkan pikiran, hati, dan seluruh diri kami ke dalam tangan-Mu.

Berilah kami ketenangan hati, kejernihan pikiran, serta ingatan yang baik agar kami dapat menjawab setiap soal dengan jujur, teliti, dan penuh tanggung jawab.
Jauhkanlah kami dari rasa cemas dan godaan untuk berlaku tidak jujur.

Kami percaya Engkau senantiasa menyertai kami. Jadilah kehendak-Mu atas hasil yang akan kami terima nanti.
Amin.`,
  },
  {
    title: "Doa Sesudah Belajar",
    offsetMinutes: 70,
    content: `Allah Bapa yang penuh kasih,
Terima kasih atas penyertaan dan terang Roh Kudus-Mu selama kami belajar tadi.
Terima kasih atas ilmu pengetahuan, kesehatan, dan kesempatan yang boleh kami nikmati hari ini.

Bantulah kami untuk mengingat dan mengamalkan apa yang telah kami pelajari dengan bijaksana demi kebaikan sesama dan kemuliaan nama-Mu.
Berkatilah juga para dosen, pengajar, serta orang tua kami yang senantiasa mendukung perjalanan studi kami.

Demi Kristus, Tuhan kami.
Amin.`,
  },
  {
    title: "Doa Pagi",
    offsetMinutes: 60,
    content: `Ya Tuhan dan Allahku,
Aku berlutut di hadapan-Mu dan bersembah sujud kepada-Mu, Raja tertinggi.
Aku mengucap syukur kepada-Mu atas segala kemurahan-Mu, terlebih atas pemeliharaan-Mu sepanjang malam tadi hingga pagi hari ini.

Aku menyerahkan kepada-Mu jiwaku, ragaku, segala pikiran, perkataan, dan perbuatanku sepanjang hari ini.
Bimbinglah langkahku agar aku menjauhi dosa, melakukan kehendak-Mu dengan setia, dan membawa kasih-Mu kepada setiap orang yang kujumpai hari ini.

Demi Yesus Kristus, Putra-Mu, Tuhan dan Pengantara kami.
Amin.`,
  },
  {
    title: "Doa Malam",
    offsetMinutes: 50,
    content: `Ya Allah Bapa yang Mahakasih,
Kini hari telah berakhir dan malam pun tiba.
Aku mengucap syukur atas segala berkat, kegembiraan, maupun tantangan yang telah kulalui sepanjang hari ini.

Ampunilah segala dosa dan kelalaianku dalam pikiran, perkataan, maupun perbuatan hari ini.
Lindungilah aku, keluargaku, dan sahabat-sahabatku dalam istirahat malam ini, agar esok pagi kami boleh bangun dengan tubuh yang segar dan semangat baru untuk melayani-Mu.

Ke dalam tangan-Mu, ya Tuhan, kuserahkan jiwa dan ragaku.
Amin.`,
  },
  {
    title: "Doa Sebelum Makan",
    offsetMinutes: 40,
    content: `Ya Tuhan, berkatilah kami dan segala anugerah makanan serta minuman yang akan kami terima dari kemurahan-Mu ini.
Berkatilah pula mereka yang telah menyiapkan hidangan ini, dan ingatlah saudara-saudari kami yang masih berkekurangan.

Demi Kristus, Tuhan kami.
Amin.`,
  },
  {
    title: "Doa Sesudah Makan",
    offsetMinutes: 30,
    content: `Kami mengucap syukur kepada-Mu, ya Allah yang Mahakuasa, atas segala kebaikan dan rezeki yang telah Engkau limpahkan kepada kami melalui makanan ini.
Semoga santapan ini memberi kami kekuatan untuk terus belajar, berkarya, dan melayani Engkau serta sesama dengan sukacita.

Engkau yang hidup dan berkuasa sepanjang segala masa.
Amin.`,
  },
  {
    title: "Doa Fatima",
    offsetMinutes: 20,
    content: `Ya Yesus yang baik,
Ampunilah dosa-dosa kami.
Selamatkanlah kami dari api neraka,
dan hantarlah jiwa-jiwa ke dalam surga,
terutama mereka yang sangat membutuhkan kerahiman-Mu.
Amin.`,
  },
  {
    title: "Doa St. Fransiskus (Pembawa Damai)",
    offsetMinutes: 10,
    content: `Tuhan, jadikanlah aku pembawa damai.
Bila terjadi kebencian, jadikanlah aku pembawa cinta kasih.
Bila terjadi penghinaan, jadikanlah aku pembawa pengampunan.
Bila terjadi perselisihan, jadikanlah aku pembawa kerukunan.
Bila terjadi kebimbangan, jadikanlah aku pembawa kepastian.
Bila terjadi kesesatan, jadikanlah aku pembawa kebenaran.
Bila terjadi kecemasan, jadikanlah aku pembawa harapan.
Bila terjadi kesedihan, jadikanlah aku sumber kegembiraan.
Bila terjadi kegelapan, jadikanlah aku pembawa terang.

Tuhan, semoga aku lebih ingin menghibur daripada dihibur,
memahami daripada dipahami,
mencintai daripada dicintai.
Sebab dengan memberi aku menerima,
dengan mengampuni aku diampuni,
dengan mati suci aku bangkit lagi untuk hidup selama-lamanya.
Amin.`,
  },
  {
    title: "Doa Novena Tiga Salam Maria",
    offsetMinutes: 0,
    content: `Bunda Maria, Perawan yang berkuasa, bagimu tiada sesuatu yang tak mungkin karena kuasa yang dianugerahkan oleh Tuhan Yang Mahakuasa kepadamu.
Dengan sangat aku mohon pertolonganmu dalam kesulitanku ini. Janganlah hendaknya engkau meninggalkan aku, sebab aku yakin engkau pasti dapat menolong, meski dalam perkara yang sulit yang sudah tidak ada harapannya, engkau tetap menjadi pengantara bagi Putramu.

(Sebutkan ujub/permohonan Anda...)

Bunda Maria, bundaku yang baik hati, aku menyerahkan diriku sepenuhnya ke dalam tanganmu.
Bunda yang penuh kasih, doakanlah aku kepada Yesus Putramu.

(Dilanjutkan dengan mendaraskan 3x Salam Maria dan 1x Kemuliaan.)
Amin.`,
  },
];

async function main() {
  const existingSnap = await db.collection("prayers").get();
  const existingByTitle = new Map();
  let maxSeconds = Math.floor(Date.now() / 1000);

  existingSnap.docs.forEach((doc) => {
    const data = doc.data();
    if (data.title) {
      existingByTitle.set(data.title.trim().toLowerCase(), doc.id);
    }
    const sec = data.createdAt?.seconds || 0;
    if (sec > maxSeconds) maxSeconds = sec;
  });

  // Base timestamp strictly newer than all existing docs so new prayers appear on Page 1-2,
  // with "Doa Kepada St. Thomas Aquinas" strictly #1 on Page 1.
  const baseMs = (maxSeconds + 60) * 1000;

  let created = 0;
  let updated = 0;

  for (const prayer of PRAYERS) {
    const ts = admin.firestore.Timestamp.fromMillis(
      baseMs + prayer.offsetMinutes * 60 * 1000
    );
    const payload = {
      title: prayer.title,
      content: prayer.content,
      createdAt: ts,
      updatedAt: ts,
    };

    const existingId = existingByTitle.get(prayer.title.trim().toLowerCase());
    if (existingId) {
      await db.collection("prayers").doc(existingId).update(payload);
      updated++;
      console.log(`Updated: ${prayer.title} (${existingId})`);
    } else {
      const ref = await db.collection("prayers").add(payload);
      created++;
      console.log(`Created: ${prayer.title} (${ref.id})`);
    }
  }

  console.log(`Done! Created: ${created}, Updated: ${updated}`);
  process.exit(0);
}

main().catch((err) => {
  console.error("Failed to seed prayers:", err.message || err);
  process.exit(1);
});
