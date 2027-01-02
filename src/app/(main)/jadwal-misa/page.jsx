"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ImageIcon, ArrowUpRight, Loader2, MapPin } from "lucide-react";

// ── Church Card ─────────────────────────────────────────────────
const ChurchCard = ({ church, index }) => {
  const [imageLoading, setImageLoading] = useState(true);
  const [imageError, setImageError] = useState(false);

  return (
    <article className="group bg-white rounded-2xl border border-[#E6D6B0] shadow-[0_4px_14px_rgba(121,89,0,0.08)] hover:shadow-[0_12px_28px_rgba(121,89,0,0.15)] hover:-translate-y-1 hover:border-[#AD7E2D]/70 transition-[box-shadow,transform,border-color] duration-200 flex flex-col overflow-hidden">
      {/* Warm gold-to-maroon liturgical top bar */}
      <div
        aria-hidden="true"
        className="h-1 w-full bg-gradient-to-r from-[#D4AF37] via-[#AD7E2D] to-[#8B2E2F]"
      />

      {/* Foto gereja bersih tanpa overlay ikon/teks */}
      <div className="relative w-full aspect-[16/10] overflow-hidden bg-[#F2ECE0]">
        {church.imageUrl && !imageError ? (
          <>
            {imageLoading && (
              <div className="absolute inset-0 flex items-center justify-center bg-[#F2ECE0] z-10">
                <Loader2
                  className="w-5 h-5 text-[#795900]/50 animate-spin"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </div>
            )}
            <Image
              src={church.imageUrl}
              alt={`Gereja ${church.name}`}
              fill
              className={`object-cover transition-opacity duration-300 ${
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
          <div className="w-full h-full flex flex-col items-center justify-center bg-[#F2ECE0] text-[#7A6C5D]">
            <ImageIcon
              className="w-7 h-7 mb-2 opacity-60"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <span className="text-xs">Foto tidak tersedia</span>
          </div>
        )}
      </div>

      {/* Konten kartu */}
      <div className="p-5 sm:p-6 flex flex-col flex-grow bg-gradient-to-b from-white to-[#FFFDF7]">
        {/* Jarak + Nama Gereja + Alamat */}
        <header className="mb-4">
          <p className="inline-flex items-center gap-2 text-xs font-semibold text-[#8B2E2F] tabular-nums mb-2">
            <span
              aria-hidden="true"
              className="w-4 h-[1.5px] bg-[#D4AF37] rounded-full"
            />
            <span>{church.distance} dari ITERA</span>
          </p>
          <h2 className="font-playfair text-lg sm:text-[1.25rem] font-semibold text-[#795900] group-hover:text-[#8B2E2F] transition-colors duration-200 leading-snug text-balance mb-2">
            {church.name}
          </h2>
          <p className="text-xs sm:text-[13px] leading-relaxed text-[#5C4E3E] text-pretty">
            {church.address}
          </p>
        </header>

        {/* Tabel Jadwal Misa */}
        <div className="flex-grow">
          <h3 className="text-[11px] font-semibold text-[#9A8565] mb-2">
            Jadwal Misa
          </h3>
          <dl className="rounded-xl bg-[#FFFDF5] border border-[#E6D6B0]/65 px-3.5 py-0.5 divide-y divide-[#E6D6B0]/50">
            {church.massSchedule.map((schedule, idx) => (
              <div
                key={idx}
                className="py-2 flex items-baseline justify-between gap-3"
              >
                <dt className="text-[13px] text-[#3F3526] leading-snug">
                  {schedule.day}
                </dt>
                <dd className="text-[13px] font-semibold text-[#795900] tabular-nums whitespace-nowrap flex-shrink-0">
                  {schedule.time}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* Footer seragam dengan kartu Doa & Event */}
      <div className="px-5 sm:px-6 py-3.5 bg-gradient-to-r from-[#FAF3E0]/85 to-[#FDF8EB] border-t border-[#E6D6B0]/70 flex items-center justify-between gap-3">
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#795900] min-w-0 truncate">
          <MapPin
            className="w-3.5 h-3.5 flex-shrink-0 text-[#AD7E2D]"
            strokeWidth={1.8}
            aria-hidden="true"
          />
          <span className="truncate">{church.locality}</span>
        </span>
        <a
          href={church.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#8B2E2F] hover:bg-[#702223] text-xs font-medium text-[#FFF8EB] transition-colors duration-200 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B2E2F] focus-visible:ring-offset-2 touch-manipulation whitespace-nowrap"
          aria-label={`Petunjuk arah ke ${church.name}`}
        >
          <span>Petunjuk Arah</span>
          <ArrowUpRight
            className="w-3.5 h-3.5"
            strokeWidth={1.8}
            aria-hidden="true"
          />
        </a>
      </div>
    </article>
  );
};

// ── Main Page ───────────────────────────────────────────────────
export default function JadwalMisaPage() {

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
        { day: "Misa Harian (Senin - Jumat)", time: "06:00 WIB" },
        { day: "Misa Sabtu", time: "16:30 WIB" },
        { day: "Misa Minggu Pagi 1", time: "06:30 WIB" },
        { day: "Misa Minggu Pagi 2", time: "08:30 WIB" },
        { day: "Misa Minggu Sore", time: "16:30 WIB" },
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
        { day: "Misa Harian (Senin - Jumat)", time: "05:45 WIB" },
        { day: "Misa Sabtu", time: "16:30 WIB" },
        { day: "Misa Minggu Pagi 1", time: "06:30 WIB" },
        { day: "Misa Minggu Pagi 2", time: "09:00 WIB" },
        { day: "Misa Minggu Sore", time: "16:30 WIB" },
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
        {
          day: "Misa Harian (Senin - Jumat, kecuali Jumat Pertama)",
          time: "05:30 WIB",
        },
        { day: "Misa Jumat Pertama", time: "18:00 WIB" },
        { day: "Misa Sabtu", time: "17:00 WIB" },
        { day: "Misa Minggu", time: "07:00 WIB" },
      ],
    },
    {
      id: 4,
      name: "Gereja Katolik Paroki Ratu Damai, Teluk Betung",
      address:
        "Jl. Ikan Kakap, Pesawahan, Kec. Telukbetung Selatan, Kota Bandar Lampung, Lampung 35223",
      locality: "Bandar Lampung",
      postalCode: "35223",
      lat: -5.4472,
      lng: 105.2625,
      distance: "15,2 km",
      imageUrl: "/jadwalMisa/ratuDamai.webp",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=Gereja+Ratu+Damai+Teluk+Betung+Bandar+Lampung",
      massSchedule: [
        { day: "Misa Sabtu", time: "18:00 WIB" },
        { day: "Misa Minggu Pagi 1", time: "06:30 WIB" },
        { day: "Misa Minggu Pagi 2", time: "09:00 WIB" },
        { day: "Misa Minggu Sore", time: "17:00 WIB" },
      ],
    },
    {
      id: 5,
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
      massSchedule: [{ day: "Misa Minggu", time: "07:30 WIB" }],
    },
    {
      id: 6,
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
      massSchedule: [{ day: "Misa Minggu", time: "07:30 WIB" }],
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
        ...(c.imageUrl
          ? { image: `https://kmk.ukm.itera.ac.id${c.imageUrl}` }
          : {}),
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

  return (
    <div className="min-h-screen bg-[#FBF7EE]">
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
          className="object-cover"
          sizes="100vw"
          priority
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-[#1A1206]/55" />

        {/* Teks */}
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center px-4 text-center">
          <div>
            <h1 className="font-playfair text-3xl sm:text-4xl md:text-5xl font-semibold text-[#FFF8EB] mb-3 sm:mb-4 leading-tight">
              Jadwal Misa
            </h1>
            <div className="h-[2px] w-14 sm:w-20 bg-[#E8D5A3] mx-auto mb-4 sm:mb-5" />
          </div>
          <div>
            <p className="text-sm sm:text-base md:text-lg text-[#FFF8EB]/90 max-w-2xl mx-auto leading-relaxed px-4 text-pretty">
              Daftar Gereja Katolik &amp; Jadwal Misa terdekat dari kawasan{" "}
              <span className="font-medium text-white">
                ITERA, Way Huwi, Sukarame, Jati Agung, Kedaton, dan Bandar Lampung
              </span>
            </p>
          </div>
        </div>
      </div>

      {/* Last Updated */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-end pt-6 pb-4">
          <p className="text-xs sm:text-sm text-[#6B5D4D] tabular-nums">
            Terakhir diperbarui 31/12/2026
          </p>
        </div>
      </div>

      {/* ── Church Section ── */}
      <div className="py-2">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8">
            {churches.map((church, index) => (
              <ChurchCard key={church.id} church={church} index={index} />
            ))}
          </div>

          {/* Additional Info */}
          <aside
            aria-labelledby="informasi-tambahan-heading"
            className="mt-12 sm:mt-16 pb-16"
          >
            <div className="max-w-4xl mx-auto border-t border-[#261A00]/12 pt-8 sm:pt-10 flex flex-col md:flex-row md:items-start md:justify-between gap-6 md:gap-12">
              <div className="max-w-xl">
                <h2
                  id="informasi-tambahan-heading"
                  className="font-playfair text-xl sm:text-2xl font-medium text-[#261A00] mb-3"
                >
                  Informasi Tambahan
                </h2>
                <p className="text-sm sm:text-[15px] leading-relaxed text-[#4A3F32] text-pretty">
                  Untuk informasi lebih lanjut mengenai jadwal misa khusus,
                  perayaan liturgi, atau kegiatan gereja lainnya, silakan
                  hubungi langsung gereja yang bersangkutan. Pastikan untuk
                  memverifikasi jadwal sebelum datang, karena jadwal dapat
                  berubah sewaktu-waktu.
                </p>
              </div>

              <div className="flex-shrink-0 md:pt-1">
                <a
                  href="https://www.instagram.com/kmkitera"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#8B2E2F] hover:bg-[#732324] active:bg-[#5E1C1D] text-[#FFF8EB] px-5 py-2.5 rounded-lg text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B2E2F] focus-visible:ring-offset-2 touch-manipulation"
                  aria-label="Hubungi KMK St. Thomas Aquinas ITERA via Instagram"
                >
                  <span>Hubungi Kami</span>
                  <ArrowUpRight
                    className="w-4 h-4"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}