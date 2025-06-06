// src\app\lagu-misa\[id]\page.jsx
"use client";

import React, { useEffect, useState, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  Music,
  BookOpen,
  Forward,
  FileText
} from "lucide-react";
import LirikRenderer from "@/components/lirik/LirikRenderer";
import SheetMusicModal from "@/components/laguMisa/SheetMusicModal";

// Import custom hooks untuk Firebase
import { useLaguById, useRelatedLagu } from "@/hooks/useLaguMisa";
import { formatNomorLagu, getCategoryColor } from "@/utils/laguMisaHelpers";

const LaguDetailPage = () => {
  const params = useParams();
  const router = useRouter();
  const [fontSize, setFontSize] = useState(16);
  const [copied, setCopied] = useState(false);
  const [showAllRelated, setShowAllRelated] = useState(false);
  const lirikRef = useRef(null);
  const [isClient, setIsClient] = useState(false);
  const { lagu, loading: loadingLagu } = useLaguById(params.id);
  const { relatedLagu, loading: loadingRelated } = useRelatedLagu(lagu);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  useEffect(() => {
    setIsClient(true);
  }, []);

  const handleBack = () => {
    router.back();
  };
  
  const handleCopyLirik = () => {
    if (lagu) {
      navigator.clipboard.writeText(lagu.lirik)
        .then(() => {
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        })
        .catch(err => console.error("Gagal menyalin lirik: ", err));
    }
  };
  
  const handleFontSizeChange = (increment) => {
    setFontSize(prevSize => {
      const newSize = prevSize + increment;
      return Math.min(Math.max(newSize, 14), 24); // Min 14, max 24
    });
  };

  if (loadingLagu || !isClient) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-yellow-50">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-3 relative">
            <div className="absolute inset-0 rounded-full border-4 border-t-red-800 border-r-yellow-500 border-b-red-800 border-l-yellow-500 animate-spin"></div>
            <div className="absolute inset-4 bg-yellow-50 rounded-full flex items-center justify-center">
              <Music size={16} className="text-red-800" />
            </div>
          </div>
          <p className="text-gray-700 font-medium">Memuat lagu...</p>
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
        <Link
          href="/lagu-misa"
          className="flex items-center text-red-800 hover:text-red-900 font-medium"
        >
          <ArrowLeft size={20} className="mr-1" />
          Kembali ke daftar lagu
        </Link>
      </div>
    );
  }

  // Format nomor lagu dengan awalan PS
  const formattedNomorLagu = formatNomorLagu(lagu.nomorLagu);

  return (
    <div className="min-h-screen mt-4 bg-yellow-50 pb-20">
      {/* Header dengan warna gradient */}
      <div className="bg-gradient-to-r from-yellow-600 via-amber-600 to-red-800 text-white sticky top-0 z-20 shadow-md">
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
              <div className="flex items-center gap-3">
                <div className="bg-white text-red-800 text-sm px-2.5 py-1 rounded-full font-medium shadow-sm">
                  {formattedNomorLagu}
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
        {/* Detail Lagu dengan nomor lagu */}
        <div className="bg-white rounded-lg shadow-lg overflow-hidden border border-gray-100">
          {/* Header lagu */}
          <div className="p-6 md:p-8 pb-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-yellow-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                {formattedNomorLagu}
              </div>
              <div
                className={`px-3 py-1 rounded-full text-sm font-medium text-white ${getCategoryColor(
                  lagu.kategori
                )}`}
              >
                {lagu.kategori}
              </div>
            </div>
            
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
              {lagu.judul}
            </h1>
            
            <div className="border-t border-gray-100 pt-4 mt-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <h2 className="flex items-center text-xl font-semibold text-gray-800">
                  <BookOpen size={20} className="mr-2 text-red-800" />
                  Lirik Lagu
                </h2>
                {/* Tombol Lihat Partitur */}
                {lagu.sheetMusicUrl && (
                  <button
                    onClick={() => setIsModalOpen(true)}
                    className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2 bg-red-700 text-white rounded-lg hover:bg-red-800 transition-colors duration-200 shadow-md"
                  >
                    <FileText size={16} />
                    <span className="font-medium">Lihat Partitur</span>
                  </button>
                )}
              </div>
            </div>
          </div>
          
          {/* Lirik dengan LirikRenderer */}
          <div className="px-6 md:px-8 py-4" ref={lirikRef}>
            <LirikRenderer lirik={lagu.lirik} initialFontSize={fontSize} />
          </div>
        </div>

        {/* Recommendations dengan warna yang disesuaikan */}
        <div className="mt-16">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-800 flex items-center">
              <Forward size={20} className="mr-2 text-red-800" />
              Lagu Lainnya dalam Kategori {lagu.kategori}
            </h2>
            
            {relatedLagu.length > 3 && (
              <button 
                onClick={() => setShowAllRelated(!showAllRelated)}
                className="text-sm text-red-800 hover:text-red-900 underline"
              >
                {showAllRelated ? 'Tampilkan Lebih Sedikit' : 'Lihat Semua'}
              </button>
            )}
          </div>
          
          {loadingRelated ? (
            // Loading state untuk lagu terkait
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {[...Array(3)].map((_, index) => (
                <div 
                  key={index}
                  className="bg-gray-100 animate-pulse h-32 rounded-lg"
                ></div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {relatedLagu
                .slice(0, showAllRelated ? relatedLagu.length : 3)
                .map((relatedLagu) => (
                  <Link
                    key={relatedLagu.id}
                    href={`/lagu-misa/${relatedLagu.id}`}
                    className="block group"
                  >
                    <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 hover:shadow-md hover:border-red-200 transition-all duration-300 relative">
                      <div className="absolute top-2 right-2 bg-yellow-500 text-white px-2 py-0.5 rounded-full text-xs">
                        {formatNomorLagu(relatedLagu.nomorLagu)}
                      </div>
                      <h3 className="font-medium text-gray-800 mb-1 group-hover:text-red-800 transition-colors">
                        {relatedLagu.judul}
                      </h3>
                      <div className={`mt-2 px-2 py-0.5 rounded-full text-xs inline-block text-white ${getCategoryColor(relatedLagu.kategori)}`}>
                        {relatedLagu.kategori}
                      </div>
                    </div>
                  </Link>
                ))}
            </div>
          )}
        </div>
      </div>
            {/* Render Modal */}
      {lagu.sheetMusicUrl && (
        <SheetMusicModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          imageUrl={lagu.sheetMusicUrl}
          title={lagu.judul}
        />
      )}
    </div>
  );
};

export default LaguDetailPage;