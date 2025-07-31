"use client";

import { useEffect, useRef, useState, useMemo } from "react";
import { db } from "@/config/firebase";
import { collection, query, orderBy, onSnapshot } from "firebase/firestore";
import { Search, BookText, ChevronDown, ChevronUp } from "lucide-react";

export default function KumpulanDoaPage() {
  const [prayers, setPrayers] = useState([]);
  const [loading, setLoading] = useState(true);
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
  const itemsPerPage = 6;
  const listRef = useRef(null);

  useEffect(() => {
    setLoading(true);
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
          setPrayers([]);
          setLoading(false);
        }
      );
    } catch (err) {
      setPrayers([]);
      setLoading(false);
    }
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
      <div className="relative mt-4 md:mt-2 bg-gradient-to-br from-[#8B2E2F] to-[#AD7E2D] text-white py-16 sm:py-20 md:py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern
                id="doaGrid"
                width="40"
                height="40"
                patternUnits="userSpaceOnUse"
              >
                <circle cx="20" cy="20" r="2" fill="white" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#doaGrid)" />
          </svg>
        </div>
        <div className="absolute top-10 left-10 w-32 h-32 rounded-full bg-white/10 blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-40 h-40 rounded-full bg-yellow-300/20 blur-3xl"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <div className="mb-4 sm:mb-6">
              <h4 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4 flex items-center justify-center gap-3">
                <BookText className="w-10 h-10 text-[#FCEDC6]" />
                Kumpulan Doa Katolik
              </h4>
              <div className="h-1 w-16 sm:w-24 md:w-32 bg-yellow-300 mx-auto mb-4 sm:mb-6"></div>
              <p className="text-md sm:text-lg md:text-lg text-yellow-100 mb-6 sm:mb-8 leading-relaxed px-4">
                Temukan berbagai doa harian, devosi, dan doa-doa penting dalam
                tradisi Katolik untuk memperkaya kehidupan spiritual Anda.
              </p>
            </div>
          </div>
          <div className="w-full max-w-xl md:max-w-2xl mx-auto mt-4">
            <div className="relative">
              <input
                type="text"
                placeholder="Cari judul atau isi doa..."
                className="bg-white w-full pl-12 pr-4 py-3 sm:py-4 text-gray-800 rounded-full shadow-lg focus:outline-none focus:ring-2 focus:ring-red-300"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <Search
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                size={20}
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
                          <div className="mt-4 pt-3 border-t border-gray-100">
                            <div className="text-xs text-gray-400 text-center">
                              Klik judul untuk menutup
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {totalPages > 1 && (
                <div className="mt-12 mb-8">
                  <div className="flex flex-col items-center space-y-4">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handlePageChange(currentPage - 1)}
                        disabled={currentPage === 1}
                        className={`px-3 py-2 rounded-lg text-sm cursor-pointer font-medium transition-colors ${
                          currentPage === 1
                            ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                            : "bg-white text-[#8B2E2F] border border-gray-300 hover:bg-[#8B2E2F] hover:text-white hover:border-[#8B2E2F]"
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
                                  ? "bg-[#8B2E2F] text-white"
                                  : "bg-white text-[#8B2E2F] border border-gray-300 hover:bg-[#8B2E2F] hover:text-white hover:border-[#8B2E2F]"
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
                            : "bg-white text-[#8B2E2F] border border-gray-300 hover:bg-[#8B2E2F] hover:text-white hover:border-[#8B2E2F]"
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
