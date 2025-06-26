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
  Clock,
  Church,
  Phone,
  Navigation,
} from "lucide-react";
import anime from "animejs/lib/anime.es.js";
import { useEvents } from "@/hooks/useEvents";



const ChurchCard = ({ church, index }) => {
  const cardRef = useRef(null);

  useEffect(() => {
    if (cardRef.current) {
      anime({
        targets: cardRef.current,
        translateY: [50, 0],
        opacity: [0, 1],
        easing: "easeOutExpo",
        duration: 800,
        delay: index * 150,
      });
    }
  }, [index]);

  return (
    <div
      ref={cardRef}
      className="group bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 border border-gray-100"
      style={{ opacity: 0, transform: "translateY(50px)" }}
    >
      {/* Header with church name and icon */}
      <div className="relative bg-gradient-to-r from-[#8B2E2F] to-[#AD7E2D] p-6 text-white">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-white/20 rounded-full">
            <Church className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-bold">{church.name}</h3>
            <p className="text-yellow-200 text-sm">{church.denomination}</p>
            {/* Church image below name */}
            <div className="mt-3">
              {church.imageUrl ? (
                <img
                  src={church.imageUrl}
                  alt={church.name}
                  className="w-full h-[180px] object-cover rounded-lg border border-white shadow"
                />
              ) : (
                <div className="w-full h-[180px] flex items-center justify-center bg-white/20 rounded-lg border border-white">
                  <ImageIcon className="w-12 h-12 text-yellow-100" />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Location */}
        <div className="flex items-start gap-3 mb-4">
          <MapPin className="w-5 h-5 text-gray-500 mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-gray-700 text-sm leading-relaxed">{church.address}</p>
            <p className="text-gray-500 text-xs mt-1">
              Jarak: {church.distance} dari ITERA
            </p>
          </div>
        </div>

        {/* Contact */}
        

        {/* Mass Schedule */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <Clock className="w-5 h-5 text-gray-500" />
            <h4 className="font-semibold text-gray-900">Jadwal Misa</h4>
          </div>
          <div className="space-y-2">
            {church.massSchedule.map((schedule, idx) => (
              <div
                key={idx}
                className="flex justify-between items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <span className="text-sm font-medium text-gray-900">
                  {schedule.day}
                </span>
                <span className="text-sm text-gray-600">{schedule.time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex gap-3 mb-0">
          <a
            href={church.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 bg-[#FCEDC6] hover:bg-[#FC696D] hover:text-white text-[#795900] px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 flex items-center justify-center gap-2"
          >
            <Navigation className="w-4 h-4" />
            Petunjuk Arah
          </a>
          {church.website && (
            <a
              href={church.website}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 flex items-center justify-center gap-2"
            >
              <Eye className="w-4 h-4" />
              Website
            </a>
          )}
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

export default function JadwalMisaPage() {
  const { events: allEvents, loading, error } = useEvents();
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const churchSectionRef = useRef(null);
  const itemsPerPage = 9;
  const [searchTerm, setSearchTerm] = useState("");
  const [sortConfig, setSortConfig] = useState({
    key: "createdAt",
    direction: "descending",
  });
  const [currentPage, setCurrentPage] = useState(1);

  // Data gereja-gereja di sekitar ITERA
  const churches = [
    {
      id: 1,
      name: "Gereja Katedral TanjungKarang, Kristus Raja",
      denomination: "Katolik",
      address: "Jl. Kota Raja No.14, Gn. Sari, Kec. Tj. Karang Pusat, Kota Bandar Lampung, Lampung 35128",
      distance: "11,4 km",
      phone: "(0721) 253456",
      imageUrl: "/jadwalMisa/kristusRaja.jpg", // Ganti dengan URL gambar yang sesuai

      mapsUrl: "https://maps.app.goo.gl/HfLNhsyF2NWET5vw6",
      massSchedule: [
        { day: "Sabtu", time: "16:30 WIB" },
        { day: "Minggu Pagi 1", time: "06:30 WIB" },
        { day: "Minggu Pagi 2", time: "08:30 WIB" },
        { day: "Minggu Sore", time: "16:30 WIB" }
        
      ]
    },
    {
      id: 2,
      name: "Gereja Katolik Paroki Santo Yohanes Rasul, Kedaton",
      denomination: "Katolik",
      address: "Jl. Tupai No.49, Sidodadi, Kec. Kedaton, Kota Bandar Lampung, Lampung 35123",
      distance: "9,8 km",
      phone: "(0721) 267890",
      imageUrl: "/jadwalMisa/kedaton.jpg", // Ganti dengan URL gambar yang sesuai

      mapsUrl: "https://maps.app.goo.gl/k6Yk5r1nHSJPgBr18",
      massSchedule: [
        { day: "Sabtu", time: "16:30 WIB" },
        { day: "Minggu Pagi 1", time: "06:30 WIB" },
        { day: "Minggu Pagi 2", time: "09:00 WIB" },
        { day: "Minggu Sore", time: "16:30 WIB" }
      ]
    },
    {
      id: 3,
      name: "Gereja Katolik Santa Maria Immaculata, Stasi Way Kandis",
      denomination: "Katolikx",
      address: "Jl. Cempaka 4 No.3, Way Kandis, Kec. Tj. Senang, Kota Bandar Lampung, Lampung 35141",
      distance: "5,3 km",
      phone: "(0721) 781234",
      imageUrl: "/jadwalMisa/wayKandis.jpg", // Ganti dengan URL gambar yang sesuai

      mapsUrl: "https://maps.app.goo.gl/ve97bLmLg9TepLg89",
      massSchedule: [
        { day: "Sabtu", time: "17:00 WIB" },
        { day: "Minggu", time: "07:00 WIB" }
      ]
    },
    {
      id: 4,
      name: "Gereja Katolik Santo Andreas Rasul, Margo Agung",
      denomination: "Katolik",
      address: "Jl. Margo Agung, Marga Kaya, Jati Agung, South Lampung Regency, Lampung 35365",
      distance: "10,4 km",
      phone: "(0721) 345678",
      imageUrl: "/jadwalMisa/margoAgung.jpg", // Ganti dengan URL gambar yang sesuai
      mapsUrl: "https://maps.app.goo.gl/qJze2XbdxxWSvGpT8",
      massSchedule: [
        { day: "Minggu", time: "07:30 WIB" }
      ]
    },
    {
      id: 5,
      name: "Gereja Katolik Stasi Santa Maria, Margo Lestari",
      denomination: "Katolik",
      address: "Margo Lestari, Kec. Jati Agung, Kabupaten Lampung Selatan, Lampung 35365",
      distance: "7,5 km",
      phone: "(0721) 567890",
      imageUrl: "/jadwalMisa/lestari.jpg", // Ganti dengan URL gambar yang sesuai
      mapsUrl: "https://maps.app.goo.gl/VfYxn27QkHSpxkcY8",
      massSchedule: [
        { day: "Minggu", time: "07:30 WIB" },
        
      ]
    }
  ];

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

    // Animate church section when it comes into view
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          anime({
            targets: churchSectionRef.current,
            opacity: [0, 1],
            translateY: [30, 0],
            easing: "easeOutExpo",
            duration: 800,
          });
        }
      },
      { threshold: 0.1 }
    );

    if (churchSectionRef.current) {
      observer.observe(churchSectionRef.current);
    }

    return () => observer.disconnect();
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
      {/* Hero Section */}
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
                Jadwal Misa
              </h1>
              <div className="h-1 w-16 sm:w-24 md:w-32 bg-yellow-300 mx-auto mb-4 sm:mb-6"></div>
            </div>

            <div
              ref={subtitleRef}
              style={{ opacity: 0, transform: "translateY(20px)" }}
            >
              <p className="text-lg sm:text-xl md:text-2xl text-yellow-100 mb-6 sm:mb-8 leading-relaxed px-4">
                Berikut adalah jadwal misa gereja-gereja yang berlokasi di sekitar <br />
                <span className="font-bold">KMK St. Thomas Aquinas ITERA</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Churches Section */}
      <div
        ref={churchSectionRef}
        className="py-16 sm:py-20 md:py-24"
        style={{ opacity: 0, transform: "translateY(30px)" }}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Gereja-Gereja Terdekat
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Temukan gereja-gereja di sekitar kampus ITERA dengan jadwal misa yang lengkap
            </p>
          </div>

          {/* Churches Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            {churches.map((church, index) => (
              <ChurchCard key={church.id} church={church} index={index} />
            ))}
          </div>

          {/* Additional Info */}
          <div className="mt-16 text-center">
            <div className="bg-white rounded-xl shadow-lg p-8 max-w-3xl mx-auto">
              <div className="flex items-center justify-center gap-3 mb-4">
                <Church className="w-8 h-8 text-[#8B2E2F]" />
                <h3 className="text-2xl font-bold text-gray-900">
                  Informasi Tambahan
                </h3>
              </div>
              <p className="text-gray-600 leading-relaxed mb-6">
                Untuk informasi lebih lanjut mengenai jadwal misa khusus, perayaan liturgi,
                atau kegiatan gereja lainnya, silakan hubungi langsung gereja yang bersangkutan.
                Pastikan untuk memverifikasi jadwal sebelum datang, karena jadwal dapat berubah
                sewaktu-waktu.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="https://wa.me/6282377197398" target="_blank"
                  className="bg-[#8B2E2F] hover:bg-[#7A2528] text-white px-6 py-3 rounded-lg font-medium transition-colors duration-300 flex items-center justify-center gap-2"
                >
                  <Phone className="w-5 h-5" />
                  Hubungi Kami
                </a>
                
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}