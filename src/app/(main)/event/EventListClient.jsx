"use client";

import React, { useState, useEffect, useRef, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Calendar,
  MapPin,
  Users,
  ImageIcon,
  Search,
  ChevronDown,
} from "lucide-react";
import anime from "animejs/lib/anime.es.js";
import { useEvents } from "@/hooks/useEvents";

const EventCard = ({ event, index }) => {
  const cardRef = useRef(null);

  useEffect(() => {
    if (cardRef.current) {
      anime({
        targets: cardRef.current,
        translateY: [50, 0],
        opacity: [0, 1],
        easing: "easeOutExpo",
        duration: 800,
        delay: index * 100,
      });
    }
  }, [index]);

  return (
    <div
      ref={cardRef}
      className="group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 border border-gray-100 h-full flex flex-col"
    >
      <div className="relative h-48 overflow-hidden bg-gray-100">
        {event.imageUrl ? (
          <Image
            src={event.imageUrl}
            alt={event.title}
            fill
            className="object-cover transition-transform duration-700"
            sizes="(max-width: 768px) 50vw, (max-width: 1280px) 33vw, 25vw"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-300">
            <ImageIcon className="w-12 h-12 text-gray-300" />
          </div>
        )}
        <div className="absolute top-4 left-4 bg-[#FC696D] text-white px-3 py-1 rounded-full text-xs font-semibold mb-1">
          {event.category}
        </div>

        <div className="absolute bottom-2 sm:bottom-4 left-2 sm:left-4 right-2 sm:right-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm mb-1 sm:mb-2">
            <Calendar size={14} className="sm:w-4 sm:h-4" />
            <span className="truncate">{event.date}</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm">
              <Users size={14} className="sm:w-4 sm:h-4" />
              <span className="hidden sm:inline">
                {event.participants || "50+"} peserta
              </span>
              <span className="sm:hidden">{event.participants || "50+"}+</span>
            </div>
          </div>
        </div>
      </div>

      <div className="p-4 flex flex-col flex-grow">
        <Link href={`/event/${event.id}`}>
          <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 sm:mb-3 group-hover:text-[#FC696D] transition-colors duration-300 line-clamp-2 cursor-pointer hover:text-[#FC696D]">
            {event.title}
          </h3>
        </Link>
        <p className="text-gray-600 text-sm leading-relaxed mb-3 sm:mb-4 line-clamp-2 sm:line-clamp-3">
          {event.description}
        </p>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-3">
          <div className="flex items-center gap-2 text-gray-500 text-sm">
            <MapPin size={14} className="flex-shrink-0" />
            <span className="truncate">{event.location || "ITERA"}</span>
          </div>
          <Link
            href={`/event/${event.id}`}
            className="inline-flex items-center justify-center gap-1 bg-[#FCEDC6] hover:bg-[#FC696D] hover:text-white text-[#795900] px-2 sm:px-3 py-1.5 sm:py-2 rounded-md text-xs sm:text-sm font-medium transition-all duration-300 flex-shrink-0"
          >
            <span className="inline"> Lihat Galeri</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-3 w-3 sm:h-4 sm:w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
};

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
    <div className="min-h-screen bg-yellow-50">
      <div
        ref={heroRef}
        className="relative mt-2 sm:mt-4 md:mt-2 h-64 sm:h-72 md:h-80 lg:h-96 xl:h-[24rem] overflow-hidden"
      >
        <Image
          src="/comp-bg-event.webp"
          alt="Background Hero Event"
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
          <div className="container mx-auto text-center">
            <div className="text-center max-w-4xl mx-auto">
              <div
                ref={titleRef}
                className="mb-3 sm:mb-4 md:mb-6"
              >
                <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-white mb-2 sm:mb-3 md:mb-4 leading-tight drop-shadow-lg px-2">
                  Galeri Kegiatan
                </h1>
                <div className="h-0.5 sm:h-1 w-16 sm:w-20 md:w-24 bg-yellow-300 mx-auto mb-2 sm:mb-3 md:mb-4"></div>
              </div>

              <div ref={subtitleRef}>
                <p className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl text-white/95 mb-3 sm:mb-4 md:mb-6 max-w-3xl mx-auto leading-relaxed drop-shadow-md px-3 sm:px-4">
                  Dokumentasi Kegiatan <br className="sm:hidden" />
                  <span className="hidden sm:inline">
                    <br />
                  </span>
                  KMK St. Thomas Aquinas ITERA
                </p>
              </div>

              <div className="flex justify-center mb-4 sm:mb-6 md:mb-8">
                <div className="w-12 sm:w-16 md:w-20 lg:w-24 h-0.5 sm:h-1 bg-gradient-to-r from-transparent via-white to-transparent rounded-full"></div>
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
