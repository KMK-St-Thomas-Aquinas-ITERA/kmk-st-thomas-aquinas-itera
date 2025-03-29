"use client";

import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  Share2,
  Printer,
  Music,
  User,
  Calendar,
  Tag,
  ArrowUp,
} from "lucide-react";
import DetailLagu from "@/components/detailLagu/DetailLagu";
import BringToTop from "@/components/button/BringToTop";

// Data dummy untuk lagu-lagu misa
const dummyLagu = [
  {
    id: "1",
    nomorLagu: "001",
    judul: "Jangan Lelah",
    kategori: "Pembuka",
    pengarang: "Pst. Antonius Budi",
    tahun: "2010",
    lirikPreview:
      "Jangan lelah bekerja di ladang Tuhan\nWalau terik matahari menyengat...",
    lirik: `Jangan lelah bekerja di ladang Tuhan
Walau terik matahari menyengat
Jangan lelah bermisi bagi Tuhan
Walau banyak orang menentang

Ingatlah selalu firman Tuhan
Yang telah memanggilmu
Untuk menjadi saksiNya
Di mana pun engkau berada

Tuaian memang banyak
Pekerja sangat sedikit
Berdoalah kepada Tuhan
Agar ada pekerja-pekerja baru`,
  },
  {
    id: "2",
    nomorLagu: "002",
    judul: "Tuhan Kasihanilah Kami",
    kategori: "Kyrie",
    pengarang: "Antonius Soetanta",
    tahun: "1998",
    lirikPreview: "Tuhan kasihanilah kami\nKristus kasihanilah kami...",
    lirik: `Tuhan kasihanilah kami
Kristus kasihanilah kami
Tuhan kasihanilah kami

Tuhan kasihanilah kami
Kristus kasihanilah kami
Tuhan kasihanilah kami`,
  },
  // ... data lagu lainnya
];

// Tambahkan lebih banyak lagu untuk mencapai sekitar 100 lagu
const generateMoreLagu = () => {
  const additionalLagu = [];
  const categories = [
    "Pembuka",
    "Persembahan",
    "Komuni",
    "Penutup",
    "Mazmur",
    "Kyrie",
    "Bapa Kami",
    "Anak Domba Allah",
  ];

  for (let i = 9; i <= 50; i++) {
    // Format nomor lagu dengan leading zeros
    const nomorLagu = i.toString().padStart(3, "0");

    additionalLagu.push({
      id: i.toString(),
      nomorLagu: nomorLagu,
      judul: `Lagu Misa ${i}`,
      kategori: categories[Math.floor(Math.random() * categories.length)],
      pengarang: `Pengarang ${Math.floor(i / 10) + 1}`,
      tahun: (2000 + Math.floor(Math.random() * 25)).toString(),
      lirikPreview: `Ini adalah preview lirik lagu nomor ${i}...\nBaris kedua dari lirik lagu...`,
      lirik: `Ini adalah lirik lagu nomor ${i}
Baris kedua dari lirik lagu
Baris ketiga dari lirik lagu

Ini adalah bait kedua dari lirik lagu
Dengan beberapa baris
Untuk menunjukkan formatnya

Dan ini adalah bait terakhir
Dari lagu misa nomor ${i}
Sebuah lagu yang indah`,
    });
  }

  return [...dummyLagu, ...additionalLagu];
};

const allLagu = generateMoreLagu();

// Perbaikan: Tetapkan warna kategori secara konsisten
const getCategoryColor = (kategori) => {
  const colors = {
    Pembuka: "bg-yellow-600",
    Persembahan: "bg-red-800",
    Komuni: "bg-yellow-500",
    Penutup: "bg-red-700",
    Mazmur: "bg-yellow-700",
    Kyrie: "bg-red-600",
    "Bapa Kami": "bg-yellow-800",
    "Anak Domba Allah": "bg-red-900",
  };

  return colors[kategori] || "bg-gray-600";
};

