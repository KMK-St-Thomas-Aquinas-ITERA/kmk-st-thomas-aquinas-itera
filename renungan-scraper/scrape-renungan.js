// scrape-renungan.js

const axios = require('axios');
const cheerio = require('cheerio');
const { format } = require('date-fns');
const { id } = require('date-fns/locale'); // Import locale Bahasa Indonesia

/**
 * Fungsi untuk mengambil data renungan dari renunganpkarmcse.com
 * berdasarkan tanggal yang diberikan.
 * @param {number} year - Tahun (misal: 2025)
 * @param {number} month - Bulan (1-12, misal: 7 untuk Juli)
 * @param {number} day - Hari (1-31, misal: 25)
 * @returns {Object|null} Objek berisi judul, ayatPembuka, isiRenungan, dan sumber, atau null jika gagal.
 */
async function getRenungan(year, month, day) {
    try {
        // Buat objek tanggal dari input
        // Bulan di JavaScript dimulai dari 0 (Jan = 0, Feb = 1, dst.), jadi kurangi 1 dari input bulan
        const dateObj = new Date(year, month - 1, day); 

        // Format tanggal sesuai dengan parameter 'p' di URL (misal: p20250725)
        const dateParam = `p${format(dateObj, 'yyyyMMdd')}`;
        const url = `https://www.renunganpkarmcse.com/m.php?p=${dateParam}`;

        console.log(`Mengambil renungan dari: ${url}`);

        // 1. Ambil konten HTML dari URL menggunakan axios
        const response = await axios.get(url);
        const html = response.data;

        // 2. Muat HTML ke Cheerio untuk memudahkan pencarian elemen
        // Cheerio memungkinkan kita berinteraksi dengan DOM HTML seperti jQuery.
        const $ = cheerio.load(html);

        // --- MENCARI TEKS RENUNGAN MENGGUNAKAN CLASS CSS YANG SPESIFIK ---
        // Berdasarkan cuplikan HTML yang Anda berikan, kita bisa langsung menargetkan elemen
        // berdasarkan kelas CSS mereka, yang jauh lebih andal.

        // Cari elemen dengan class 'fonjudul' untuk mendapatkan judul renungan
        const judulElement = $('.fonjudul');
        let judul = judulElement.text().trim(); // Ambil teks dari elemen dan hapus spasi ekstra di awal/akhir

        // Cari elemen dengan class 'fonquote' untuk mendapatkan ayat pembuka
        const ayatPembukaElement = $('.fonquote');
        let ayatPembuka = ayatPembukaElement.text().trim(); // Ambil teks dan hapus spasi ekstra

        // Cari elemen dengan class 'fonisi' untuk mendapatkan isi renungan lengkap
        const isiRenunganElement = $('.fonisi');
        // Saat ini, isiRenunganElement.text().trim() juga menyertakan informasi sumber
        // karena sumber itu berada dalam tag <span> yang sama dengan class 'fonisi'.
        let isiRenunganFullText = isiRenunganElement.text().trim(); 

        let isiRenungan = '';
        let sumber = "renunganpkarmcse.com"; // Default sumber jika tidak ditemukan di dalam teks

        // Logika untuk memisahkan isi renungan dari sumber yang ada di dalamnya
        // Kita asumsikan sumber selalu diawali dengan "Sumber:" dan berada di akhir teks.
        // Regex ini sekarang menangkap "Sumber:" dan semua teks setelahnya, tetapi hanya
        // menyimpan *konten setelah "Sumber:"* ke dalam grup tangkapan (match[1]).
        // `[\s\S]*` cocok dengan karakter apapun, termasuk spasi dan newline.
        // `$` memastikan pola cocok hingga akhir string.
        const sumberRegex = /Sumber:([\s\S]*)$/i; 
        const match = isiRenunganFullText.match(sumberRegex);

        if (match) {
            sumber = match[1].trim(); // Ambil hanya konten sumber (grup tangkapan 1)
            // Hapus seluruh bagian yang cocok (termasuk "Sumber:") dari isi renungan.
            // match[0] berisi seluruh string yang cocok dengan regex.
            isiRenungan = isiRenunganFullText.replace(match[0], '').trim(); 
        } else {
            isiRenungan = isiRenunganFullText; // Jika tidak ada pola sumber yang cocok, gunakan seluruh teks sebagai isi renungan
        }

        return {
            judul: judul || 'Judul tidak ditemukan', // Fallback jika judul kosong
            ayatPembuka: ayatPembuka || 'Ayat pembuka tidak ditemukan', // Fallback jika ayat pembuka kosong
            isiRenungan: isiRenungan || 'Isi renungan tidak ditemukan', // Fallback jika isi renungan kosong
            sumber: sumber
        };

    } catch (error) {
        console.error(`Gagal mengambil renungan untuk ${year}-${month}-${day}:`, error.message);
        return null;
    }
}

// --- CONTOH PENGGUNAAN SKRIP (DIJALANKAN DALAM FUNGSI ASYNC AGAR 'await' BERFUNGSI) ---
// Kita akan coba ambil renungan untuk tanggal 25 Juli 2025
const targetYear = 2025;
const targetMonth = 7; // Bulan Juli
const targetDay = 25;

// Fungsi async yang langsung dijalankan (IIFE)
(async () => { 
    const data = await getRenungan(targetYear, targetMonth, targetDay);

    if (data) {
        console.log("\n--- DATA RENUNGAN DITEMUKAN ---");
        console.log("Judul:", data.judul);
        console.log("Ayat Pembuka:", data.ayatPembuka);
        console.log("Isi Renungan:\n", data.isiRenungan); // Sekarang tidak akan ada sumber di sini
        console.log("Sumber:", data.sumber); // Sumber akan ditampilkan secara terpisah dan tidak duplikat "Sumber:"
        console.log("-------------------------------");
    } else {
        console.log("\nTidak dapat mengambil data renungan untuk tanggal ini.");
    }
})(); // Tanda () di akhir untuk langsung menjalankan fungsi tersebut

// Anda bisa mengekspor fungsi ini jika ingin menggunakannya di file lain (misal: di API Route Next.js)
module.exports = { getRenungan };
