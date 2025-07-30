"use client";

import { useEffect, useRef, useState, useMemo } from "react";
import anime from "animejs/lib/anime.es.js";
import { db } from "@/config/firebase";
import {
  collection,
  query,
  orderBy,
  onSnapshot,
} from "firebase/firestore";
import { Search, ChevronDown, BookText, ListFilter } from "lucide-react";

export default function KumpulanDoaPage() {
  const [prayers, setPrayers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortConfig, setSortConfig] = useState({
    key: "createdAt",
    direction: "descending",
  });
  const [showAll, setShowAll] = useState(false);
  const [maxCards, setMaxCards] = useState(6);
  const listRef = useRef(null);

  useEffect(() => {
    setLoading(true);
    let unsub;
    try {
      const q = query(collection(db, "prayers"), orderBy("createdAt", "desc"));
      unsub = onSnapshot(q, (snapshot) => {
        const data = snapshot.docs
          .map((doc) => ({ id: doc.id, ...doc.data() }))
          .filter((d) => typeof d.title === "string" && typeof d.content === "string");
        setPrayers(data);
        setLoading(false);
      }, (err) => {
        setPrayers([]);
        setLoading(false);
      });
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

  useEffect(() => {
    if (listRef.current && !loading) {
      const cards = listRef.current.querySelectorAll(".doa-card");
      if (cards.length > 0) {
        // Reset cards to initial state
        anime.set(cards, {
          translateY: 0,
          opacity: 1,
        });
        
        anime({
          targets: cards,
          translateY: [20, 0],
          opacity: [0, 1],
          easing: "easeOutExpo",
          duration: 600,
          delay: anime.stagger(80),
        });
      }
    }
  }, [filteredPrayers, loading]);

  const handleSortChange = (e) => {
    const [key, direction] = e.target.value.split(":");
    setSortConfig({ key, direction });
  };

  // Responsive maxCards
  useEffect(() => {
    function handleResize() {
      setMaxCards(window.innerWidth < 640 ? 3 : 6);
    }
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="min-h-screen bg-yellow-50">
      <div className="relative bg-gradient-to-br from-[#8B2E2F] to-[#AD7E2D] text-white py-16 sm:py-20 md:py-24 overflow-hidden">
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
            </div>
            <p className="text-md sm:text-lg md:text-xl text-yellow-100 mb-6 sm:mb-8 leading-relaxed px-4">
              Temukan berbagai doa harian, devosi, dan doa-doa penting dalam tradisi Katolik.<br />
              Gunakan fitur pencarian dan urutkan sesuai kebutuhanmu.
            </p>
          </div>
          {/* Filter & Sort Section - now inside header */}
          <div className="w-full max-w-3xl mx-auto mt-8">
            <div className="p-4 sm:p-6 bg-white/90 rounded-2xl shadow-lg border border-gray-200/50 backdrop-blur-md">
              <div className="flex items-center gap-3 mb-4">
                <ListFilter className="text-red-700" size={24} />
                <h2 className="text-md sm:text-lg font-bold text-gray-800">
                  Filter & Urutkan Doa
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="search-doa"
                    className="block text-sm font-semibold text-gray-700 mb-1"
                  >
                    Cari Doa
                  </label>
                  <div className="relative">
                    <Search
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                      size={20}
                    />
                    <input
                      id="search-doa"
                      type="text"
                      placeholder="Ketik judul atau isi doa..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-11 pr-4 py-2.5 border text-bla border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-[#FC696D] focus:border-transparent transition-shadow bg-white"
                    />
                  </div>
                </div>
                <div className="sm:col-span-1">
                  <label
                    htmlFor="sort-doa"
                    className="block text-sm font-semibold text-gray-700 mb-1"
                  >
                    Urutkan Berdasarkan
                  </label>
                  <div className="relative">
                    <select
                      id="sort-doa"
                      onChange={handleSortChange}
                      className="w-full text-black appearance-none bg-gray-50 border border-gray-300 rounded-lg py-2.5 px-4 pr-10 focus:outline-none focus:ring-2 focus:ring-[#FC696D] focus:border-transparent transition"
                      value={`${sortConfig.key}:${sortConfig.direction}`}
                    >
                      <option value="createdAt:descending">Terbaru (Default)</option>
                      <option value="createdAt:ascending">Terlama</option>
                      <option value="title:ascending">Judul (A-Z)</option>
                      <option value="title:descending">Judul (Z-A)</option>
                    </select>
                    <ChevronDown
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none"
                      size={20}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* End Filter & Sort Section */}
        </div>
      </div>

      {/* Search Results Info */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {searchTerm && (
          <div className="mb-6 mt-8 p-4 bg-blue-50 border border-blue-200 rounded-lg max-w-3xl mx-auto">
            <p className="text-blue-800 text-sm">
              {filteredPrayers.length > 0 
                ? `Menampilkan ${filteredPrayers.length} hasil untuk "${searchTerm}"`
                : `Tidak ada hasil untuk "${searchTerm}"`
              }
            </p>
          </div>
        )}
      </div>

      {/* List */}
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
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                {(showAll
                  ? filteredPrayers
                  : filteredPrayers.slice(0, maxCards)
                ).map((doa, idx) => (
                  <div
                    key={`${doa.id}-${searchTerm}-${sortConfig.key}-${sortConfig.direction}`}
                    className="doa-card bg-white border border-yellow-200 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col h-full overflow-hidden"
                  >
                    <div className="p-6 flex-1 flex flex-col">
                      <div className="flex items-start gap-3 mb-4">
                        <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-[#AD7E2D] to-[#8B2E2F] rounded-lg flex items-center justify-center">
                          <BookText className="w-4 h-4 text-white" />
                        </div>
                        <h2 className="text-xl font-bold text-[#AD7E2D] leading-tight flex-1">
                          {doa.title}
                        </h2>
                      </div>
                      {/* Tampilkan seluruh isi doa tanpa line-clamp */}
                      <div className="text-gray-700 leading-relaxed whitespace-pre-line text-sm flex-1 overflow-auto">
                        {doa.content}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              {!showAll && filteredPrayers.length > maxCards && (
                <div className="flex justify-center mt-8">
                  <button
                    onClick={() => setShowAll(true)}
                    className="px-6 py-2 rounded-lg bg-yellow-300 text-[#8B2E2F] font-semibold shadow hover:bg-yellow-400 transition"
                  >
                    Lihat Semua
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}