"use client";

import { useState, useEffect } from "react"; // Tambahkan useEffect untuk fetching data
import { usePathname } from "next/navigation";
import { X } from "lucide-react"; // Icon X untuk tombol close

export default function RenunganButton() {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [renunganData, setRenunganData] = useState(null); // State untuk menyimpan data renungan
  const [loading, setLoading] = useState(true); // State untuk indikator loading
  const [error, setError] = useState(null); // State untuk menangani error

  const pathname = usePathname();
  const openPopup = () => setIsPopupOpen(true);
  const closePopup = () => setIsPopupOpen(false);

  // Fungsi untuk mengambil data renungan dari API Route
  const fetchRenungan = async () => {
    setLoading(true); // Set loading ke true saat mulai fetch
    setError(null); // Reset error
    try {
      // Ambil tanggal hari ini
      const today = new Date();
      const year = today.getFullYear();
      const month = today.getMonth() + 1; // getMonth() dimulai dari 0 (Januari = 0)
      const day = today.getDate();

      // Buat URL API sesuai dengan struktur App Router kita
      const apiUrl = `/api/renunganData/${year}/${month}/${day}`;
      
      const response = await fetch(apiUrl);
      const data = await response.json();

      if (response.ok) {
        setRenunganData(data); // Simpan data renungan jika berhasil
      } else {
        setError(data.error || "Gagal mengambil renungan."); // Set pesan error
        setRenunganData(null); // Reset data renungan jika ada error
      }
    } catch (err) {
      console.error("Error fetching renungan:", err);
      setError("Tidak dapat terhubung ke server untuk mengambil renungan."); // Set pesan error jika ada masalah koneksi
      setRenunganData(null); // Reset data renungan jika ada error
    } finally {
      setLoading(false); // Set loading ke false setelah selesai fetch (berhasil atau gagal)
    }
  };

  // Panggil fungsi fetchRenungan saat komponen pertama kali di-mount
  useEffect(() => {
    fetchRenungan();
  }, []); // Array dependensi kosong agar hanya berjalan sekali

  // Jangan tampilkan tombol di halaman admin atau login
  if (pathname === "/admin" || pathname === "/login") {
    return null;
  }

  return (
    <>
      <button
        onClick={openPopup}
        className="fixed bottom-6 left-6 px-6 py-4 bg-[#A55730] text-white font-medium rounded-lg shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-105 hover:bg-[#C57649] z-50 cursor-pointer max-w-sm text-left leading-relaxed"
        // Tampilkan ayat pembuka dari data renungan atau pesan loading/error
        title={loading ? "Memuat renungan..." : renunganData?.ayatPembuka || "Tidak ada renungan hari ini."}
      >
        {loading ? (
          "Memuat renungan..."
        ) : renunganData?.ayatPembuka ? (
          // Potong teks jika terlalu panjang untuk tombol
          renunganData.ayatPembuka.length > 60 
            ? `${renunganData.ayatPembuka.substring(0, 60)}...` 
            : renunganData.ayatPembuka
        ) : (
          "Tidak ada renungan hari ini."
        )}
      </button>

      {isPopupOpen && (
        <div className="fixed inset-0 flex items-center justify-center z-[999] p-4 backdrop-blur-sm bg-opacity-20">
          <div className="bg-gradient-to-br from-[#FDEBD0] to-[#FAD7A0] rounded-2xl shadow-2xl max-w-2xl w-full mx-4 p-8 relative transform transition-all duration-300 scale-100 border-4 border-white/50">
            <button
              onClick={closePopup}
              className="absolute top-3 right-3 p-2 text-[#8B4513] hover:text-[#A0522D] hover:bg-white/50 rounded-full transition-colors duration-200 cursor:pointer focus:outline-none focus:ring-2 focus:ring-[#A55730] focus:ring-offset-2"
              aria-label="Close popup"
            >
              <X size={24} />
            </button>

            <div className="text-center">
              <div className="mb-6">
                <div className="w-20 h-20 bg-white/70 rounded-full flex items-center justify-center mx-auto mb-4 shadow-inner">
                  <span className="text-4xl" role="img" aria-label="sparkles">
                    🕊️
                  </span>
                </div>
                {/* Tampilkan judul renungan */}
                <h2 className="text-3xl font-bold text-[#6F4E37] mb-2 font-serif">
                  {loading ? "Memuat Judul..." : renunganData?.judul || "Tidak ada Judul"}
                </h2>
              </div>

              {/* Tampilkan ayat pembuka di modal */}
              <div className="text-lg text-[#8B4513] leading-relaxed italic font-serif mb-6">
                {loading ? "Memuat Ayat Pembuka..." : renunganData?.ayatPembuka || "Tidak ada Ayat Pembuka"}
              </div>

              {/* Tampilkan isi renungan */}
              <div className="text-[#8B4513] leading-relaxed text-left mb-8 max-h-64 overflow-y-auto custom-scrollbar-renungan">
                {loading ? (
                  // Placeholder loading untuk isi renungan
                  <div className="space-y-2 animate-pulse">
                    <div className="h-4 bg-gray-200 rounded w-full"></div>
                    <div className="h-4 bg-gray-200 rounded w-5/6"></div>
                    <div className="h-4 bg-gray-200 rounded w-full"></div>
                    <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                  </div>
                ) : renunganData?.isiRenungan ? (
                  // Gunakan dangerouslySetInnerHTML untuk merender teks dengan baris baru
                  <div dangerouslySetInnerHTML={{ __html: renunganData.isiRenungan.replace(/\n/g, '<br />') }}></div>
                ) : error ? (
                  <p className="text-center text-red-600">{error}</p>
                ) : (
                  <p className="text-center">Tidak ada renungan tersedia untuk hari ini.</p>
                )}
              </div>

              {/* Tampilkan sumber renungan di sudut kanan bawah */}
              <div className="text-right text-sm text-[#8B4513]/70 italic">
                Sumber: {loading ? "Memuat Sumber..." : renunganData?.sumber || 'Tidak diketahui'}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
