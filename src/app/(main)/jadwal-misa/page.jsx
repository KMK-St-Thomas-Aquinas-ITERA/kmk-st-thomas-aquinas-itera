"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  MapPin,
  Eye,
  ImageIcon,
  Clock,
  Church,
  Instagram,
  ArrowUpRight,
  Navigation as NavIcon,
  Loader2,
} from "lucide-react";
import anime from "animejs/lib/anime.es.js";

// ── Church Card ─────────────────────────────────────────────────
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
    >
      {/* Foto gereja full + overlay nama */}
      <div className="relative w-full h-48 sm:h-56 md:h-64 overflow-hidden">
        {church.imageUrl && !imageError ? (
          <>
            {imageLoading && (
              <div className="absolute inset-0 flex items-center justify-center bg-gray-100 z-10">
                <Loader2 className="w-8 h-8 text-gray-400 animate-spin" />
              </div>
            )}
            <Image
              src={church.imageUrl}
              alt={`Gereja ${church.name}`}
              fill
              className={`object-cover transition-all duration-500 group-hover:scale-105 ${
                imageLoading ? "opacity-0" : "opacity-100"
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

        {/* Overlay gelap + nama gereja */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent z-10" />
        <div className="absolute bottom-0 left-0 right-0 z-20 p-4 sm:p-5">
          <div className="flex justify-center mb-2">
            <div className="p-1.5 sm:p-2 bg-white/20 rounded-full backdrop-blur-sm">
              <Church className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
            </div>
          </div>
          <h3 className="text-white text-sm sm:text-base font-bold leading-tight text-center drop-shadow-md">
            {church.name}
          </h3>
        </div>
      </div>

      {/* Card Content */}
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

        {/* Mass Schedule */}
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

        {/* Action Buttons */}
        <div className="flex flex-col gap-3">
          <a
            href={church.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full bg-[#FCEDC6] hover:bg-[#FC696D] hover:text-white text-[#795900] px-4 py-3 sm:py-4 rounded-lg text-sm font-medium transition-all duration-300 flex items-center justify-center gap-2 touch-manipulation active:scale-95"
            aria-label={`Petunjuk arah ke ${church.name}`}
          >
            <NavIcon className="w-4 h-4" />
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

// ── Main Page ───────────────────────────────────────────────────
export default function JadwalMisaPage() {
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
      locality: "Bandar Lampung",
      postalCode: "35128",
      lat: -5.4126,
      lng: 105.2584,
      distance: "11,4 km",
      imageUrl: "/jadwalMisa/kristusRaja.webp",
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
      locality: "Bandar Lampung",
      postalCode: "35123",
      lat: -5.3853,
      lng: 105.2631,
      distance: "9,8 km",
      imageUrl: "/jadwalMisa/kedaton.webp",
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
      locality: "Bandar Lampung",
      postalCode: "35141",
      lat: -5.3578,
      lng: 105.2861,
      distance: "5,3 km",
      imageUrl: "/jadwalMisa/wayKandis.webp",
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
        "Jl. Margo Agung, Marga Kaya, Kec. Jati Agung, Kabupaten Lampung Selatan, Lampung 35365",
      locality: "Lampung Selatan",
      postalCode: "35365",
      lat: -5.3189,
      lng: 105.3302,
      distance: "10,4 km",
      imageUrl: "/jadwalMisa/margoAgung.webp",
      mapsUrl: "https://maps.app.goo.gl/qJze2XbdxxWSvGpT8",
      massSchedule: [{ day: "Minggu", time: "07:30 WIB" }],
    },
    {
      id: 5,
      name: "Gereja Katolik Stasi Santa Maria, Margo Lestari",
      address:
        "Margo Lestari, Kec. Jati Agung, Kabupaten Lampung Selatan, Lampung 35365",
      locality: "Lampung Selatan",
      postalCode: "35365",
      lat: -5.3354,
      lng: 105.3176,
      distance: "7,5 km",
      imageUrl: "/jadwalMisa/lestari.webp",
      mapsUrl: "https://maps.app.goo.gl/VfYxn27QkHSpxkcY8",
      massSchedule: [{ day: "Minggu", time: "07:30 WIB" }],
    },
  ];

  const churchListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Daftar Gereja Katolik & Jadwal Misa Sekitar ITERA Lampung",
    itemListElement: churches.map((c, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type": "CatholicChurch",
        name: c.name,
        image: `https://kmk.ukm.itera.ac.id${c.imageUrl}`,
        hasMap: c.mapsUrl,
        geo: {
          "@type": "GeoCoordinates",
          latitude: c.lat,
          longitude: c.lng,
        },
        address: {
          "@type": "PostalAddress",
          streetAddress: c.address,
          addressLocality: c.locality,
          addressRegion: "Lampung",
          postalCode: c.postalCode,
          addressCountry: "ID",
        },
      },
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Beranda",
        item: "https://kmk.ukm.itera.ac.id/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Jadwal Misa",
        item: "https://kmk.ukm.itera.ac.id/jadwal-misa/",
      },
    ],
  };

  useEffect(() => {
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(churchListSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* ── Hero Single Image ── */}
      <div className="relative mt-4 md:mt-2 h-48 sm:h-64 md:h-80 lg:h-96 overflow-hidden">
        <Image
          src="/jadwalMisa/herojadwalmisa.webp"
          alt="Jadwal Misa Gereja Katolik Sekitar ITERA Lampung"
          fill
          className="object-cover opacity-75"
          sizes="100vw"
          priority
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/35" />

        {/* Floating Elements */}
        <div className="absolute top-4 sm:top-10 left-4 sm:left-10 w-20 h-20 sm:w-32 sm:h-32 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute bottom-4 sm:bottom-10 right-4 sm:right-10 w-24 h-24 sm:w-40 sm:h-40 rounded-full bg-yellow-300/20 blur-3xl" />

        {/* Teks */}
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center px-4 text-center">
          <div ref={titleRef}>
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-3 sm:mb-4 leading-tight drop-shadow-lg">
              Jadwal Misa
            </h1>
            <div className="h-0.5 sm:h-1 w-16 sm:w-24 bg-yellow-300 mx-auto mb-4 sm:mb-6" />
          </div>
          <div ref={subtitleRef}>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-white/95 max-w-3xl mx-auto leading-relaxed drop-shadow-md px-4">
              Daftar Gereja Katolik & Jadwal Misa terdekat dari kawasan{" "}
              <span className="font-bold">
                ITERA, Way Huwi, Sukarame, Jati Agung, Kedaton, dan Bandar Lampung
              </span>
            </p>
          </div>
        </div>
      </div>

      {/* Last Updated */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-end pt-6 mb-6">
          <div className="bg-white rounded-lg sm:rounded-xl shadow-lg border border-gray-200/50 p-2 sm:p-3 max-w-xs sm:max-w-sm">
            <div className="flex items-center gap-1.5 sm:gap-2">
              <div className="flex items-center justify-center w-4 h-4 sm:w-6 sm:h-6 bg-green-100 rounded-full">
                <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-green-500 rounded-full" />
              </div>
              <span className="text-xs sm:text-sm text-gray-700 font-medium">
                Terakhir diperbarui 11/08/2025
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ── Church Section ── */}
      <div
        ref={churchSectionRef}
        className="py-0 sm:py-2 md:py-2 lg:py-2"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
            {churches.map((church, index) => (
              <ChurchCard key={church.id} church={church} index={index} />
            ))}
          </div>

          {/* Additional Info */}
          <aside
            aria-labelledby="informasi-tambahan-heading"
            className="mt-12 sm:mt-16 mb-14"
          >
            <div className="relative bg-[#FFFEFB] rounded-2xl border border-[#261A00]/10 shadow-[0_2px_12px_rgba(38,26,0,0.05)] max-w-4xl mx-auto overflow-hidden">
              {/* Quiet editorial liturgical top hairline */}
              <span
                aria-hidden="true"
                className="block h-[3px] w-full bg-gradient-to-r from-[#8B2E2F] via-[#AD7E2D] to-[#E8D5A3]"
              />

              <div className="p-6 sm:p-8 md:p-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6 sm:gap-8">
                <div className="flex-1 text-left">
                  <div className="flex items-center gap-3.5 mb-4">
                    <div className="w-11 h-11 rounded-xl bg-[#FDF4DC] border border-[#795900]/12 flex items-center justify-center text-[#8B2E2F] flex-shrink-0">
                      <Church
                        className="w-5 h-5"
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                    </div>
                    <h2
                      id="informasi-tambahan-heading"
                      className="font-playfair text-xl sm:text-2xl font-semibold text-[#261A00] leading-snug text-balance"
                    >
                      Informasi Tambahan
                    </h2>
                  </div>

                  <p className="text-sm sm:text-[0.95rem] leading-[1.7] text-[#3F3526] text-pretty max-w-2xl">
                    Untuk informasi lebih lanjut mengenai jadwal misa khusus,
                    perayaan liturgi, atau kegiatan gereja lainnya, silakan
                    hubungi langsung gereja yang bersangkutan. Pastikan untuk
                    memverifikasi jadwal sebelum datang, karena jadwal dapat
                    berubah sewaktu-waktu.
                  </p>
                </div>

                <div className="md:border-l md:border-[#261A00]/10 md:pl-8 flex flex-col items-stretch md:items-center justify-center gap-2.5 flex-shrink-0">
                  <a
                    href="https://www.instagram.com/kmkitera"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 bg-[#8B2E2F] hover:bg-[#742426] active:bg-[#5E1C1E] text-[#FFF8EB] px-6 py-3.5 rounded-xl font-medium text-sm sm:text-[0.95rem] shadow-[0_2px_8px_rgba(139,46,47,0.2)] hover:shadow-[0_4px_14px_rgba(139,46,47,0.28)] transition-[background-color,box-shadow] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B2E2F] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFEFB] touch-manipulation whitespace-nowrap"
                    aria-label="Hubungi KMK St. Thomas Aquinas ITERA via Instagram"
                  >
                    <Instagram
                      className="w-4 h-4 sm:w-[18px] sm:h-[18px]"
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                    <span>Hubungi Kami</span>
                    <ArrowUpRight
                      className="w-4 h-4 opacity-80"
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                  </a>
                  <span className="text-xs text-[#795900] font-medium text-center">
                    Instagram @kmkitera
                  </span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}