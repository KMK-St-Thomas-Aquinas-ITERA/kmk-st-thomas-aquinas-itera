"use client";

import React, {
  useState,
  useEffect,
  useMemo,
  useRef,
  useCallback,
} from "react";
import Link from "next/link";
import Image from "next/image";
import { useLaguMisa } from "@/hooks/useLaguMisa";
import { filterLagu, getCategoryColor } from "@/lib/utils/laguMisaHelpers";
import LaguMisaCard from "@/components/features/lagu-misa/LaguMisaCard";
import {
  BookOpen,
  Grid,
  List,
  Search,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { db } from "@/config/firebase";
import { collection, getDocs, query, orderBy } from "firebase/firestore";
import { generateKeywords } from "@/lib/utils/seoHelpers";
import anime from "animejs/lib/anime.es.js";

const CategoryScrollBar = ({
  categories,
  selectedCategory,
  onSelectCategory,
}) => {
  const scrollContainerRef = useRef(null);
  const trackRef = useRef(null);
  const buttonRefs = useRef({});
  const indicatorRef = useRef(null);

  const [pillStyle, setPillStyle] = useState({ left: 0, width: 0, ready: false });
  const [indicatorStyle, setIndicatorStyle] = useState({ width: 0, left: 0 });
  const [isScrollable, setIsScrollable] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const activeKey = selectedCategory || "__ALL__";

  const updatePill = useCallback(() => {
    const activeBtn = buttonRefs.current[activeKey];
    const track = trackRef.current;
    if (!activeBtn || !track) return;
    setPillStyle({
      left: activeBtn.offsetLeft,
      width: activeBtn.offsetWidth,
      ready: true,
    });
  }, [activeKey]);

  const calculateIndicator = useCallback(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const { clientWidth, scrollWidth, scrollLeft } = container;
    const canScroll = scrollWidth > clientWidth + 1;
    setIsScrollable(canScroll);

    if (canScroll) {
      const width = (clientWidth / scrollWidth) * clientWidth;
      const maxIndicatorLeft = clientWidth - width;
      const scrollPercentage = scrollLeft / (scrollWidth - clientWidth);
      const left = scrollPercentage * maxIndicatorLeft;
      setIndicatorStyle({ width, left });
    }
  }, []);

  useEffect(() => {
    updatePill();
    const activeBtn = buttonRefs.current[activeKey];
    if (activeBtn && isScrollable) {
      activeBtn.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      });
    }
  }, [activeKey, categories, updatePill, isScrollable]);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const timer = setTimeout(() => {
      updatePill();
      calculateIndicator();
    }, 80);

    const handleResize = () => {
      updatePill();
      calculateIndicator();
    };

    window.addEventListener("resize", handleResize);
    container.addEventListener("scroll", calculateIndicator);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", handleResize);
      container.removeEventListener("scroll", calculateIndicator);
    };
  }, [updatePill, calculateIndicator, categories]);

  const handleDragStart = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);

  const handleDragMove = useCallback(
    (clientX) => {
      if (!isDragging || !scrollContainerRef.current || !indicatorRef.current)
        return;

      const container = scrollContainerRef.current;
      const indicator = indicatorRef.current;
      const rect = indicator.parentElement.getBoundingClientRect();
      const { clientWidth, scrollWidth } = container;
      const indicatorWidth = indicatorStyle.width;

      const relativeX = clientX - rect.left;
      const maxIndicatorLeft = clientWidth - indicatorWidth;
      const newLeft = Math.max(0, Math.min(relativeX, maxIndicatorLeft));
      const scrollPercentage =
        maxIndicatorLeft > 0 ? newLeft / maxIndicatorLeft : 0;

      container.scrollLeft = scrollPercentage * (scrollWidth - clientWidth);
    },
    [isDragging, indicatorStyle.width]
  );

  const handleDragEnd = useCallback(() => {
    setIsDragging(false);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e) => handleDragMove(e.clientX);
    const handleTouchMove = (e) => handleDragMove(e.touches[0].clientX);

    if (isDragging) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleDragEnd);
      window.addEventListener("touchmove", handleTouchMove);
      window.addEventListener("touchend", handleDragEnd);
    }

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleDragEnd);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleDragEnd);
    };
  }, [isDragging, handleDragMove, handleDragEnd]);

  const items = [
    { key: "__ALL__", value: "", label: "Semua Kategori" },
    ...categories.map((cat) => ({ key: cat, value: cat, label: cat })),
  ];

  return (
    <div className="w-full overflow-hidden">
      <div
        ref={scrollContainerRef}
        onScroll={calculateIndicator}
        className="overflow-x-auto hide-scrollbar pb-1.5"
      >
        <div
          ref={trackRef}
          className="relative flex flex-nowrap gap-2 min-w-max"
        >
          {pillStyle.ready && (
            <span
              aria-hidden="true"
              className="absolute top-0 bottom-0 left-0 z-10 rounded-full bg-[#8B2E2F] shadow-sm transition-[transform,width] duration-300 ease-out pointer-events-none"
              style={{
                width: `${pillStyle.width}px`,
                transform: `translateX(${pillStyle.left}px)`,
              }}
            />
          )}

          {items.map((item) => {
            const isActive = activeKey === item.key;
            return (
              <button
                key={item.key}
                ref={(el) => {
                  buttonRefs.current[item.key] = el;
                }}
                type="button"
                className={`px-3.5 py-1.5 rounded-full text-xs md:text-sm font-medium transition-colors duration-200 whitespace-nowrap cursor-pointer ${
                  isActive
                    ? pillStyle.ready
                      ? "relative z-20 text-white"
                      : "relative z-20 bg-[#8B2E2F] text-white shadow-md"
                    : "relative z-0 bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
                onClick={() => onSelectCategory(item.value)}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {isScrollable && (
        <div
          onMouseDown={handleDragStart}
          onTouchStart={handleDragStart}
          className="w-full h-1.5 bg-gray-200 rounded-full mt-1.5 relative cursor-pointer"
        >
          <div
            ref={indicatorRef}
            className="absolute h-1.5 bg-[#8B2E2F] rounded-full pointer-events-none"
            style={{
              width: `${indicatorStyle.width}px`,
              transform: `translateX(${indicatorStyle.left}px)`,
            }}
          />
        </div>
      )}
    </div>
  );
};

export default function LaguMisaPage({ initialLaguMisa = [] }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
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
    const searchTitle = searchTerm ? ` - Pencarian: ${searchTerm}` : "";

    const title = `${baseTitle}${categoryTitle}${searchTitle} | KMK St. Thomas Aquinas ITERA`;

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
  }, [selectedCategory, searchTerm]);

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

  // Reset page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, selectedCategory]);

  const filteredLagu = useMemo(
    () => filterLagu(laguMisa, searchTerm, selectedCategory, [], false),
    [laguMisa, searchTerm, selectedCategory]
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
    setSearchTerm("");
    setCurrentPage(1);
  };

  // Pagination Component
  const Pagination = ({ currentPage, totalPages, onPageChange }) => {
    if (totalPages <= 1) return null;

    return (
      <nav
        aria-label="Navigasi halaman lagu misa"
        className="mt-10 mb-8 flex justify-center"
      >
        <div className="inline-flex items-center gap-1 p-1.5 rounded-full bg-[#F5EFE2] border border-[#261A00]/10">
          <button
            type="button"
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-150 ${
              currentPage === 1
                ? "text-[#261A00]/25 cursor-not-allowed"
                : "text-[#4A3F32] hover:bg-[#261A00]/8 hover:text-[#261A00] cursor-pointer"
            }`}
            aria-label="Halaman sebelumnya"
          >
            <ChevronLeft
              className="w-4 h-4"
              strokeWidth={1.6}
              aria-hidden="true"
            />
          </button>

          <span
            aria-hidden="true"
            className="w-px h-4 bg-[#261A00]/12 mx-0.5"
          />

          <div className="flex items-center gap-1">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
              const showPage =
                page === 1 ||
                page === totalPages ||
                Math.abs(page - currentPage) <= 1;

              if (!showPage) {
                if (page === 2 && currentPage > 3) {
                  return (
                    <span
                      key={page}
                      className="w-7 text-center text-xs text-[#7A6C5D] select-none"
                    >
                      …
                    </span>
                  );
                }
                if (page === totalPages - 1 && currentPage < totalPages - 2) {
                  return (
                    <span
                      key={page}
                      className="w-7 text-center text-xs text-[#7A6C5D] select-none"
                    >
                      …
                    </span>
                  );
                }
                return null;
              }

              return (
                <button
                  key={page}
                  type="button"
                  onClick={() => onPageChange(page)}
                  className={`min-w-[2rem] h-8 px-2 rounded-full text-sm font-medium tabular-nums transition-colors duration-150 cursor-pointer ${
                    currentPage === page
                      ? "bg-[#8B2E2F] text-[#FFF8EB]"
                      : "text-[#4A3F32] hover:bg-[#261A00]/6"
                  }`}
                  aria-label={`Halaman ${page}`}
                  aria-current={currentPage === page ? "page" : undefined}
                >
                  {page}
                </button>
              );
            })}
          </div>

          <span
            aria-hidden="true"
            className="w-px h-4 bg-[#261A00]/12 mx-0.5"
          />

          <button
            type="button"
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-150 ${
              currentPage === totalPages
                ? "text-[#261A00]/25 cursor-not-allowed"
                : "text-[#4A3F32] hover:bg-[#261A00]/8 hover:text-[#261A00] cursor-pointer"
            }`}
            aria-label="Halaman berikutnya"
          >
            <ChevronRight
              className="w-4 h-4"
              strokeWidth={1.6}
              aria-hidden="true"
            />
          </button>
        </div>
      </nav>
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
      <div className="min-h-screen bg-[#FBF7EE] pb-2">
        <div className="relative mt-4 md:mt-2 h-64 sm:h-72 md:h-80 lg:h-96 overflow-hidden">
          <Image
            src="/bg-lagumisa.webp"
            alt="Background Hero Lagu Misa"
            fill
            className="object-cover"
            sizes="100vw"
            priority
          />

          <div className="absolute inset-0 bg-[#1A1206]/55" />

          <div className="relative z-10 h-full flex items-center justify-center px-3 sm:px-4 md:px-6">
            <div className="container mx-auto max-w-7xl text-center">
              <div ref={titleRef}>
                <h1 className="font-playfair text-3xl sm:text-4xl md:text-5xl font-semibold text-[#FFF8EB] mb-3 sm:mb-4 leading-tight">
                  {selectedCategory
                    ? `Lagu ${selectedCategory}`
                    : "Lagu Misa"}
                </h1>
                <div className="h-[2px] w-14 sm:w-20 bg-[#E8D5A3] mx-auto mb-4 sm:mb-5" />
              </div>
              <div ref={subtitleRef}>
                <p className="text-sm sm:text-base md:text-lg text-[#FFF8EB]/90 mb-5 sm:mb-6 max-w-2xl mx-auto leading-relaxed px-3 sm:px-4 text-pretty">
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

        <div className="bg-[#FBF7EE]/95 backdrop-blur-sm border-b border-[#E6D6B0] py-3.5 sticky top-14 sm:top-16 md:top-20 z-20">
          <div className="container mx-auto max-w-7xl px-4">
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-3.5">
              {/* Bagian Kiri: Opsi Tampilan */}
              <div className="flex items-center gap-3 flex-shrink-0">
                <div className="flex items-center border border-[#E6D6B0] rounded-full overflow-hidden bg-white p-0.5">
                  <button
                    type="button"
                    className={`p-1.5 rounded-full transition-colors cursor-pointer ${
                      viewMode === "grid"
                        ? "bg-[#8B2E2F] text-[#FFF8EB]"
                        : "text-[#5C4E3E] hover:bg-[#FAF3E0]"
                    }`}
                    onClick={() => setViewMode("grid")}
                    aria-label="Tampilan Grid"
                  >
                    <Grid size={16} />
                  </button>
                  <button
                    type="button"
                    className={`p-1.5 rounded-full transition-colors cursor-pointer ${
                      viewMode === "list"
                        ? "bg-[#8B2E2F] text-[#FFF8EB]"
                        : "text-[#5C4E3E] hover:bg-[#FAF3E0]"
                    }`}
                    onClick={() => setViewMode("list")}
                    aria-label="Tampilan Daftar"
                  >
                    <List size={16} />
                  </button>
                </div>
              </div>

              {/* Bagian Kanan: Filter Kategori dengan animasi & scrollbar seperti Departemen */}
              <CategoryScrollBar
                categories={categories}
                selectedCategory={selectedCategory}
                onSelectCategory={setSelectedCategory}
              />
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="container mx-auto max-w-7xl px-4 py-7 md:py-9">
          <header className="mb-7 md:mb-8 pb-4 border-b border-[#E6D6B0] flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <p className="inline-flex items-center gap-2 text-xs font-semibold text-[#8B2E2F] mb-1.5">
                <span
                  aria-hidden="true"
                  className="w-4 h-[1.5px] bg-[#D4AF37] rounded-full"
                />
                <span>
                  {selectedCategory ? "Kategori Liturgi" : "Koleksi Liturgi"}
                </span>
              </p>
              <div className="flex items-baseline flex-wrap gap-x-3 gap-y-1">
                <h2 className="font-playfair text-2xl md:text-3xl font-semibold text-[#261A00] leading-tight">
                  {selectedCategory
                    ? `Lagu ${selectedCategory}`
                    : "Semua Lagu Misa"}
                </h2>
                {!loading && (
                  <span className="text-xs sm:text-sm font-medium text-[#8C7A5E] tabular-nums">
                    ({filteredLagu.length} lagu)
                  </span>
                )}
              </div>
            </div>

            {(selectedCategory || searchTerm) && (
              <button
                type="button"
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white border border-[#E6D6B0] text-xs sm:text-sm font-medium text-[#8B2E2F] hover:bg-[#8B2E2F] hover:text-[#FFF8EB] hover:border-[#8B2E2F] transition-colors duration-200 cursor-pointer self-start sm:self-end mt-1 sm:mt-0 sm:mb-0.5 shadow-[0_1px_2px_rgba(121,89,0,0.06)]"
                onClick={resetFilters}
              >
                <span>Lihat semua lagu</span>
              </button>
            )}
          </header>

          {/* Content Grid/Table */}
          {!loading ? (
            filteredLagu.length > 0 ? (
              <>
                {viewMode === "grid" ? (
                  <div className="grid-cols-dynamic">
                    {currentItems.map((lagu) => (
                      <LaguMisaCard key={lagu.id} lagu={lagu} />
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
        </div>
      </div>
    </>
  );
}