const LaguDetailPage = () => {
  const params = useParams();
  const router = useRouter();
  const [lagu, setLagu] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (params.id) {
      const foundLagu = allLagu.find((l) => l.id === params.id);
      setLagu(foundLagu);
      setIsLoading(false);
    }
  }, [params.id]);

  const handleBack = () => {
    router.back();
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator
        .share({
          title: lagu.judul,
          text: `Lirik Lagu Misa: ${lagu.judul} (${lagu.kategori})`,
          url: window.location.href,
        })
        .catch((error) => console.log("Error sharing", error));
    } else {
      // Fallback untuk browser yang tidak mendukung Web Share API
      navigator.clipboard
        .writeText(window.location.href)
        .then(() => alert("Link disalin ke clipboard!"))
        .catch((err) => console.error("Gagal menyalin link: ", err));
    }
  };

  const handlePrint = () => {
    window.print();
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-yellow-50">
        <div className="animate-pulse text-center">
          <p className="text-gray-500">Memuat lagu...</p>
        </div>
      </div>
    );
  }

  if (!lagu) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-yellow-50 p-4">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">
          Lagu Tidak Ditemukan
        </h1>
        <p className="text-gray-600 mb-6">
          Maaf, lagu yang Anda cari tidak tersedia.
        </p>
        <button
          onClick={handleBack}
          className="flex items-center text-red-800 hover:text-red-900 font-medium"
        >
          <ArrowLeft size={20} className="mr-1" />
          Kembali ke daftar lagu
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-yellow-50 pb-20">
      {/* Header dengan warna solid yang senada */}
      <div className="bg-gradient-to-r from-yellow-600 to-red-800 text-white">
        <div className="py-4">
          <div className="container mx-auto max-w-7xl px-4">
            <div className="flex items-center justify-between">
              <button
                onClick={handleBack}
                className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg transition-colors duration-200 border border-white/20"
              >
                <ArrowLeft size={18} />
                <span className="font-medium">Kembali</span>
              </button>

              {/* Info lagu di header */}
              <div className="flex items-center">
                <div className="bg-yellow-500 text-white text-sm px-2.5 py-0.5 rounded-full mr-3">
                  No. {lagu.nomorLagu}
                </div>
                <h2 className="text-white text-lg font-medium truncate max-w-xs hidden md:block">
                  {lagu.judul}
                </h2>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto max-w-4xl px-4 py-8">
        <div className="flex justify-end mb-4 gap-2 print:hidden">
          <button
            onClick={handleShare}
            className="flex items-center gap-1 px-3 py-1.5 text-sm text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 shadow-sm"
          >
            <Share2 size={16} />
            <span className="hidden sm:inline">Bagikan</span>
          </button>

          <button
            onClick={handlePrint}
            className="flex items-center gap-1 px-3 py-1.5 text-sm text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 shadow-sm"
          >
            <Printer size={16} />
            <span className="hidden sm:inline">Cetak</span>
          </button>
        </div>

        {/* Detail Lagu dengan nomor lagu */}
        <div className="bg-white rounded-lg shadow-lg p-6 md:p-8">
          <div className="mb-6">
            <div className="flex items-center mb-4">
              <div className="bg-yellow-500 text-white px-3 py-1 rounded-full text-sm font-medium mr-3">
                No. {lagu.nomorLagu}
              </div>
              <div
                className={`px-3 py-1 rounded-full text-sm font-medium text-white ${getCategoryColor(
                  lagu.kategori
                )}`}
              >
                {lagu.kategori}
              </div>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              {lagu.judul}
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="flex items-center text-gray-700">
                <User size={20} className="mr-2 text-red-800" />
                <div>
                  <p className="text-sm text-gray-500">Pengarang</p>
                  <p className="font-medium">{lagu.pengarang}</p>
                </div>
              </div>

              <div className="flex items-center text-gray-700">
                <Calendar size={20} className="mr-2 text-red-800" />
                <div>
                  <p className="text-sm text-gray-500">Tahun</p>
                  <p className="font-medium">{lagu.tahun}</p>
                </div>
              </div>

              <div className="flex items-center text-gray-700">
                <Tag size={20} className="mr-2 text-red-800" />
                <div>
                  <p className="text-sm text-gray-500">Kategori</p>
                  <p className="font-medium">{lagu.kategori}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-200 pt-6">
            <h2 className="flex items-center text-xl font-semibold mb-4 text-gray-800">
              <Music size={22} className="mr-2 text-red-800" />
              Lirik Lagu
            </h2>

            <div className="whitespace-pre-line text-gray-700 leading-relaxed">
              {lagu.lirik}
            </div>
          </div>
        </div>

        {/* Recommendations dengan warna yang disesuaikan */}
        <div className="mt-16 print:hidden">
          <h2 className="text-xl font-semibold mb-4 text-gray-800">
            Lagu Lainnya dalam Kategori {lagu.kategori}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {allLagu
              .filter((l) => l.kategori === lagu.kategori && l.id !== lagu.id)
              .slice(0, 3)
              .map((relatedLagu) => (
                <div
                  key={relatedLagu.id}
                  className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300 relative"
                  onClick={() => router.push(`/lagu-misa/${relatedLagu.id}`)}
                >
                  <div className="absolute top-2 right-2 bg-yellow-500 text-white px-2 py-0.5 rounded-full text-xs">
                    No. {relatedLagu.nomorLagu}
                  </div>
                  <h3 className="font-medium text-gray-800 mb-1">
                    {relatedLagu.judul}
                  </h3>
                  <p className="text-sm text-gray-500">
                    {relatedLagu.pengarang}
                  </p>
                </div>
              ))}
          </div>
        </div>
      </div>

      {/* Back to top button - menggunakan komponen BringToTop daripada inline button */}
      <BringToTop />
    </div>
  );
};

export default LaguDetailPage;
