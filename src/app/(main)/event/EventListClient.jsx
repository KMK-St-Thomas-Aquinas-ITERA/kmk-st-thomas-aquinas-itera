"use client";

import React, { useState, useEffect, useRef, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  MapPin,
  ImageIcon,
  Search,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
} from "lucide-react";
import anime from "animejs/lib/anime.es.js";
import { useEvents } from "@/hooks/useEvents";

const EventCard = ({ event }) => {
  const href = `/event/${event.id}/`;

  return (
    <article className="group bg-[#FFFEFB] rounded-xl border border-[#261A00]/10 hover:border-[#261A00]/22 shadow-[0_1px_3px_rgba(38,26,0,0.04)] transition-colors duration-150 overflow-hidden h-full flex flex-col">
      <Link
        href={href}
        className="relative aspect-[16/10] w-full overflow-hidden bg-[#F2ECE0] block"
      >
        {event.imageUrl ? (
          <Image
            src={event.imageUrl}
            alt={event.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-[#7A6C5D]/50">
            <ImageIcon className="w-9 h-9" strokeWidth={1.5} aria-hidden="true" />
          </div>
        )}
      </Link>

      <div className="p-5 sm:p-6 flex flex-col flex-grow">
        <div className="flex items-center flex-wrap gap-x-2 gap-y-1 text-xs mb-2">
          {event.category && (
            <span className="font-medium text-[#795900]">{event.category}</span>
          )}
          {event.category && event.date && (
            <span aria-hidden="true" className="text-[#261A00]/25">
              ·
            </span>
          )}
          {event.date && (
            <time className="text-[#7A6C5D] tabular-nums">{event.date}</time>
          )}
        </div>

        <Link href={href} className="block">
          <h3 className="font-playfair text-lg sm:text-[1.2rem] font-medium text-[#261A00] group-hover:text-[#8B2E2F] transition-colors duration-150 leading-snug mb-2 line-clamp-2 text-balance">
            {event.title}
          </h3>
        </Link>

        <p className="text-[#4A3F32] text-sm leading-relaxed mb-5 line-clamp-3 text-pretty flex-grow">
          {event.description}
        </p>

        <div className="mt-auto pt-4 border-t border-[#261A00]/8 flex items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 text-[#5C4E3E] text-xs min-w-0 flex-1">
            <MapPin
              className="w-3.5 h-3.5 flex-shrink-0 text-[#7A6C5D]"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <span className="truncate">{event.location || "ITERA"}</span>
          </div>
          <Link
            href={href}
            className="inline-flex items-center gap-1 text-xs sm:text-sm font-medium text-[#8B2E2F] hover:text-[#681F20] transition-colors duration-150 flex-shrink-0 whitespace-nowrap"
          >
            <span>Lihat Galeri</span>
            <ArrowRight
              className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
              strokeWidth={1.6}
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
};

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  if (totalPages <= 1) return null;

  return (
    <nav
      aria-label="Navigasi halaman kegiatan"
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
          <ChevronLeft className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
        </button>

        <span aria-hidden="true" className="w-px h-4 bg-[#261A00]/12 mx-0.5" />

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
                className={`w-8 h-8 rounded-full text-sm font-medium tabular-nums transition-colors duration-150 cursor-pointer ${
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

        <span aria-hidden="true" className="w-px h-4 bg-[#261A00]/12 mx-0.5" />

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
          <ChevronRight className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
        </button>
      </div>
    </nav>
  );
};

const parseDate = (dateString) => {
  if (!dateString) return new Date(0);
  
  const monthMap = {
    Jan: 0, Januari: 0,
    Feb: 1, Februari: 1,
    Mar: 2, Maret: 2,
    Apr: 3, April: 3,
    Mei: 4, May: 4,
    Jun: 5, Juni: 5,
    Jul: 6, Juli: 6,
    Agu: 7, Agustus: 7,
    Sep: 8, September: 8,
    Okt: 9, Oktober: 9,
    Nov: 10, November: 10,
    Des: 11, Desember: 11,
  };
  
  // Handle format "12 Oktober 2023" atau "12 Okt 2023"
  const parts = dateString.trim().split(" ");
  if (parts.length !== 3) return new Date(0);
  
  const day = parseInt(parts[0], 10);
  const monthName = parts[1];
  const year = parseInt(parts[2], 10);
  
  const month = monthMap[monthName];
  if (month === undefined) return new Date(0);
  
  return new Date(year, month, day);
};

export default function EventPage({ initialEvents = [] }) {
  const { events: liveEvents, loading: hookLoading, error } = useEvents();
  const allEvents = liveEvents.length > 0 ? liveEvents : initialEvents;
  const loading = allEvents.length === 0 && hookLoading;
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const itemsPerPage = 6;
  const [searchTerm, setSearchTerm] = useState("");
  const [sortConfig, setSortConfig] = useState({
    key: "date",
    direction: "descending",
  });
  const [currentPage, setCurrentPage] = useState(1);

  const categories = [
    "all",
    ...new Set(allEvents.map((item) => item.category)),
  ];

  useEffect(() => {
    anime({
      targets: heroRef.current,
      opacity: [0, 1],
      easing: "easeOutExpo",
      duration: 1000,
    });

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

  const processedEvents = useMemo(() => {
    let processableItems = [...allEvents];

    if (searchTerm) {
      const lowercasedFilter = searchTerm.toLowerCase();
      processableItems = processableItems.filter(
        (item) =>
          (item.title && item.title.toLowerCase().includes(lowercasedFilter)) ||
          (item.category &&
            item.category.toLowerCase().includes(lowercasedFilter))
      );
    }

    if (sortConfig.key) {
      processableItems.sort((a, b) => {
        let aValue = a[sortConfig.key];
        let bValue = b[sortConfig.key];

        // Handle date field specifically
        if (sortConfig.key === "date") {
          aValue = parseDate(a.date);
          bValue = parseDate(b.date);
          
          // If parsing failed, put invalid dates at the end
          if (aValue.getTime() === 0 && bValue.getTime() !== 0) return 1;
          if (bValue.getTime() === 0 && aValue.getTime() !== 0) return -1;
          if (aValue.getTime() === 0 && bValue.getTime() === 0) return 0;
        }
        
        // Handle string fields (title, category, etc.)
        if (typeof aValue === "string" && typeof bValue === "string") {
          aValue = aValue.toLowerCase();
          bValue = bValue.toLowerCase();
        }

        // Handle null/undefined values
        if (aValue === null || aValue === undefined) return 1;
        if (bValue === null || bValue === undefined) return -1;

        if (aValue < bValue)
          return sortConfig.direction === "ascending" ? -1 : 1;
        if (aValue > bValue)
          return sortConfig.direction === "ascending" ? 1 : -1;
        return 0;
      });
    }
    return processableItems;
  }, [allEvents, searchTerm, sortConfig]);

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = processedEvents.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(processedEvents.length / itemsPerPage);

  const paginate = (pageNumber) => {
    if (pageNumber > 0 && pageNumber <= totalPages) {
      setCurrentPage(pageNumber);
    }
  };

  const groupedItems = useMemo(() => {
    if (sortConfig.key !== "category") return null;
    return currentItems.reduce((acc, event) => {
      const key = event.category;
      if (!acc[key]) acc[key] = [];
      acc[key].push(event);
      return acc;
    }, {});
  }, [currentItems, sortConfig.key]);

  const handleSortChange = (e) => {
    const [key, direction] = e.target.value.split(":");
    setSortConfig({ key, direction });
    setCurrentPage(1);
  };

  return (
    <div className="min-h-screen bg-[#FBF7EE]">
      <div
        ref={heroRef}
        className="relative mt-4 md:mt-2 h-64 sm:h-72 md:h-80 lg:h-96 overflow-hidden"
      >
        <Image
          src="/comp-bg-event.webp"
          alt="Background Hero Event"
          fill
          className="object-cover"
          sizes="100vw"
          priority
        />

        <div className="absolute inset-0 bg-[#1A1206]/55" />

        <div className="relative z-10 h-full flex items-center justify-center px-3 sm:px-4 md:px-6">
          <div className="container mx-auto text-center">
            <div className="text-center max-w-4xl mx-auto">
              <div ref={titleRef}>
                <h1 className="font-playfair text-3xl sm:text-4xl md:text-5xl font-semibold text-[#FFF8EB] mb-3 sm:mb-4 leading-tight px-2">
                  Galeri Kegiatan
                </h1>
                <div className="h-[2px] w-14 sm:w-20 bg-[#E8D5A3] mx-auto mb-4 sm:mb-5" />
              </div>

              <div ref={subtitleRef}>
                <p className="text-sm sm:text-base md:text-lg text-[#FFF8EB]/90 mb-5 sm:mb-6 max-w-2xl mx-auto leading-relaxed px-3 sm:px-4 text-pretty">
                  Dokumentasi Kegiatan KMK St. Thomas Aquinas ITERA
                </p>
              </div>

              <div className="mt-4 sm:mt-6 md:mt-8 w-full max-w-5xl mx-auto px-3 sm:px-4">
                <div className="flex flex-row gap-2 sm:gap-3 md:gap-4 items-center">
                  <div className="relative flex-1 min-w-0">
                    <Search
                      className="absolute left-2 sm:left-3 md:left-4 top-1/2 -translate-y-1/2 text-gray-700 z-10"
                      size={16}
                    />
                    <input
                      type="text"
                      placeholder="Cari kegiatan..."
                      onChange={(e) => {
                        setSearchTerm(e.target.value);
                        setCurrentPage(1);
                      }}
                      className="w-full pl-8 sm:pl-10 md:pl-12 lg:pl-14 pr-2 sm:pr-3 md:pr-4 py-2 sm:py-2.5 md:py-3 bg-white/90 text-gray-900 placeholder-gray-500 border border-white/30 rounded-full focus:outline-none focus:ring-2 focus:ring-yellow-300 transition-colors text-xs sm:text-sm md:text-base backdrop-blur-sm shadow-lg"
                    />
                  </div>

                  <div className="relative flex-shrink-0">
                    <select
                      onChange={handleSortChange}
                      className="appearance-none bg-white/90 text-gray-900 border border-white/30 rounded-full py-2 sm:py-2.5 md:py-3 pl-2 sm:pl-3 md:pl-4 pr-6 sm:pr-8 md:pr-10 focus:outline-none focus:ring-2 focus:ring-yellow-300 cursor-pointer w-auto min-w-[120px] sm:min-w-[160px] md:min-w-[200px] text-xs sm:text-sm md:text-base backdrop-blur-sm shadow-lg"
                    >
                      {/* Opsi dropdown dengan styling baru */}
                      <option
                        className="text-black bg-white"
                        value="date:descending"
                      >
                        Terbaru
                      </option>
                      <option
                        className="text-black bg-white"
                        value="date:ascending"
                      >
                        Terlama
                      </option>
                      <option
                        className="text-black bg-white"
                        value="title:ascending"
                      >
                        Judul (A-Z)
                      </option>
                      <option
                        className="text-black bg-white"
                        value="title:descending"
                      >
                        Judul (Z-A)
                      </option>
                      <option
                        className="text-black bg-white"
                        value="category:ascending"
                      >
                        Kategori
                      </option>
                    </select>
                    <ChevronDown
                      className="absolute right-2 sm:right-3 md:right-4 top-1/2 -translate-y-1/2 text-gray-600 pointer-events-none"
                      size={16}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-3 gap-4 sm:gap-6">
            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                className="bg-gray-200 h-80 rounded-xl animate-pulse"
              ></div>
            ))}
          </div>
        ) : groupedItems ? (
          <div className="space-y-12">
            {Object.keys(groupedItems).map((category) => (
              <div key={category}>
                <h2 className="text-2xl font-bold text-gray-800 mb-4 pb-2 border-b-2 border-red-200">
                  {category}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-3 gap-4 sm:gap-6">
                  {groupedItems[category].map((event, index) => (
                    <EventCard key={event.id} event={event} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : currentItems.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-3 gap-4 sm:gap-6">
            {currentItems.map((event, index) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-yellow-20 rounded-xl">
            <p>Tidak ada event yang cocok dengan kriteria pencarian Anda.</p>
          </div>
        )}

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={paginate}
        />

        {allEvents.length > 0 && (
          <details className="mt-12 bg-white rounded-xl border border-yellow-200 shadow-sm p-5 sm:p-6">
            <summary className="cursor-pointer font-semibold text-[#261A00] text-sm sm:text-base select-none">
              Arsip Cepat Semua Kegiatan ({allEvents.length} Kegiatan)
            </summary>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-2 text-xs sm:text-sm">
              {allEvents.map((ev) => (
                <Link
                  key={ev.id}
                  href={`/event/${ev.id}`}
                  className="text-gray-700 hover:text-red-800 hover:underline truncate py-0.5"
                >
                  {ev.title}
                </Link>
              ))}
            </div>
          </details>
        )}
      </div>
    </div>
  );
}
