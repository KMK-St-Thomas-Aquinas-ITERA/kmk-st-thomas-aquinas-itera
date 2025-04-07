// src\app\lagu-misa\page.jsx
"use client";

import React, { useState, useEffect } from "react";
import { Filter, Music, X, BookOpen, Heart, Grid, List } from "lucide-react";
import Link from "next/link";
import dynamic from "next/dynamic";
import SearchFilter from "@/components/search/SearchFilter";

// Import custom hooks untuk Firebase
import { useSearchLagu, useCategories } from "@/hooks/useLaguMisa";
import { formatNomorLagu, getCategoryColor } from "@/utils/laguMisaHelpers";

// Import LaguMisaCard dengan dynamic loading untuk menghindari masalah hydration
const LaguMisaCard = dynamic(
  () => import("@/components/laguMisaCard/LaguMisaCard"),
  {
    ssr: false,
    loading: () => (
      <div className="rounded-lg bg-gray-100 animate-pulse h-64"></div>
    ),
  }
);

const LaguMisaPage = () => {
  // State untuk UI dan filtering
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [favoriteLagu, setFavoriteLagu] = useState([]);
  const [showFavorites, setShowFavorites] = useState(false);
  const [viewMode, setViewMode] = useState("grid"); // 'grid' atau 'list'
  const [isClient, setIsClient] = useState(false);

  // Mendapatkan data dari Firebase menggunakan custom hooks
  const { categories } = useCategories();
  const { filteredLagu, loading: loadingLagu } = useSearchLagu(
    searchTerm,
    selectedCategory,
    favoriteLagu,
    showFavorites
  );

  // Menandai bahwa kita berada di sisi klien untuk menghindari masalah hydration
  useEffect(() => {
    setIsClient(true);

    // Mendapatkan lagu-lagu favorit dari localStorage
    try {
      const storedFavorites = JSON.parse(
        localStorage.getItem("favoriteLagu") || "[]"
      );
      setFavoriteLagu(storedFavorites);
    } catch (error) {
      console.error("Error mendapatkan favorit dari localStorage:", error);
      setFavoriteLagu([]);
    }
  }, []);

  // Reset filter
  const resetFilters = () => {
    setSearchTerm("");
    setSelectedCategory("");
    setShowFavorites(false);
    setShowFilters(false);
  };

  return (
    <div className="min-h-screen bg-yellow-50 pb-20">
      {/* Hero Section dengan gambar background */}
      <div
        className="relative text-white py-16 md:py-20 bg-cover bg-center"
        style={{
          backgroundImage: `url('/bg-gereja.jpg')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Overlay gradient untuk memastikan teks tetap terbaca */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70"></div>

        <div className="container mx-auto max-w-7xl relative z-10 px-4">
          <div className="flex flex-col items-center justify-center">
            <div className="flex items-center justify-center mb-6">
              <div className="bg-white/10 p-4 rounded-full backdrop-blur-sm">
                <Music size={44} className="text-yellow-300" />
              </div>
            </div>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-center mb-4">
              Lagu Misa
            </h1>
            <p className="text-center text-base md:text-xl max-w-3xl mx-auto text-yellow-100 mb-6 md:mb-8">
              Kumpulan lagu-lagu misa untuk mengiringi perayaan liturgi. Temukan
              lirik lagu sesuai dengan kebutuhan Anda.
            </p>

            {/* Search bar di bagian hero untuk tampilan yang lebih modern */}
            <div className="w-full max-w-xl md:max-w-2xl mx-auto mt-2 md:mt-4">
              <SearchFilter
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                showFilters={showFilters}
                setShowFilters={setShowFilters}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Filter section */}
      {showFilters && (
        <div className="bg-white shadow-md border-b border-gray-200 py-3 md:py-4 sticky top-0 z-10 transition-all duration-300">
          <div className="container mx-auto max-w-7xl px-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 md:gap-4 mb-3">
              <h3 className="font-medium text-gray-700 flex items-center">
                <Filter size={16} className="mr-2 text-red-800" />
                Filter Lagu Misa
              </h3>

              <div className="flex items-center gap-3">
                <button
                  className={`flex items-center gap-1 px-3 py-1.5 text-sm rounded-full ${
                    showFavorites
                      ? "bg-red-800 text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  } transition-colors`}
                  onClick={() => setShowFavorites(!showFavorites)}
                >
                  <Heart size={14} fill={showFavorites ? "#fff" : "none"} />
                  Favorit
                </button>

                <button
                  className="flex items-center gap-1 px-3 py-1.5 text-sm text-gray-700 hover:text-red-800"
                  onClick={resetFilters}
                >
                  <X size={14} />
                  Reset
                </button>

                <div className="border-l border-gray-300 h-6 mx-1"></div>

                <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                  <button
                    className={`p-2 ${
                      viewMode === "grid"
                        ? "bg-red-800 text-white"
                        : "bg-white text-gray-700"
                    }`}
                    onClick={() => setViewMode("grid")}
                    aria-label="Grid view"
                  >
                    <Grid size={18} />
                  </button>
                  <button
                    className={`p-2 ${
                      viewMode === "list"
                        ? "bg-red-800 text-white"
                        : "bg-white text-gray-700"
                    }`}
                    onClick={() => setViewMode("list")}
                    aria-label="List view"
                  >
                    <List size={18} />
                  </button>
                </div>
              </div>
            </div>

            <div className="scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent pb-1 overflow-x-auto">
              <div className="flex flex-nowrap md:flex-wrap gap-2 min-w-max md:min-w-0">
                <button
                  className={`px-3 py-1.5 rounded-full text-sm whitespace-nowrap ${
                    selectedCategory === ""
                      ? "bg-red-800 text-white"
                      : "bg-gray-100 text-gray-800 hover:bg-gray-200"
                  } transition-colors`}
                  onClick={() => setSelectedCategory("")}
                >
                  Semua Kategori
                </button>
                {categories.map((category) => (
                  <button
                    key={category}
                    className={`px-3 py-1.5 rounded-full text-sm whitespace-nowrap ${
                      selectedCategory === category
                        ? `text-white ${getCategoryColor(category)}`
                        : "bg-gray-100 text-gray-800 hover:bg-gray-200"
                    } transition-colors`}
                    onClick={() => setSelectedCategory(category)}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Lagu List Section */}
      <div className="container mx-auto max-w-7xl px-4 py-6 md:py-8">
        <div className="mb-6 md:mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <h2 className="text-xl md:text-2xl font-bold text-gray-800 flex items-center">
            <BookOpen size={24} className="mr-2 text-red-800" />
            {selectedCategory
              ? `Lagu ${selectedCategory}`
              : showFavorites
              ? "Lagu Favorit"
              : "Semua Lagu Misa"}
            <span className="text-gray-500 ml-2 text-lg">
              ({filteredLagu.length})
            </span>
          </h2>

          {(selectedCategory || showFavorites) && (
            <button
              className="text-red-800 hover:text-red-900 text-sm font-medium flex items-center"
              onClick={resetFilters}
            >
              Lihat semua lagu
            </button>
          )}
        </div>

        {/* Client-side rendering untuk menghindari hydration errors */}
        {isClient ? (
          loadingLagu ? (
            // Loading state
            <div className="grid-cols-dynamic">
              {[...Array(8)].map((_, index) => (
                <div
                  key={index}
                  className="bg-gray-100 animate-pulse skeleton-pulse h-48 sm:h-56 md:h-64 rounded-lg"
                ></div>
              ))}
            </div>
          ) : filteredLagu.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-lg shadow-sm border border-gray-100">
              <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
                <Music size={32} className="text-gray-400" />
              </div>
              <h3 className="text-xl font-medium text-gray-700 mb-2">
                Tidak ada lagu yang ditemukan
              </h3>
              <p className="text-gray-500 mb-6">
                Coba kata kunci atau filter yang berbeda.
              </p>
              <button
                onClick={resetFilters}
                className="px-4 py-2 bg-red-800 text-white rounded-lg hover:bg-red-900 transition-colors"
              >
                Reset Filter
              </button>
            </div>
          ) : (
            <>
              {viewMode === "grid" ? (
                <div className="grid-cols-dynamic">
                  {filteredLagu.map((lagu) => (
                    <div
                      key={lagu.id}
                      className="transform transition duration-300 hover:-translate-y-1 fade-in"
                      style={{
                        // Tambahkan delay animasi berbeda untuk setiap kartu
                        animationDelay: `${(parseInt(lagu.id) % 10) * 50}ms`,
                      }}
                    >
                      <LaguMisaCard lagu={lagu} />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="bg-white rounded-lg shadow-md border border-gray-100 overflow-hidden overflow-x-auto">
                  <table className="w-full min-w-[600px]">
                    <thead className="bg-gray-50 text-gray-700">
                      <tr>
                        <th className="px-4 py-3 text-left">No.</th>
                        <th className="px-4 py-3 text-left">Judul</th>
                        <th className="px-4 py-3 text-left">Kategori</th>
                        <th className="px-4 py-3 text-right"></th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {filteredLagu.map((lagu) => (
                        <tr
                          key={lagu.id}
                          className="hover:bg-yellow-50 transition-colors"
                        >
                          <td className="px-4 py-3 font-medium text-gray-700">
                            {formatNomorLagu(lagu.nomorLagu)}
                          </td>
                          <td className="px-4 py-3 font-medium text-gray-900">
                            {lagu.judul}
                          </td>
                          <td className="px-4 py-3">
                            <span
                              className={`px-2 py-1 rounded-full text-xs font-medium text-white ${getCategoryColor(
                                lagu.kategori
                              )}`}
                            >
                              {lagu.kategori}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-right">
                            <Link
                              href={`/lagu-misa/${lagu.id}`}
                              className="inline-flex items-center gap-1 px-3 py-1 bg-red-800 hover:bg-red-900 text-white text-sm rounded-full"
                            >
                              Lihat
                            </Link>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </>
          )
        ) : (
          // Loading state sebelum client-side rendering
          <div className="grid-cols-dynamic">
            {[...Array(8)].map((_, index) => (
              <div
                key={index}
                className="bg-gray-100 animate-pulse skeleton-pulse h-48 sm:h-56 md:h-64 rounded-lg"
              ></div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default LaguMisaPage;
