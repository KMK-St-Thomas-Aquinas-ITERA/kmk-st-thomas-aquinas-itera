"use client";

import React, { useState, useEffect, useRef, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Calendar,
  MapPin,
  Users,
  Eye,
  ImageIcon,
  Search,
  ChevronDown,
  ListFilter,
} from "lucide-react";
import anime from "animejs/lib/anime.es.js";
import { galleryData } from "@/lib/galleryData";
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
      className="group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-2xl transition-all duration-500 border border-gray-100"
      style={{ opacity: 0, transform: "translateY(50px)" }}
    >
      <div className="relative h-48 sm:h-56 md:h-64 lg:h-72 overflow-hidden">
        {event.imageUrl ? (
          <Image
            src={event.imageUrl}
            alt={event.title}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-700"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <ImageIcon className="w-12 h-12 text-gray-300" />
          </div>
        )}
        <div className="absolute top-4 left-4 bg-[#FC696D] text-white px-3 py-1 rounded-full text-sm font-medium">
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
            <Link
              href={`/event/${event.id}`}
              className="bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm transition-colors duration-200 flex items-center gap-1"
            >
              <Eye size={12} className="sm:w-3.5 sm:h-3.5" />
              <span className="hidden sm:inline">Lihat Detail</span>
              <span className="sm:hidden">Detail</span>
            </Link>
          </div>
        </div>
      </div>

      <div className="p-4 sm:p-6">
        <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 sm:mb-3 group-hover:text-[#FC696D] transition-colors duration-300 line-clamp-2">
          {event.title}
        </h3>
        <p className="text-gray-600 text-sm leading-relaxed mb-3 sm:mb-4 line-clamp-2 sm:line-clamp-3">
          {event.description ||
            "Dokumentasi kegiatan KMK St. Thomas Aquinas ITERA yang penuh makna dan kebersamaan."}
        </p>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-0">
          <div className="flex items-center gap-2 text-gray-500 text-sm">
            <MapPin size={14} className="flex-shrink-0" />
            <span className="truncate">{event.location || "ITERA"}</span>
          </div>
          <Link
            href={`/event/${event.id}`}
            className="inline-flex items-center justify-center gap-2 bg-[#FCEDC6] hover:bg-[#FC696D] hover:text-white text-[#795900] px-3 sm:px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 w-full sm:w-auto"
          >
            <span className="sm:hidden">Galeri</span>
            <span className="hidden sm:inline">Lihat Galeri</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4"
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

  const pageNumbers = [];
  for (let i = 1; i <= totalPages; i++) {
    pageNumbers.push(i);
  }

  return (
    <nav className="flex justify-center items-center gap-2 mt-12">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="px-3 py-1 text-sm bg-white border rounded-md disabled:opacity-50"
      >
        &laquo; Prev
      </button>
      {pageNumbers.map((number) => (
        <button
          key={number}
          onClick={() => onPageChange(number)}
          className={`px-3 py-1 text-sm border rounded-md ${
            currentPage === number
              ? "bg-red-700 text-white border-red-700"
              : "bg-white"
          }`}
        >
          {number}
        </button>
      ))}
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="px-3 py-1 text-sm bg-white border rounded-md disabled:opacity-50"
      >
        Next &raquo;
      </button>
    </nav>
  );
};

const parseDate = (dateString) => {
  const monthMap = {
    Jan: 0,
    Feb: 1,
    Mar: 2,
    Apr: 3,
    Mei: 4,
    Jun: 5,
    Jul: 6,
    Agu: 7,
    Sep: 8,
    Okt: 9,
    Nov: 10,
    Des: 11,
  };
  const parts = dateString.split(" ");
  if (parts.length !== 3) return new Date(0);
  const day = parseInt(parts[0], 10);
  const month = monthMap[parts[1]];
  const year = parseInt(parts[2], 10);
  return new Date(year, month, day);
};

