"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import {
  MapPin,
  Eye,
  ImageIcon,
  Clock,
  Church,
  Phone,
  Navigation,
  Loader2,
} from "lucide-react";
import anime from "animejs/lib/anime.es.js";

const ChurchCard = ({ church, index }) => {
  const cardRef = useRef(null);
  const [imageLoading, setImageLoading] = useState(true);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    if (cardRef.current) {
      anime({
        targets: cardRef.current,
        translateY: [100, 0],
        opacity: [0, 1],
        easing: "easeOutExpo",
        duration: 100,
      });
    }
  }, [index]);

  return (
    <div
      ref={cardRef}
      className="group bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-200 border border-gray-100 flex flex-col overflow-hidden transform hover:-translate-y-1"
      style={{ opacity: 0, transform: "translateY(50px)" }}
    >
      {/* Header Card - Responsive padding */}
      <div className="relative bg-gradient-to-r from-[#8B2E2F] to-[#AD7E2D] p-4 sm:p-6 text-white text-center">
        <div className="flex justify-center mb-3 sm:mb-4">
          <div className="p-2 sm:p-3 bg-white/20 rounded-full">
            <Church className="w-6 h-6 sm:w-8 sm:h-8" />
          </div>
        </div>
        <h3 className="text-lg sm:text-xl font-bold leading-tight mb-1">
          {church.name}
        </h3>
      </div>

      {/* Church Image - Optimized for mobile */}
      <div className="relative w-full h-48 sm:h-56 md:h-64 bg-gray-100">
        {church.imageUrl && !imageError ? (
          <>
            {imageLoading && (
              <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
                <Loader2 className="w-8 h-8 text-gray-400 animate-spin" />
              </div>
            )}
            <Image
              src={church.imageUrl}
              alt={`Gereja ${church.name}`}
              fill
              className={`object-cover transition-opacity duration-300 ${imageLoading ? "opacity-0" : "opacity-100"
                }`}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              priority={index < 2}
              onLoad={() => setImageLoading(false)}
              onError={() => {
                setImageError(true);
                setImageLoading(false);
              }}
            />
          </>
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-gray-50">
            <ImageIcon className="w-10 h-10 sm:w-12 sm:h-12 text-gray-400 mb-2" />
            <span className="text-xs text-gray-500">Foto tidak tersedia</span>
          </div>
        )}
      </div>

      {/* Card Content - Better spacing for mobile */}
      <div className="p-4 sm:p-6 flex flex-col flex-grow">
        {/* Address Section */}
        <div className="flex items-start gap-3 mb-4 sm:mb-6">
          <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500 mt-1 flex-shrink-0" />
          <div className="min-w-0 flex-1">
            <p className="text-gray-700 text-xs sm:text-sm leading-relaxed break-words">
              {church.address}
            </p>
            <p className="text-gray-500 text-xs mt-1 font-medium">
              📍 {church.distance} dari ITERA
            </p>
          </div>
        </div>

        {/* Mass Schedule - Improved mobile layout */}
        <div className="mb-6 flex-grow">
          <div className="flex items-center gap-2 mb-3">
            <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500" />
            <h4 className="font-semibold text-gray-900 text-sm sm:text-base">
              Jadwal Misa
            </h4>
          </div>
          <div className="space-y-2">
            {church.massSchedule.map((schedule, idx) => (
              <div
                key={idx}
                className="flex flex-col sm:flex-row sm:justify-between sm:items-center p-3 bg-gray-50 rounded-lg gap-1 sm:gap-0"
              >
                <span className="text-xs sm:text-sm font-medium text-gray-900">
                  {schedule.day}
                </span>
                <span className="text-xs sm:text-sm text-gray-600 font-mono">
                  {schedule.time}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons - Improved touch targets */}
        <div className="flex flex-col gap-3">
          <a
            href={church.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full bg-[#FCEDC6] hover:bg-[#FC696D] hover:text-white text-[#795900] px-4 py-3 sm:py-4 rounded-lg text-sm font-medium transition-all duration-300 flex items-center justify-center gap-2 touch-manipulation active:scale-95"
            aria-label={`Petunjuk arah ke ${church.name}`}
          >
            <Navigation className="w-4 h-4" />
            <span>Petunjuk Arah</span>
          </a>
          {church.website && (
            <a
              href={church.website}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-3 sm:py-4 rounded-lg text-sm font-medium transition-all duration-300 flex items-center justify-center gap-2 touch-manipulation active:scale-95"
              aria-label={`Kunjungi website ${church.name}`}
            >
              <Eye className="w-4 h-4" />
              <span>Website</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default function JadwalMisaPage() {
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const churchSectionRef = useRef(null);

  // Data gereja-gereja di sekitar ITERA
  const churches = [
    {
      id: 1,
      name: "Gereja Katedral Tanjung Karang, Kristus Raja",
      address:
        "Jl. Kota Raja No.14, Gn. Sari, Kec. Tj. Karang Pusat, Kota Bandar Lampung, Lampung 35128",
      distance: "11,4 km",
      phone: "(0721) 253456",
      imageUrl: "/jadwalMisa/kristusRaja.jpg",
      mapsUrl: "https://maps.app.goo.gl/HfLNhsyF2NWET5vw6",
      massSchedule: [
        { day: "Sabtu", time: "16:30 WIB" },
        { day: "Minggu Pagi 1", time: "06:30 WIB" },
        { day: "Minggu Pagi 2", time: "08:30 WIB" },
        { day: "Minggu Sore", time: "16:30 WIB" },
      ],
    },
    {
      id: 2,
      name: "Gereja Katolik Paroki Santo Yohanes Rasul, Kedaton",
      address:
        "Jl. Tupai No.49, Sidodadi, Kec. Kedaton, Kota Bandar Lampung, Lampung 35123",
      distance: "9,8 km",
      phone: "(0721) 267890",
      imageUrl: "/jadwalMisa/kedaton.jpg",
      mapsUrl: "https://maps.app.goo.gl/k6Yk5r1nHSJPgBr18",
      massSchedule: [
        { day: "Sabtu", time: "16:30 WIB" },
        { day: "Minggu Pagi 1", time: "06:30 WIB" },
        { day: "Minggu Pagi 2", time: "09:00 WIB" },
        { day: "Minggu Sore", time: "16:30 WIB" },
      ],
    },
    {
      id: 3,
      name: "Gereja Katolik Santa Maria Immaculata, Stasi Way Kandis",
      address:
        "Jl. Cempaka 4 No.3, Way Kandis, Kec. Tj. Senang, Kota Bandar Lampung, Lampung 35141",
      distance: "5,3 km",
      phone: "(0721) 781234",
      imageUrl: "/jadwalMisa/wayKandis.jpg",
      mapsUrl: "https://maps.app.goo.gl/ve97bLmLg9TepLg89",
      massSchedule: [
        { day: "Sabtu", time: "17:00 WIB" },
        { day: "Minggu", time: "07:00 WIB" },
      ],
    },
    {
      id: 4,
      name: "Gereja Katolik Santo Andreas Rasul, Margo Agung",
      address:
        "Jl. Margo Agung, Marga Kaya, Jati Agung, South Lampung Regency, Lampung 35365",
      distance: "10,4 km",
      phone: "(0721) 345678",
      imageUrl: "/jadwalMisa/margoAgung.jpg",
      mapsUrl: "https://maps.app.goo.gl/qJze2XbdxxWSvGpT8",
      massSchedule: [{ day: "Minggu", time: "07:30 WIB" }],
    },
    {
      id: 5,
      name: "Gereja Katolik Stasi Santa Maria, Margo Lestari",
      address:
        "Margo Lestari, Kec. Jati Agung, Kabupaten Lampung Selatan, Lampung 35365",
      distance: "7,5 km",
      phone: "(0721) 567890",
      imageUrl: "/jadwalMisa/lestari.jpg",
      mapsUrl: "https://maps.app.goo.gl/VfYxn27QkHSpxkcY8",
      massSchedule: [{ day: "Minggu", time: "07:30 WIB" }],
    },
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

    const timer = setTimeout(() => {
      if (churchSectionRef.current) {
        anime({
          targets: churchSectionRef.current,
          opacity: [0, 1],
          translateY: [30, 0],
          easing: "easeOutExpo",
          duration: 500,
        });
      }
    }, 200);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 to-orange-50">
      {/* Hero Section - Fully responsive */}
      <div
        ref={heroRef}
        className="relative mt-4 md:mt-2 text-white py-12 sm:py-16 md:py-20 lg:py-24 overflow-hidden"
        style={{ opacity: 0 }}
      >
        {/* Gambar background */}
        <Image
          src="/header5.jpg"
          alt="Background Jadwal Misa"
          fill
          className="object-cover object-[center_70%]"
          priority
        />
        {/* Overlay gradient agar teks tetap terbaca */}
        <div className="absolute inset-0 bg-black/40"></div>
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

        {/* Floating Elements */}
        <div className="absolute top-4 sm:top-10 left-4 sm:left-10 w-20 h-20 sm:w-32 sm:h-32 rounded-full bg-white/10 blur-3xl"></div>
        <div className="absolute bottom-4 sm:bottom-10 right-4 sm:right-10 w-24 h-24 sm:w-40 sm:h-40 rounded-full bg-yellow-300/20 blur-3xl"></div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <div
              ref={titleRef}
              style={{ opacity: 0, transform: "translateY(30px)" }}
            >
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 leading-tight">
                Jadwal Misa
              </h1>
              <div className="h-1 w-16 sm:w-24 bg-yellow-300 mx-auto"></div>
            </div>
            <div
              ref={subtitleRef}
              style={{ opacity: 0, transform: "translateY(20px)" }}
            >
              <p className="text-base sm:text-lg md:text-xl mt-6 leading-relaxed px-4">
                Daftar Gereja dan Jadwal Misa di Sekitar{" "}
                <br className="hidden sm:block" />
                <span className="font-bold">Institut Teknologi Sumatera</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Last Updated Card - Positioned at top right below hero */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="flex justify-end pt-6 mb-6 relative z-20">
          <div className="bg-white rounded-lg sm:rounded-xl shadow-lg border border-gray-200/50 p-2 sm:p-3 max-w-xs sm:max-w-sm backdrop-blur-sm">
            <div className="flex items-center gap-1.5 sm:gap-2">
              <div className="flex items-center justify-center w-4 h-4 sm:w-6 sm:h-6 bg-green-100 rounded-full">
                <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-green-500 rounded-full"></div>
              </div>
              <span className="text-xs sm:text-sm text-gray-700 font-medium">
                Terakhir diperbarui 11/08/2025
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Church Section - Enhanced responsive layout */}
      <div
        ref={churchSectionRef}
        className="py-0 sm:py-2 md:py-2 lg:py-2"
        style={{ opacity: 0, transform: "translateY(30px)" }}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Churches Grid - Improved responsive breakpoints */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
            {churches.map((church, index) => (
              <ChurchCard key={church.id} church={church} index={index} />
            ))}
          </div>

          {/* Additional Info - Better mobile layout */}
          <div className="mt-12 sm:mt-16 mb-12">
            <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 max-w-4xl mx-auto">
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-6">
                <div className="p-3 bg-[#8B2E2F]/10 rounded-full">
                  <Church className="w-6 h-6 sm:w-8 sm:h-8 text-[#8B2E2F]" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 text-center sm:text-left">
                  Informasi Tambahan
                </h3>
              </div>
              <p className="text-gray-600 leading-relaxed mb-6 text-center text-sm sm:text-base">
                Untuk informasi lebih lanjut mengenai jadwal misa khusus,
                perayaan liturgi, atau kegiatan gereja lainnya, silakan hubungi
                langsung gereja yang bersangkutan. Pastikan untuk memverifikasi
                jadwal sebelum datang, karena jadwal dapat berubah
                sewaktu-waktu.
              </p>
              <div className="flex justify-center">
                <a
                  href="https://wa.me/6282377197398"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#8B2E2F] hover:bg-[#7A2528] active:bg-[#6B1F22] text-white px-6 py-3 sm:px-8 sm:py-4 rounded-xl font-medium transition-all duration-300 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 touch-manipulation text-sm sm:text-base"
                  aria-label="Hubungi KMK St. Thomas Aquinas ITERA via WhatsApp"
                >
                  <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span>Hubungi Kami</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
