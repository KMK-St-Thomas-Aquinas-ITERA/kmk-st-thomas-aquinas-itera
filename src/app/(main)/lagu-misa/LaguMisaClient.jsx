"use client";

import React, { useState, useEffect, useMemo, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { useLaguMisa } from "@/hooks/useLaguMisa";
import { filterLagu, getCategoryColor } from "@/lib/utils/laguMisaHelpers";
import LaguMisaCard from "@/components/features/lagu-misa/LaguMisaCard";
import { BookOpen, Heart, Grid, List, Search } from "lucide-react";
import { db } from "@/config/firebase";
import { collection, getDocs, query, orderBy } from "firebase/firestore";
import { generateKeywords } from "@/lib/utils/seoHelpers";
import anime from "animejs/lib/anime.es.js";

export default function LaguMisaPage({ initialLaguMisa = [] }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [showFavorites, setShowFavorites] = useState(false);
  const [favoriteIds, setFavoriteIds] = useState([]);
  const [viewMode, setViewMode] = useState("grid");
  const [categories, setCategories] = useState(() =>
    Array.from(
      new Set(initialLaguMisa.map((item) => item.kategori).filter(Boolean))
    )
  );
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const { laguMisa: liveLaguMisa, loading: hookLoading, error } = useLaguMisa();
  const laguMisa = liveLaguMisa.length > 0 ? liveLaguMisa : initialLaguMisa;
  const loading = laguMisa.length === 0 && hookLoading;

  const seoData = useMemo(() => {
    const baseTitle = "Lagu Misa";
    const categoryTitle = selectedCategory ? ` ${selectedCategory}` : "";
    const favoriteTitle = showFavorites ? " Favorit" : "";
    const searchTitle = searchTerm ? ` - Pencarian: ${searchTerm}` : "";

    const title = `${baseTitle}${categoryTitle}${favoriteTitle}${searchTitle} | KMK St. Thomas Aquinas ITERA`;

    const baseDescription =
      "Koleksi lengkap lagu-lagu misa untuk perayaan liturgi Katolik. ";
    const categoryDescription = selectedCategory
      ? `Temukan lagu-lagu kategori ${selectedCategory} `
      : "";
    const searchDescription = searchTerm
      ? `Hasil pencarian untuk "${searchTerm}" `
      : "";
    const description = `${baseDescription}${categoryDescription}${searchDescription}dengan lirik lengkap dan partitur untuk mengiringi perayaan Ekaristi di KMK St. Thomas Aquinas ITERA.`;

    const keywords = generateKeywords(
      [
        "lagu misa",
        "lagu liturgi",
        "lagu katolik",
        "partitur misa",
        "lirik lagu misa",
        "musik liturgi",
        "nyanyian misa",
        "caecilia choir",
        selectedCategory?.toLowerCase(),
        searchTerm?.toLowerCase(),
      ].filter(Boolean)
    );

    return { title, description, keywords };
  }, [selectedCategory, showFavorites, searchTerm]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const laguQuery = query(
          collection(db, "lagu-misa"),
          orderBy("kategori", "asc")
        );
        const snapshot = await getDocs(laguQuery);
        const categorySet = new Set();

        snapshot.docs.forEach((doc) => {
          const data = doc.data();
          if (data.kategori) {
            categorySet.add(data.kategori);
          }
        });

        setCategories(Array.from(categorySet));
      } catch (error) {
        console.error("Error fetching categories:", error);
      }
    };

    fetchCategories();

    anime({
      targets: titleRef.current,
      translateY: [30, 0],
      opacity: [0, 1],
      easing: "easeOutExpo",
      duration: 800,
      delay: 200,
    });

    anime({
      targets: subtitleRef.current,
      translateY: [20, 0],
      opacity: [0, 1],
      easing: "easeOutExpo",
      duration: 800,
      delay: 400,
    });
  }, []);

  useEffect(() => {
    const savedFavorites = localStorage.getItem("favoriteLagu");
    if (savedFavorites) {
      setFavoriteIds(JSON.parse(savedFavorites));
    }
  }, []);

  // Reset page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, selectedCategory, showFavorites]);

  const filteredLagu = useMemo(
    () =>
      filterLagu(
        laguMisa,
        searchTerm,
        selectedCategory,
        favoriteIds,
        showFavorites
      ),
    [laguMisa, searchTerm, selectedCategory, favoriteIds, showFavorites]
  );

  // Pagination logic
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredLagu.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredLagu.length / itemsPerPage);

  const paginate = (pageNumber) => {
    if (pageNumber > 0 && pageNumber <= totalPages) {
      setCurrentPage(pageNumber);
    }
  };

  const resetFilters = () => {
    setSelectedCategory("");
    setShowFavorites(false);
    setSearchTerm("");
    setCurrentPage(1);
  };

  // Pagination Component
  const Pagination = ({ currentPage, totalPages, onPageChange }) => {
    if (totalPages <= 1) return null;

    return (
      <div className="mt-12 mb-8">
        <div className="flex flex-col items-center space-y-4">
          {/* Mobile Pagination */}
          <div className="flex sm:hidden items-center justify-between w-full max-w-sm space-x-3">
            <button
              onClick={() => onPageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className={`flex-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                currentPage === 1
                  ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                  : "bg-gradient-to-r from-[#FCEDC6] to-[#FCE6B4] text-[#261A00] border border-yellow-200 hover:bg-[#FC696D] hover:text-white"
              }`}
            >
              ‹ Sebelumnya
            </button>

            <div className="flex items-center gap-1 px-3 py-2 bg-[#FC696D] text-white rounded-lg text-sm font-medium min-w-[60px] justify-center">
              <span>{currentPage}</span>
              <span className="text-red-200">/</span>
              <span>{totalPages}</span>
            </div>

            <button
              onClick={() => onPageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className={`flex-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                currentPage === totalPages
                  ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                  : "bg-gradient-to-r from-[#FCEDC6] to-[#FCE6B4] text-[#261A00] border border-yellow-200 hover:bg-[#FC696D] hover:text-white"
              }`}
            >
              Selanjutnya ›
            </button>
          </div>

          {/* Desktop Pagination */}
          <div className="hidden sm:flex items-center space-x-2">
            <button
              onClick={() => onPageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className={`px-3 py-2 rounded-lg text-sm cursor-pointer font-medium transition-colors ${
                currentPage === 1
                  ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                  : "bg-gradient-to-r from-[#FCEDC6] to-[#FCE6B4] text-[#261A00] border border-yellow-200 hover:bg-[#FC696D] hover:text-white hover:border-[#FC696D]"
              }`}
            >
              Sebelumnya
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
              const showPage =
                page === 1 ||
                page === totalPages ||
                Math.abs(page - currentPage) <= 1;

              if (!showPage) {
                if (page === 2 && currentPage > 4) {
                  return (
                    <span key={page} className="px-2 text-gray-400">
                      ...
                    </span>
                  );
                }
                if (page === totalPages - 1 && currentPage < totalPages - 3) {
                  return (
                    <span key={page} className="px-2 text-gray-400">
                      ...
                    </span>
                  );
                }
                return null;
              }

              return (
                <button
                  key={page}
                  onClick={() => onPageChange(page)}
                  className={`px-3 py-2 rounded-lg text-sm cursor-pointer font-medium transition-colors ${
                    currentPage === page
                      ? "bg-[#FC696D] text-white border-[#FC696D]"
                      : "bg-gradient-to-r from-[#FCEDC6] to-[#FCE6B4] text-[#261A00] border border-yellow-200 hover:bg-[#FC696D] hover:text-white hover:border-[#FC696D]"
                  }`}
                >
                  {page}
                </button>
              );
            })}

            <button
              onClick={() => onPageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className={`px-3 py-2 rounded-lg text-sm font-medium cursor-pointer transition-colors ${
                currentPage === totalPages
                  ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                  : "bg-gradient-to-r from-[#FCEDC6] to-[#FCE6B4] text-[#261A00] border border-yellow-200 hover:bg-[#FC696D] hover:text-white hover:border-[#FC696D]"
              }`}
            >
              Selanjutnya
            </button>
          </div>
        </div>
      </div>
    );
  };

  if (error) {
    return (
      <div className="min-h-screen bg-yellow-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-red-600 mb-4">Error</h1>
          <p className="text-gray-600">Gagal memuat data lagu misa: {error}</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="min-h-screen bg-yellow-50 pb-2">
        <div className="relative mt-4 md:mt-2 h-64 sm:h-72 md:h-80 lg:h-96 xl:h-[24rem] overflow-hidden">
          <Image
            src="/bg-lagumisa.webp"
            alt="Background Hero Lagu Misa"
            fill
            className="object-cover filter opacity-80"
            sizes="100vw"
            priority
          />

          <div className="absolute inset-0 bg-gradient-to-r from-[#fcedc6]/35 via-[#261A00]/61 to-[#fcedc6]/35"></div>
          <div className="absolute inset-0 bg-black/25"></div>

          <div className="relative z-10 h-full flex items-center justify-center px-3 sm:px-4 md:px-6">
            <div className="container mx-auto max-w-7xl text-center">
              <div ref={titleRef}>
                <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-3 sm:mb-4 md:mb-6 leading-tight drop-shadow-lg">
                  {selectedCategory
                    ? `Lagu ${selectedCategory}`
                    : showFavorites
                    ? "Lagu Favorit"
                    : "Lagu Misa"}
                </h1>
                <div className="h-0.5 sm:h-1 w-16 sm:w-20 md:w-24 bg-yellow-300 mx-auto mb-4 sm:mb-6"></div>
              </div>
              <div ref={subtitleRef}>
                <p className="text-sm sm:text-base md:text-lg lg:text-xl text-white/95 mb-4 sm:mb-6 md:mb-8 max-w-3xl mx-auto leading-relaxed drop-shadow-md px-3 sm:px-4">
                  Kumpulan lagu-lagu misa untuk mengiringi perayaan liturgi
                </p>
              </div>

              <div className="w-full max-w-xl md:max-w-2xl mx-auto mt-4">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Cari nomor, judul, atau lirik lagu..."
                    className="bg-white w-full pl-8 sm:pl-10 md:pl-12 pr-2 sm:pr-3 md:pr-4 py-2 sm:py-2.5 md:py-3 lg:py-4 text-gray-800 rounded-full shadow-lg focus:outline-none focus:ring-2 focus:ring-red-300 text-xs sm:text-sm md:text-base"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                  <Search
                    className="absolute left-2 sm:left-3 md:left-4 top-1/2 -translate-y-1/2 text-gray-400"
                    size={16}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-yellow-50 shadow-md border-b border-gray-200 py-4 sticky top-14 sm:top-16 md:top-20 z-20">
          <div className="container mx-auto max-w-7xl px-4">
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
              {/* Bagian Kiri: Opsi Tampilan & Favorit */}
              <div className="flex items-center gap-3 flex-shrink-0">
                <button
                  className={`flex items-center gap-2 px-4 py-2 text-sm rounded-full cursor-pointer transition-colors ${
                    showFavorites
                      ? "bg-red-800 text-white shadow-md"
                      : "bg-gray-100 hover:bg-gray-200 text-gray-700"
                  }`}
                  onClick={() => setShowFavorites(!showFavorites)}
                >
                  <Heart
                    size={16}
                    fill={showFavorites ? "currentColor" : "none"}
                  />
                  <span>Favorit</span>
                </button>
                <div className="flex items-center border border-gray-200 rounded-full overflow-hidden bg-white">
                  <button
                    className={`p-2 transition-colors ${
                      viewMode === "grid"
                        ? "bg-red-100 text-red-800"
                        : "text-gray-500 hover:bg-gray-100"
                    }`}
                    onClick={() => setViewMode("grid")}
                    aria-label="Tampilan Grid"
                  >
                    <Grid size={18} />
                  </button>
                  <button
                    className={`p-2 transition-colors ${
                      viewMode === "list"
                        ? "bg-red-100 text-red-800"
                        : "text-gray-500 hover:bg-gray-100"
                    }`}
                    onClick={() => setViewMode("list")}
                    aria-label="Tampilan Daftar"
                  >
                    <List size={18} />
                  </button>
                </div>
              </div>

              {/* Bagian Kanan: Filter Kategori (Bisa di-scroll) */}
              <div className="w-full overflow-hidden">
                <div className="scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent pb-1 -mb-1 overflow-x-auto">
                  <div className="flex flex-nowrap gap-2 min-w-max">
                    <button
                      className={`px-4 py-1.5 rounded-full text-sm whitespace-nowrap cursor-pointer transition-colors ${
                        selectedCategory === ""
                          ? "bg-red-800 text-white"
                          : "bg-gray-100 text-gray-800 hover:bg-gray-200"
                      }`}
                      onClick={() => setSelectedCategory("")}
                    >
                      Semua Kategori
                    </button>
                    {categories.map((category) => (
                      <button
                        key={category}
                        className={`px-4 py-1.5 rounded-full text-sm whitespace-nowrap cursor-pointer transition-colors ${
                          selectedCategory === category
                            ? "text-white " + getCategoryColor(category)
                            : "bg-gray-100 text-gray-800 hover:bg-gray-200"
                        }`}
                        onClick={() => setSelectedCategory(category)}
                      >
                        {category}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="container mx-auto max-w-7xl px-4 py-6 md:py-8">
          <div className="mb-6 md:mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
            <h2 className="text-xl md:text-2xl font-bold text-gray-800 flex items-center">
              <BookOpen size={24} className="mr-2 text-red-800" />
              {selectedCategory
                ? `Lagu ${selectedCategory}`
                : showFavorites
                ? "Lagu Favorit"
                : "Semua Lagu Misa"}
            </h2>

            {(selectedCategory || showFavorites) && (
              <button
                className="text-red-800 hover:text-red-900 text-sm font-medium flex items-center cursor-pointer"
                onClick={resetFilters}
              >
                Lihat semua lagu
              </button>
            )}
          </div>

          {/* Content Grid/Table */}
          {!loading ? (
            filteredLagu.length > 0 ? (
              <>
                {viewMode === "grid" ? (
                  <div className="grid-cols-dynamic">
                    {currentItems.map((lagu) => (
                      <LaguMisaCard
                        key={lagu.id}
                        lagu={lagu}
                        favoriteIds={favoriteIds}
                        setFavoriteIds={setFavoriteIds}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="bg-white rounded-lg shadow-lg overflow-hidden border border-gray-200">
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead className="bg-yellow-50 border-b-2 border-yellow-200">
                          <tr>
                            <th className="text-left px-4 py-3 font-semibold text-gray-700">
                              No.
                            </th>
                            <th className="text-left px-4 py-3 font-semibold text-gray-700">
                              Judul
                            </th>
                            <th className="text-left px-4 py-3 font-semibold text-gray-700">
                              Kategori
                            </th>
                            <th className="text-right px-4 py-3 font-semibold text-gray-700">
                              Aksi
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {currentItems.map((lagu, index) => (
                            <tr
                              key={lagu.id}
                              className={`border-b border-gray-100 hover:bg-gray-50 ${
                                index % 2 === 0 ? "bg-white" : "bg-gray-50/50"
                              }`}
                            >
                              <td className="px-4 py-3 text-sm text-gray-600">
                                {lagu.tipe === "Lainnya"
                                  ? "Lainnya"
                                  : `${lagu.tipe} ${lagu.nomorLagu}`}
                              </td>
                              <td className="px-4 py-3 font-medium text-gray-800">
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
                                  className="inline-flex items-center gap-1 px-3 py-1 bg-red-800 hover:bg-red-900 text-white text-sm rounded-full cursor-pointer"
                                >
                                  Lihat
                                </Link>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* Pagination */}
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={paginate}
                />
              </>
            ) : (
              <div className="text-center py-16">
                <div className="text-gray-400 mb-4">
                  <BookOpen size={64} className="mx-auto" />
                </div>
                <h3 className="text-xl font-semibold text-gray-600 mb-2">
                  Tidak ada lagu ditemukan
                </h3>
                <p className="text-gray-500 mb-4">
                  Coba ubah kata kunci pencarian atau filter kategori
                </p>
                <button
                  onClick={resetFilters}
                  className="px-4 py-2 bg-red-800 text-white rounded-lg hover:bg-red-900 transition-colors"
                >
                  Reset Filter
                </button>
              </div>
            )
          ) : (
            <div className="grid-cols-dynamic">
              {[...Array(8)].map((_, index) => (
                <div
                  key={index}
                  className="bg-gray-100 animate-pulse skeleton-pulse h-48 sm:h-56 md:h-64 rounded-lg"
                ></div>
              ))}
            </div>
          )}

          {laguMisa.length > 0 && (
            <details className="mt-12 bg-white rounded-xl border border-yellow-200 shadow-sm p-5 sm:p-6">
              <summary className="cursor-pointer font-semibold text-[#261A00] text-sm sm:text-base select-none">
                Indeks Cepat Seluruh Lagu Misa ({laguMisa.length} Lagu)
              </summary>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-2 text-xs sm:text-sm">
                {laguMisa.map((item) => {
                  const prefix =
                    item.tipe === "Lainnya"
                      ? ""
                      : `${item.tipe} ${item.nomorLagu} — `;
                  return (
                    <Link
                      key={item.id}
                      href={`/lagu-misa/${item.id}`}
                      className="text-gray-700 hover:text-red-800 hover:underline truncate py-0.5"
                    >
                      {prefix}
                      {item.judul}
                    </Link>
                  );
                })}
              </div>
            </details>
          )}
        </div>
      </div>
    </>
  );
}