export default function EventPage() {
  const { events: allEvents, loading, error } = useEvents();
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const itemsPerPage = 9;
  const [searchTerm, setSearchTerm] = useState("");
  const [sortConfig, setSortConfig] = useState({
    key: "createdAt",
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

        if (sortConfig.key === "date") {
          aValue = parseDate(a.date);
          bValue = parseDate(b.date);
        }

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
        className="relative bg-gradient-to-br from-[#8B2E2F] to-[#AD7E2D] text-white py-16 sm:py-20 md:py-24 overflow-hidden"
        style={{ opacity: 0 }}
      >
        <div className="absolute inset-0 opacity-10">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern
                id="eventGrid"
                width="40"
                height="40"
                patternUnits="userSpaceOnUse"
              >
                <circle cx="20" cy="20" r="2" fill="white" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#eventGrid)" />
          </svg>
        </div>

        <div className="absolute top-10 left-10 w-32 h-32 rounded-full bg-white/10 blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-40 h-40 rounded-full bg-yellow-300/20 blur-3xl"></div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <div
              ref={titleRef}
              className="mb-4 sm:mb-6"
              style={{ opacity: 0, transform: "translateY(30px)" }}
            >
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-3 sm:mb-4">
                Galeri Kegiatan
              </h1>
              <div className="h-1 w-16 sm:w-24 md:w-32 bg-yellow-300 mx-auto mb-4 sm:mb-6"></div>
            </div>

            <div
              ref={subtitleRef}
              style={{ opacity: 0, transform: "translateY(20px)" }}
            >
              <p className="text-lg sm:text-xl md:text-2xl text-yellow-100 mb-6 sm:mb-8 leading-relaxed px-4">
                Dokumentasi perjalanan iman dan kebersamaan <br /> KMK St.
                Thomas Aquinas ITERA
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="mb-10 p-6 bg-white rounded-2xl shadow-lg border border-gray-200/50">
          <div className="flex items-center gap-3 mb-4">
            <ListFilter className="text-red-700" size={24} />
            <h2 className="text-xl font-bold text-gray-800">
              Filter & Urutkan Event
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-end">
            <div className="md:col-span-3">
              <label
                htmlFor="search-event"
                className="block text-sm font-semibold text-gray-700 mb-1"
              >
                Cari Event
              </label>
              <div className="relative">
                <Search
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                  size={20}
                />
                <input
                  id="search-event"
                  type="text"
                  placeholder="Ketik judul atau kategori..."
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="w-full pl-11 pr-4 py-2.5 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-[#FC696D] focus:border-transparent transition-shadow"
                />
              </div>
            </div>

            <div className="md:col-span-2">
              <label
                htmlFor="sort-event"
                className="block text-sm font-semibold text-gray-700 mb-1"
              >
                Urutkan Berdasarkan
              </label>
              <div className="relative">
                <select
                  id="sort-event"
                  onChange={handleSortChange}
                  className="w-full appearance-none bg-gray-50 border border-gray-300 rounded-lg py-2.5 px-4 pr-10 focus:outline-none focus:ring-2 focus:ring-[#FC696D] focus:border-transparent transition"
                >
                  <option value="createdAt:descending">
                    Terbaru (Default)
                  </option>
                  <option value="createdAt:ascending">Terlama</option>
                  <option value="title:ascending">Judul (A-Z)</option>
                  <option value="title:descending">Judul (Z-A)</option>
                  <option value="category:ascending">
                    Grup Berdasarkan Kategori
                  </option>
                </select>
                <ChevronDown
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none"
                  size={20}
                />
              </div>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="bg-gray-200 h-96 rounded-xl animate-pulse"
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
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {groupedItems[category].map((event, index) => (
                    <EventCard key={event.id} event={event} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : currentItems.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {currentItems.map((event, index) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-white rounded-xl">
            <p>Tidak ada event yang cocok dengan kriteria pencarian Anda.</p>
          </div>
        )}

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={paginate}
        />
      </div>
    </div>
  );
}
