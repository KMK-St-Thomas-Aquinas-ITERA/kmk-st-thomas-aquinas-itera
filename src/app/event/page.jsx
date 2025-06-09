"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Calendar, MapPin, Users, Eye, ImageIcon } from "lucide-react";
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
          // Tampilkan placeholder jika tidak ada gambar
          <div className="w-full h-full flex items-center justify-center">
            <ImageIcon className="w-12 h-12 text-gray-300" />
          </div>
        )}
        {/* Badge kategori */}
        <div className="absolute top-4 left-4 bg-[#FC696D] text-white px-3 py-1 rounded-full text-sm font-medium">
          {event.category}
        </div>

        {/* Overlay dengan informasi tambahan */}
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

const FilterButton = ({ category, isActive, onClick, count }) => (
  <button
    onClick={() => onClick(category)}
    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 whitespace-nowrap ${
      isActive
        ? "bg-[#FC696D] text-white shadow-md"
        : "bg-gray-100 hover:bg-gray-200 text-gray-700"
    }`}
  >
    {category === "all" ? "Semua" : category}
    <span className="ml-2 opacity-75">({count})</span>
  </button>
);

export default function EventPage() {
  const { events: allEvents, loading, error } = useEvents();
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [filteredEvents, setFilteredEvents] = useState(galleryData);
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);

  const categories = [
    "all",
    ...new Set(allEvents.map((item) => item.category)),
  ];

  const getCategoryCount = (category) => {
    if (category === "all") return allEvents.length;
    return allEvents.filter((item) => item.category === category).length;
  };

  useEffect(() => {
    if (!loading) {
      if (selectedCategory === "all") {
        setFilteredEvents(allEvents);
      } else {
        setFilteredEvents(
          allEvents.filter((item) => item.category === selectedCategory)
        );
      }
    }
  }, [selectedCategory, allEvents, loading]);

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

  return (
    <div className="min-h-screen bg-yellow-50">
      {/* Hero Section */}
      <div
        ref={heroRef}
        className="relative bg-gradient-to-br from-[#8B2E2F] to-[#AD7E2D] text-white py-16 sm:py-20 md:py-24 overflow-hidden"
        style={{ opacity: 0 }}
      >
        {/* Background Pattern */}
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

        {/* Decorative Elements */}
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

      {/* Main Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="mb-6 sm:mb-8">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            Dokumentasi Kegiatan
          </h2>
          <div className="flex flex-wrap gap-2 sm:gap-3 mb-4 sm:mb-6 overflow-x-auto pb-2">
            {categories.map((category) => (
              <FilterButton
                key={category}
                category={category}
                isActive={selectedCategory === category}
                onClick={setSelectedCategory}
                count={getCategoryCount(category)}
              />
            ))}
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="bg-gray-200 h-96 rounded-xl animate-pulse"
              ></div>
            ))}
          </div>
        ) : error ? (
          <div className="text-center py-12 text-red-500">
            Gagal memuat data event. Silakan coba lagi.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
            {filteredEvents.map((event, index) => (
              <EventCard key={event.id} event={event} index={index} />
            ))}
          </div>
        )}

        {!loading && filteredEvents.length === 0 && (
          <div className="text-center py-12 bg-white rounded-xl border border-gray-100">
            <div className="w-20 h-20 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
              <Calendar size={40} className="text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">
              Belum Ada Kegiatan
            </h3>
            <p className="text-gray-500">
              Tidak ada kegiatan dalam kategori yang dipilih.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
