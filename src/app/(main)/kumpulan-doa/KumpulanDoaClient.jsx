"use client";

import { useEffect, useRef, useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { db } from "@/config/firebase";
import { collection, query, orderBy, onSnapshot } from "firebase/firestore";
import {
  Search,
  BookText,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
} from "lucide-react";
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
    <div className="min-h-screen bg-[#FBF7EE]">
      <div className="relative mt-4 md:mt-2 h-64 sm:h-72 md:h-80 lg:h-96 overflow-hidden">
        <Image
          src="/bg-gereja.webp"
          alt="Background Hero Kumpulan Doa"
          fill
          className="object-cover"
          sizes="100vw"
          priority
        />

        <div className="absolute inset-0 bg-[#1A1206]/55" />

        <div className="relative z-10 h-full flex items-center justify-center px-3 sm:px-4 md:px-6">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="max-w-3xl mx-auto">
              <div className="mb-4 sm:mb-6">
                <div ref={titleRef}>
                  <h1 className="font-playfair text-3xl sm:text-4xl md:text-5xl font-semibold text-[#FFF8EB] mb-3 sm:mb-4 leading-tight">
                    Doa Katolik
                  </h1>
                  <div className="h-[2px] w-14 sm:w-20 bg-[#E8D5A3] mx-auto mb-4 sm:mb-5" />
                </div>
                <div ref={subtitleRef}>
                  <p className="text-sm sm:text-base md:text-lg text-[#FFF8EB]/90 mb-5 sm:mb-6 max-w-2xl mx-auto leading-relaxed px-3 sm:px-4 text-pretty">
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
                    <div className="absolute -bottom-7 left-0 right-0 text-center">
                      <span className="text-xs sm:text-sm text-[#FFF8EB]/90 font-medium tabular-nums">
                        {filteredPrayers.length > 0
                          ? `${filteredPrayers.length} doa ditemukan`
                          : "Tidak ada doa yang cocok"}
                      </span>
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
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 items-start">
                {currentPrayers.map((doa) => {
                  const isExpanded = expandedCards.has(doa.id);
                  const doaHref = `/kumpulan-doa/${generateSlug(doa.title) || doa.id}/`;
                  return (
                    <article
                      key={`${doa.id}-${searchTerm}-${sortConfig.key}-${sortConfig.direction}`}
                      data-doa-id={doa.id}
                      className={`group doa-card bg-white rounded-2xl border border-l-[4px] overflow-hidden transition-[box-shadow,transform,border-color] duration-200 ${
                        isExpanded
                          ? "border-[#D4AF37]/40 border-l-[#8B2E2F] shadow-[0_12px_30px_rgba(121,89,0,0.12)]"
                          : "border-[#E8DEC8] border-l-[#D4AF37] shadow-[0_2px_10px_rgba(121,89,0,0.06)] hover:shadow-[0_10px_24px_rgba(121,89,0,0.12)] hover:-translate-y-0.5 hover:border-l-[#8B2E2F]"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => toggleCardExpansion(doa.id)}
                        aria-expanded={isExpanded}
                        className="w-full p-5 sm:p-6 text-left cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#8B2E2F]"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <h2 className="font-playfair text-lg sm:text-[1.3rem] font-semibold text-[#261A00] group-hover:text-[#8B2E2F] transition-colors duration-200 leading-snug text-balance">
                            {doa.title}
                          </h2>
                          <span
                            className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-colors duration-200 ${
                              isExpanded
                                ? "bg-[#8B2E2F] text-[#FFF8EB]"
                                : "bg-[#FAF2DD] text-[#795900] group-hover:bg-[#8B2E2F] group-hover:text-[#FFF8EB]"
                            }`}
                          >
                            <ChevronDown
                              className={`w-4 h-4 transition-transform duration-300 ${
                                isExpanded ? "rotate-180" : ""
                              }`}
                              strokeWidth={2}
                              aria-hidden="true"
                            />
                          </span>
                        </div>

                        {!isExpanded && doa.content && (
                          <p className="mt-3 text-sm text-[#5C4E3E] leading-relaxed line-clamp-2 text-pretty">
                            {doa.content}
                          </p>
                        )}
                      </button>

                      {/* Smooth grid-row accordion */}
                      <div
                        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                          isExpanded
                            ? "grid-rows-[1fr] opacity-100"
                            : "grid-rows-[0fr] opacity-0"
                        }`}
                      >
                        <div className="overflow-hidden">
                          <div className="px-5 sm:px-6 pb-6 pt-1 bg-gradient-to-b from-white to-[#FFFDF7]">
                            <div
                              aria-hidden="true"
                              className="w-10 h-[2px] bg-[#D4AF37]/60 rounded-full mb-4"
                            />
                            <div className="text-[#2F2418] leading-[1.85] whitespace-pre-line text-sm sm:text-[15px]">
                              {doa.content}
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="px-5 sm:px-6 py-3.5 bg-[#FAF4E4]/75 border-t border-[#E8DEC8]/70 flex items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => toggleCardExpansion(doa.id)}
                          className="text-xs font-medium text-[#795900] hover:text-[#261A00] transition-colors duration-150 cursor-pointer"
                        >
                          {isExpanded ? "Tutup doa" : "Baca di sini"}
                        </button>
                        <Link
                          href={doaHref}
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-[#D4AF37]/45 text-xs font-medium text-[#8B2E2F] hover:bg-[#8B2E2F] hover:text-[#FFF8EB] hover:border-[#8B2E2F] transition-colors duration-200 shadow-[0_1px_2px_rgba(121,89,0,0.06)]"
                        >
                          <span>Halaman Penuh</span>
                          <ArrowRight
                            className="w-3.5 h-3.5"
                            strokeWidth={1.8}
                            aria-hidden="true"
                          />
                        </Link>
                      </div>
                    </article>
                  );
                })}
              </div>

              {totalPages > 1 && (
                <nav
                  aria-label="Navigasi halaman doa"
                  className="mt-10 mb-8 flex justify-center"
                >
                  <div className="inline-flex items-center gap-1 p-1.5 rounded-full bg-[#F5EFE2] border border-[#261A00]/10">
                    <button
                      type="button"
                      onClick={() => handlePageChange(currentPage - 1)}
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
                      {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                        (page) => {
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
                            if (
                              page === totalPages - 1 &&
                              currentPage < totalPages - 2
                            ) {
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
                              onClick={() => handlePageChange(page)}
                              className={`w-8 h-8 rounded-full text-sm font-medium tabular-nums transition-colors duration-150 cursor-pointer ${
                                currentPage === page
                                  ? "bg-[#8B2E2F] text-[#FFF8EB]"
                                  : "text-[#4A3F32] hover:bg-[#261A00]/6"
                              }`}
                              aria-label={`Halaman ${page}`}
                              aria-current={
                                currentPage === page ? "page" : undefined
                              }
                            >
                              {page}
                            </button>
                          );
                        }
                      )}
                    </div>

                    <span
                      aria-hidden="true"
                      className="w-px h-4 bg-[#261A00]/12 mx-0.5"
                    />

                    <button
                      type="button"
                      onClick={() => handlePageChange(currentPage + 1)}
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
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
