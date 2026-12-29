"use client";

import { useEffect, useRef, useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { db } from "@/config/firebase";
import { collection, query, orderBy, onSnapshot } from "firebase/firestore";
import { Search, BookText, ChevronDown, ChevronUp } from "lucide-react";
import { generateSlug } from "@/lib/utils/seoHelpers";
import anime from "animejs/lib/anime.es.js";

export default function KumpulanDoaPage({ initialPrayers = [] }) {
  const [prayers, setPrayers] = useState(initialPrayers);
  const [loading, setLoading] = useState(initialPrayers.length === 0);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortConfig, setSortConfig] = useState({
    key: "createdAt",
    direction: "descending",
  });
  const [showAll, setShowAll] = useState(false);
  const [expandedCards, setExpandedCards] = useState(new Set());
  const [originalScrollPositions, setOriginalScrollPositions] = useState(
    new Map()
  );
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;
  const listRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);

  useEffect(() => {
    if (initialPrayers.length === 0) {
      setLoading(true);
    }
    let unsub;
    try {
      const q = query(collection(db, "prayers"), orderBy("createdAt", "desc"));
      unsub = onSnapshot(
        q,
        (snapshot) => {
          const data = snapshot.docs
            .map((doc) => ({ id: doc.id, ...doc.data() }))
            .filter(
              (d) =>
                typeof d.title === "string" && typeof d.content === "string"
            );
          setPrayers(data);
          setLoading(false);
        },
        (err) => {
          setLoading(false);
        }
      );
    } catch (err) {
      setLoading(false);
    }

    // Add animations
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

    return () => {
      if (unsub) unsub();
    };
  }, []);

  const filteredPrayers = useMemo(() => {
    let items = [...prayers];
    if (searchTerm) {
      const lower = searchTerm.toLowerCase();
      items = items.filter(
        (d) =>
          (d.title && d.title.toLowerCase().includes(lower)) ||
          (d.content && d.content.toLowerCase().includes(lower))
      );
    }
    if (sortConfig.key === "createdAt") {
      items.sort((a, b) => {
        const aVal = a.createdAt?.seconds || 0;
        const bVal = b.createdAt?.seconds || 0;
        if (sortConfig.direction === "ascending") return aVal - bVal;
        return bVal - aVal;
      });
    } else if (sortConfig.key === "title") {
      items.sort((a, b) => {
        if (!a.title) return 1;
        if (!b.title) return -1;
        if (sortConfig.direction === "ascending")
          return a.title.localeCompare(b.title);
        return b.title.localeCompare(a.title);
      });
    }
    return items;
  }, [prayers, searchTerm, sortConfig]);

  const totalPages = Math.ceil(filteredPrayers.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentPrayers = filteredPrayers.slice(startIndex, endIndex);

  useEffect(() => {
    setCurrentPage(1);
    setExpandedCards(new Set());
  }, [searchTerm]);

  const handlePageChange = (page) => {
    setCurrentPage(page);
    setExpandedCards(new Set());

    if (listRef.current) {
      listRef.current.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  const toggleCardExpansion = (doaId) => {
    setExpandedCards((prev) => {
      const newSet = new Set(prev);
      const isCurrentlyExpanded = newSet.has(doaId);

      if (isCurrentlyExpanded) {
        newSet.delete(doaId);

        if (window.innerWidth >= 1024) {
          const originalPosition = originalScrollPositions.get(doaId);
          if (originalPosition !== undefined) {
            setTimeout(() => {
              window.scrollTo({
                top: originalPosition,
                behavior: "smooth",
              });
            }, 100);

            setOriginalScrollPositions((prev) => {
              const newMap = new Map(prev);
              newMap.delete(doaId);
              return newMap;
            });
          }
        }
      } else {
        newSet.add(doaId);

        if (window.innerWidth >= 1024) {
          setOriginalScrollPositions((prev) => {
            const newMap = new Map(prev);
            newMap.set(doaId, window.scrollY);
            return newMap;
          });

          setTimeout(() => {
            const cardElement = document.querySelector(
              `[data-doa-id="${doaId}"]`
            );
            if (cardElement) {
              const rect = cardElement.getBoundingClientRect();
              const viewportHeight = window.innerHeight;
              const cardHeight = rect.height;
              const offset = (viewportHeight - cardHeight) / 2;

              window.scrollTo({
                top: window.scrollY + rect.top - offset,
                behavior: "smooth",
              });
            }
          }, 250);
        }
      }
      return newSet;
    });
  };

  return (
    <div className="min-h-screen bg-yellow-50">
      <div className="relative mt-4 md:mt-2 h-64 sm:h-72 md:h-80 lg:h-96 xl:h-[24rem] overflow-hidden">
        <Image
          src="/bg-gereja.webp"
          alt="Background Hero Kumpulan Doa"
          fill
          className="object-cover filter opacity-80"
          sizes="100vw"
          priority
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#fcedc6]/35 via-[#261A00]/61 to-[#fcedc6]/35"></div>
        <div className="absolute inset-0 bg-black/25"></div>

        <div className="absolute inset-0 opacity-20 hidden sm:block">
          <div className="absolute top-4 sm:top-6 md:top-10 right-4 sm:right-6 md:right-10 w-16 sm:w-24 md:w-32 h-16 sm:h-24 md:h-32 border-2 border-white/30 rounded-full"></div>
          <div className="absolute bottom-12 sm:bottom-16 md:bottom-20 left-4 sm:left-6 md:left-10 w-12 sm:w-18 md:w-24 h-12 sm:h-18 md:h-24 border-2 border-white/20 rounded-full"></div>
          <div className="absolute top-1/2 left-1/4 w-8 sm:w-12 md:w-16 h-8 sm:h-12 md:h-16 border border-white/25 rounded-lg rotate-45"></div>
          <div className="absolute bottom-1/3 right-1/4 w-10 sm:w-16 md:w-20 h-10 sm:h-16 md:h-20 border border-white/15 rounded-lg rotate-12"></div>
        </div>

        <div className="relative z-10 h-full flex items-center justify-center px-3 sm:px-4 md:px-6">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="max-w-3xl mx-auto">
              <div className="mb-4 sm:mb-6">
                <div ref={titleRef}>
                  <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-3 sm:mb-4 leading-tight drop-shadow-lg flex items-center justify-center gap-3">
                    Doa Katolik
                  </h1>
                  <div className="h-0.5 sm:h-1 w-16 sm:w-20 md:w-24 bg-yellow-300 mx-auto mb-4 sm:mb-6"></div>
                </div>
                <div ref={subtitleRef}>
                  <p className="text-sm sm:text-base md:text-lg lg:text-xl text-white/95 mb-6 sm:mb-8 max-w-3xl mx-auto leading-relaxed drop-shadow-md px-3 sm:px-4">
                    Temukan berbagai doa harian, devosi, dan doa-doa penting
                  </p>
                </div>
              </div>

              <div className="w-full max-w-xl md:max-w-2xl mx-auto mt-4">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Cari judul atau isi doa..."
                    className="bg-white w-full pl-8 sm:pl-10 md:pl-12 pr-2 sm:pr-3 md:pr-4 py-2 sm:py-2.5 md:py-3 lg:py-4 text-gray-800 rounded-full shadow-lg focus:outline-none focus:ring-2 focus:ring-red-300 text-xs sm:text-sm md:text-base"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                  <Search
                    className="absolute left-2 sm:left-3 md:left-4 top-1/2 -translate-y-1/2 text-gray-400"
                    size={16}
                  />
                  {searchTerm && (
                    <div className="absolute -bottom-8 left-0 right-0 text-center">
                      <div className="inline-flex items-center space-x-2 text-sm text-yellow-100 bg-black/20 px-3 py-1 rounded-full backdrop-blur-sm">
                        <div className="w-2 h-2 bg-yellow-300 rounded-full animate-pulse"></div>
                        <span className="font-medium">
                          {filteredPrayers.length > 0
                            ? `${filteredPrayers.length} doa ditemukan`
                            : "Tidak ada doa yang cocok"}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div ref={listRef}>
          {loading ? (
            <div className="text-gray-500 text-center py-16">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-[#AD7E2D] mb-4"></div>
              <div>Memuat doa...</div>
            </div>
          ) : filteredPrayers.length === 0 ? (
            <div className="text-gray-500 text-center py-16">
              <BookText className="w-16 h-16 mx-auto mb-4 text-gray-300" />
              <div className="text-lg mb-2">
                {searchTerm ? "Tidak ada doa yang cocok" : "Belum ada doa"}
              </div>
              {searchTerm && (
                <div className="text-sm">
                  Coba gunakan kata kunci yang berbeda
                </div>
              )}
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 auto-rows-max">
                {currentPrayers.map((doa, idx) => {
                  const isExpanded = expandedCards.has(doa.id);
                  return (
                    <div
                      key={`${doa.id}-${searchTerm}-${sortConfig.key}-${sortConfig.direction}`}
                      data-doa-id={doa.id}
                      className={`doa-card bg-white border rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden self-start ${
                        isExpanded
                          ? "border-[#AD7E2D] shadow-2xl lg:scale-[1.02] lg:z-10 relative"
                          : "border-yellow-200"
                      }`}
                    >
                      <div
                        className="p-6 cursor-pointer select-none hover:bg-gray-50/50 transition-colors duration-200"
                        onClick={() => toggleCardExpansion(doa.id)}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-start gap-3 flex-1">
                            <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-[#AD7E2D] to-[#8B2E2F] rounded-lg flex items-center justify-center">
                              <BookText className="w-4 h-4 text-white" />
                            </div>
                            <h2 className="text-xl font-bold text-[#AD7E2D] leading-tight flex-1">
                              {doa.title}
                            </h2>
                          </div>
                          <div className="flex-shrink-0 ml-3">
                            {isExpanded ? (
                              <ChevronUp className="w-5 h-5 text-gray-400 hover:text-[#AD7E2D] transition-colors" />
                            ) : (
                              <ChevronDown className="w-5 h-5 text-gray-400 hover:text-[#AD7E2D] transition-colors" />
                            )}
                          </div>
                        </div>
                      </div>

                      <div
                        className={`overflow-hidden transition-all duration-500 ease-in-out ${
                          isExpanded
                            ? "max-h-[2000px] opacity-100"
                            : "max-h-0 opacity-0"
                        }`}
                      >
                        <div className="px-6 pb-6 border-t border-gray-100/80">
                          <div className="pt-4 text-gray-700 leading-relaxed whitespace-pre-line text-sm">
                            {doa.content}
                          </div>
                          <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between text-xs">
                            <span className="text-gray-400">
                              Klik judul untuk menutup
                            </span>
                            <Link
                              href={`/kumpulan-doa/${generateSlug(doa.title) || doa.id}`}
                              className="font-semibold text-[#8B2E2F] hover:underline"
                            >
                              Buka Halaman Doa →
                            </Link>
                          </div>
                        </div>
                      </div>
                      <div className="px-6 py-2.5 bg-amber-50/50 border-t border-yellow-100 flex justify-end">
                        <Link
                          href={`/kumpulan-doa/${generateSlug(doa.title) || doa.id}`}
                          className="text-xs font-medium text-[#795900] hover:text-[#8B2E2F] transition-colors"
                        >
                          Baca Halaman Penuh →
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>

              {totalPages > 1 && (
                <div className="mt-12 mb-8">
                  <div className="flex flex-col items-center space-y-4">
                    {/* Mobile Pagination */}
                    <div className="flex sm:hidden items-center justify-between w-full max-w-sm space-x-3">
                      <button
                        onClick={() => handlePageChange(currentPage - 1)}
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
                        onClick={() => handlePageChange(currentPage + 1)}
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
                        onClick={() => handlePageChange(currentPage - 1)}
                        disabled={currentPage === 1}
                        className={`px-3 py-2 rounded-lg text-sm cursor-pointer font-medium transition-colors ${
                          currentPage === 1
                            ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                            : "bg-gradient-to-r from-[#FCEDC6] to-[#FCE6B4] text-[#261A00] border border-yellow-200 hover:bg-[#FC696D] hover:text-white hover:border-[#FC696D]"
                        }`}
                      >
                        Sebelumnya
                      </button>

                      {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                        (page) => {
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
                            if (
                              page === totalPages - 1 &&
                              currentPage < totalPages - 3
                            ) {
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
                              onClick={() => handlePageChange(page)}
                              className={`px-3 py-2 rounded-lg text-sm cursor-pointer font-medium transition-colors ${
                                currentPage === page
                                  ? "bg-[#FC696D] text-white border-[#FC696D]"
                                  : "bg-gradient-to-r from-[#FCEDC6] to-[#FCE6B4] text-[#261A00] border border-yellow-200 hover:bg-[#FC696D] hover:text-white hover:border-[#FC696D]"
                              }`}
                            >
                              {page}
                            </button>
                          );
                        }
                      )}

                      {/* Next Button */}
                      <button
                        onClick={() => handlePageChange(currentPage + 1)}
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
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
