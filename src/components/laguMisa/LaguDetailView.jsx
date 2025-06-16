"use client";

import React, { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Music, BookOpen, Forward, FileText } from "lucide-react";
import LirikRenderer from "@/components/laguMisa/LirikRenderer";
import SheetMusicModal from "@/components/laguMisa/SheetMusicModal";
import { useRelatedLagu } from "@/hooks/useLaguMisa";
import { formatNomorLagu, getCategoryColor } from "@/utils/laguMisaHelpers";

// Komponen ini sekarang menerima 'lagu' sebagai prop
export default function LaguDetailView({ lagu }) {
  const router = useRouter();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showAllRelated, setShowAllRelated] = useState(false);

  // Hook untuk lagu terkait sekarang menggunakan prop 'lagu'
  const { relatedLagu, loading: loadingRelated } = useRelatedLagu(lagu);

  if (!lagu) {
    // Tampilan jika karena suatu alasan prop 'lagu' tidak ada
    return <div className="text-center py-20">Lagu tidak valid.</div>;
  }

  const badgeText =
    lagu.tipe === "Lainnya"
      ? "Lainnya"
      : formatNomorLagu(lagu.nomorLagu, lagu.tipe);

  return (
    <div className="min-h-screen bg-yellow-50 pb-20">
      <div className="bg-gradient-to-r from-yellow-600 via-amber-600 to-red-800 text-white sticky top-[5.5rem] md:top-[6.5rem] z-20 shadow-md">
        <div className="py-4">
          <div className="container mx-auto max-w-7xl px-4">
            <div className="flex items-center justify-between">
              <button
                onClick={() => router.back()}
                className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg transition-colors duration-200 border border-white/20"
              >
                <ArrowLeft size={18} />
                <span className="font-medium">Kembali</span>
              </button>
              <div className="flex items-center gap-3">
                <div className="bg-white text-red-800 text-sm px-2.5 py-1 rounded-full font-medium shadow-sm">
                  {badgeText}
                </div>
                <h2 className="text-white text-lg font-medium truncate max-w-xs hidden md:block">
                  {lagu.judul}
                </h2>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto max-w-4xl px-4 py-8">
        <div className="bg-white rounded-lg shadow-lg overflow-hidden border border-gray-100">
          <div className="p-6 md:p-8 pb-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-yellow-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                {badgeText}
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
                {lagu.sheetMusicUrl && (
                  <button
                    onClick={() => setIsModalOpen(true)}
                    className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2 bg-red-700 text-white ..."
                  >
                    <FileText size={16} />
                    <span className="font-medium">Lihat Partitur</span>
                  </button>
                )}
              </div>
            </div>
          </div>
          <div className="px-6 md:px-8 py-4">
            <LirikRenderer
              lirik={lagu.lirik ? lagu.lirik.replace(/\\n/g, "\n") : ""}
            />
          </div>
        </div>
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
                {showAllRelated ? "Tampilkan Lebih Sedikit" : "Lihat Semua"}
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
                      <div
                        className={`mt-2 px-2 py-0.5 rounded-full text-xs inline-block text-white ${getCategoryColor(
                          relatedLagu.kategori
                        )}`}
                      >
                        {relatedLagu.kategori}
                      </div>
                    </div>
                  </Link>
                ))}
            </div>
          )}
        </div>
      </div>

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
}
