"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect} from "react";
import HeroSection from "@/components/home/HeroSection";
import WelcomeSection from "@/components/home/WelcomeSection";
import TestimonialSection from "@/components/home/TestimonialsSection";
import GallerySection from "@/components/home/GallerySection";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/effect-fade";

export default function HomePage() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeNewsTab, setActiveNewsTab] = useState("#UMUM");

  const latestNews = [
    {
      id: 1,
      title: "Selamat Menempuh Ujian Tengah Semester",
      date: "18 Maret 2024",
      tags: ["#UTS"],
      image: "/imageberita.png",
      content:
        "KMK St. Thomas Aquinas ITERA mengucapkan selamat menghadapi UTS untuk seluruh mahasiswa/i ITERA. Selalu andalkan Tuhan disetiap langkah yang kita ambil.",
      slug: "/berita/detail-berita",
    },
    {
      id: 2,
      title: "Perayaan Paskah 2024",
      date: "15 Maret 2024",
      tags: ["#PASKAH"],
      image: "/imageberita.png",
      content:
        "Mari rayakan Paskah bersama KMK St. Thomas Aquinas ITERA. Jadwal kegiatan dan persiapan perayaan Paskah tahun ini.",
      slug: "/berita/detail-berita",
    },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > 100) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }

      const parallaxBgs = document.querySelectorAll(".parallax-bg");
      parallaxBgs.forEach((bg) => {
        if (currentScrollY < window.innerHeight) {
          const translateY = currentScrollY * 0.4;
          bg.style.transform = `translateY(${translateY}px)`;
        }
      });
    };
    window.addEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-yellow-50 font-poppins">
      <HeroSection />
      <WelcomeSection />
      <section className="py-12 sm:py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 md:px-10">
          <div className="flex flex-col md:flex-row gap-8 md:gap-10">
            <div className="w-full md:w-2/3">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 sm:mb-8">
                <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#261A00] flex items-center mb-4 sm:mb-0">
                  <span className="h-6 sm:h-8 w-1.5 sm:w-2 bg-[#FC696D] mr-2 sm:mr-3 rounded"></span>
                  Berita Terkini
                </h2>
                <div className="flex gap-1.5 sm:gap-2 overflow-x-auto hide-scrollbar py-2 w-full sm:w-auto">
                  {["#UMUM", "#UTS", "#PEMIRA", "#PASKAH"].map((tag, index) => (
                    <button
                      key={index}
                      onClick={() => setActiveNewsTab(tag)}
                      className={`text-xs whitespace-nowrap px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-full transition-all ${
                        activeNewsTab === tag
                          ? "bg-[#795900] text-white shadow-md"
                          : "bg-[#FCEDC6] text-[#795900] hover:bg-[#d9ba6d]"
                      }`}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-6 sm:space-y-8">
                {latestNews.map((news, idx) => (
                  <div
                    key={news.id}
                    className="flex flex-col md:flex-row overflow-hidden bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-500 border border-gray-100 hover:-translate-y-1"
                  >
                    <div className="relative md:w-1/3 h-48 sm:h-56 md:h-auto overflow-hidden group">
                      <div className="absolute inset-0 bg-gradient-to-t from-[#261A00]/60 to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      <Image
                        className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110"
                        src={news.image}
                        width={300}
                        height={200}
                        alt={news.title}
                      />
                      <div className="absolute top-4 left-4 z-20">
                        <span className="inline-flex items-center text-xs font-medium bg-white/80 backdrop-blur-sm text-gray-800 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full">
                          {news.date}
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-col p-4 sm:p-6 md:w-2/3 justify-between">
                      <div>
                        <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-2 sm:mb-3">
                          {news.tags.map((tag, index) => (
                            <span
                              key={index}
                              className="inline-flex items-center text-xs font-medium text-[#795900] bg-[#FFDF9E] px-2 py-0.5 sm:px-2.5 sm:py-0.5 rounded-full"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                        <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 mb-2 sm:mb-3 hover:text-[#FC696D] transition-colors">
                          {news.title}
                        </h3>
                        <p className="text-xs sm:text-sm md:text-base text-gray-600 mb-4 sm:mb-6 line-clamp-3">
                          {news.content}
                        </p>
                      </div>
                      <Link
                        href={news.slug}
                        className="group inline-flex items-center px-3 py-1.5 sm:px-4 sm:py-2 bg-[#795900] text-[#FFDF9E] rounded-lg text-xs sm:text-sm font-medium transition-colors hover:bg-[#57503e] focus:outline-none focus:ring-2 focus:ring-[#FFDF9E] focus:ring-offset-2 self-start overflow-hidden relative"
                      >
                        <span className="relative z-10">Baca Selengkapnya</span>
                        <span className="group-hover:translate-x-1 transition-transform duration-300 relative z-10">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-3 w-3 sm:h-4 sm:w-4 ml-1 sm:ml-2"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M14 5l7 7m0 0l-7 7m7-7H3"
                            />
                          </svg>
                        </span>
                        <span className="absolute inset-0 bg-[#57503e] transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></span>
                      </Link>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 sm:mt-10 text-center">
                <Link
                  href="/berita-lainnya"
                  className="inline-flex items-center px-5 py-2 sm:px-8 sm:py-3 bg-[#FCEDC6] text-[#795900] rounded-lg text-xs sm:text-sm font-medium transition-colors hover:bg-[#d9ba6d] hover:shadow-md"
                >
                  <span>Lihat Berita Lainnya</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-3 w-3 sm:h-4 sm:w-4 ml-1.5 sm:ml-2"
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

            {/* Kalender Liturgi & Social Media */}
            <div className="w-full md:w-1/3">
              <div className="bg-white rounded-xl shadow-md overflow-hidden mb-5 sm:mb-6 transform transition-all duration-500 hover:shadow-xl">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-b from-[#FC696D]/80 to-[#9a0000]/80 mix-blend-multiply"></div>
                  <div className="h-16 sm:h-20 md:h-24 bg-gradient-to-r from-[#FC696D] to-[#9a0000] flex items-center justify-between px-4 sm:px-6">
                    <h3 className="text-base sm:text-lg md:text-xl font-bold text-white mb-0 flex items-center">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 mr-1.5 sm:mr-2"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                        />
                      </svg>
                      Kalender Liturgi
                    </h3>
                  </div>
                  <div className="p-3 sm:p-4 md:p-6 bg-white rounded-b-xl shadow-inner relative overflow-hidden hover:shadow-lg">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#FC696D] to-[#f8c838]"></div>
                    <div className="flex flex-col">
                      <div className="flex justify-between items-center mb-3 sm:mb-4">
                        <h4 className="text-base sm:text-lg font-bold text-gray-900 flex items-center">
                          <span className="inline-block w-1 h-5 sm:h-6 bg-[#FC696D] mr-2 rounded-full"></span>
                          23 Mar 2025
                        </h4>
                        <span className="px-2 py-0.5 sm:px-2.5 sm:py-1 bg-purple-100 text-purple-800 text-xs rounded-full font-medium border border-purple-200 shadow-sm">
                          Ungu
                        </span>
                      </div>
                      <div className="p-2 sm:p-3 md:p-4 bg-gray-50 rounded-lg mb-3 sm:mb-4 shadow-sm border border-gray-100 relative overflow-hidden">
                        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-gray-100/30 text-7xl font-thin z-0">
                          ✝
                        </div>

                        <div className="relative z-10">
                          <h5 className="text-sm sm:text-base md:text-xl font-bold text-gray-900 mb-1.5 sm:mb-2 text-center">
                            HARI MINGGU PRAPASKAH III
                          </h5>
                          <div className="h-0.5 w-12 sm:w-16 md:w-20 bg-[#FC696D] mx-auto mb-3 sm:mb-4"></div>
                          <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
                            <div className="bg-white p-2 sm:p-3 rounded-lg shadow-sm border border-gray-100 hover:border-[#FC696D]/20 transition-colors duration-200">
                              <span className="text-xs font-semibold text-gray-600 block mb-0.5 sm:mb-1">
                                Bacaan I
                              </span>
                              <span className="text-xs sm:text-sm font-bold text-gray-900 block">
                                Kel 20:1-17
                              </span>
                            </div>
                            <div className="bg-white p-2 sm:p-3 rounded-lg shadow-sm border border-gray-100 hover:border-[#FC696D]/20 transition-colors duration-200">
                              <span className="text-xs font-semibold text-gray-600 block mb-0.5 sm:mb-1">
                                Mazmur
                              </span>
                              <span className="text-xs sm:text-sm font-bold text-gray-900 block">
                                19:8.9.10.11
                              </span>
                            </div>
                            <div className="bg-white p-2 sm:p-3 rounded-lg shadow-sm border border-gray-100 hover:border-[#FC696D]/20 transition-colors duration-200">
                              <span className="text-xs font-semibold text-gray-600 block mb-0.5 sm:mb-1">
                                Bacaan II
                              </span>
                              <span className="text-xs sm:text-sm font-bold text-gray-900 block">
                                1Kor 1:22-25
                              </span>
                            </div>
                            <div className="bg-white p-2 sm:p-3 rounded-lg shadow-sm border border-gray-100 hover:border-[#FC696D]/20 transition-colors duration-200">
                              <span className="text-xs font-semibold text-[#FC696D]/80 block mb-0.5 sm:mb-1">
                                Injil
                              </span>
                              <span className="text-xs sm:text-sm font-bold text-[#FC696D] block">
                                Yoh 2:13-25
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Source attribution */}
                      <div className="flex justify-end mt-1">
                        <span className="text-xs text-gray-500 flex items-center">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-3 w-3 mr-1"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101"
                            />
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M10.172 13.828a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.102 1.101"
                            />
                          </svg>
                          imankatolik.or.id
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* Spotify Player - Dengan Warna KMK */}
              <div className="mt-5 mb-5 sm:mb-6 overflow-hidden rounded-xl shadow-md transform transition-all duration-500 hover:shadow-xl border border-gray-100">
                <div className="bg-gradient-to-r from-[#fcedc6] to-[#795900] p-4 sm:p-5 flex items-center justify-between rounded-t-2xl">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#d9ba6d] flex items-center justify-center flex-shrink-0">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-6 w-6 sm:h-7 sm:w-7 text-white"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3"
                        />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-white">
                        Caecilia Choir
                      </h3>
                      <p className="text-xs sm:text-sm text-white/90">
                        KMK St. Thomas Aquinas ITERA
                      </p>
                    </div>
                  </div>
                </div>
                <div className="bg-white">
                  <div className="relative w-full overflow-hidden shadow-inner rounded-b-xl">
                    <div className="absolute inset-0 bg-gradient-to-t from-[#FFDF9E]/5 to-transparent pointer-events-none z-10 rounded-b-xl"></div>
                    <iframe
                      src="https://open.spotify.com/embed/artist/1tUkmTNgsYiwQjtIXsLlCO?utm_source=generator&theme=0"
                      width="100%"
                      height="152"
                      frameBorder="0"
                      allowFullScreen={false}
                      allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                      loading="lazy"
                      className="rounded-b-xl"
                    ></iframe>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Divider */}
      <div className="wave-divider">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 100"
          className="text-white fill-current"
        >
          <path
            fillOpacity="1"
            d="M0,64L60,64C120,64,240,64,360,58.7C480,53,600,43,720,42.7C840,43,960,53,1080,53.3C1200,53,1320,43,1380,37.3L1440,32L1440,0L1380,0C1320,0,1200,0,1080,0C960,0,840,0,720,0C600,0,480,0,360,0C240,0,120,0,60,0L0,0Z"
          ></path>
        </svg>
      </div>
      <section className="py-10 sm:py-16 bg-gradient-to-br from-[#8B2E2F] to-[#AD7E2D] relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-10">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern
                id="smallGrid"
                width="10"
                height="10"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 10 0 L 0 0 0 10"
                  fill="none"
                  stroke="white"
                  strokeWidth="0.5"
                />
              </pattern>
              <pattern
                id="grid"
                width="100"
                height="100"
                patternUnits="userSpaceOnUse"
              >
                <rect width="100" height="100" fill="url(#smallGrid)" />
                <path
                  d="M 100 0 L 0 0 0 100"
                  fill="none"
                  stroke="white"
                  strokeWidth="1"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>
        <div className="container mx-auto px-4 sm:px-6 md:px-10 text-center relative z-10">
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-4 sm:mb-6">
            Mari Bergabung dengan KMK St. Thomas Aquinas
          </h2>
          <div className="h-1 w-16 sm:w-24 md:w-32 bg-[#E6C656] mx-auto mb-4 sm:mb-8"></div>
          <p className="text-sm sm:text-base md:text-lg text-gray-200 mb-6 sm:mb-8 max-w-2xl mx-auto px-2">
            Kami mengundang semua mahasiswa Katolik ITERA untuk bergabung dan
            bertumbuh bersama dalam komunitas yang penuh kasih dan kebersamaan.
          </p>
          <a
            className="px-5 py-2.5 sm:px-8 sm:py-4 bg-[#E2B732] text-[#7A1818] rounded-lg text-sm sm:text-base font-medium hover:bg-[#F0CA45] transition-all duration-300 shadow-lg inline-flex items-center gap-1.5 sm:gap-2 hover:scale-105 active:scale-95"
            href="https://www.instagram.com/kmkitera"
          >
            <span>Hubungi Kami</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4 sm:h-5 sm:w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
              />
            </svg>
          </a>
          {/* Decorative Elements */}
          <div className="absolute top-0 left-0 w-24 sm:w-32 h-24 sm:h-32 rounded-full bg-[#A33E3E]/15 blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-32 sm:w-40 h-32 sm:h-40 rounded-full bg-[#E6C656]/15 blur-3xl"></div>
        </div>
      </section>{" "}
      <TestimonialSection />      
      <GallerySection />
      {/* Upcoming Events */}
      <section className="py-10 sm:py-16 bg-yellow-50">
        <div className="container mx-auto px-4 sm:px-6 md:px-10">
          <div className="flex flex-col md:flex-row items-center justify-between mb-8 sm:mb-12">
            <div>
              <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-[#261A00] mb-3 sm:mb-4 text-center md:text-left">
                Acara Mendatang
              </h2>
              <div className="h-1 w-16 sm:w-24 bg-[#FC696D] mb-3 sm:mb-4 mx-auto md:mx-0"></div>
              <p className="text-sm sm:text-base md:text-lg text-gray-700 max-w-xl text-center md:text-left">
                Jangan lewatkan kegiatan-kegiatan menarik dari KMK St. Thomas
                Aquinas ITERA.
              </p>
            </div>
            <Link
              href="/event"
              className="mt-4 md:mt-0 inline-flex items-center px-4 py-2 sm:px-6 sm:py-3 bg-[#261A00] text-white rounded-lg text-xs sm:text-sm font-medium transition-colors hover:bg-[#3d2a00]"
            >
              Semua Acara
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-3 w-3 sm:h-4 sm:w-4 ml-1 sm:ml-2"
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

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="bg-white rounded-xl shadow-md overflow-hidden hover:-translate-y-1 transition-transform duration-300"
              >
                <div className="relative h-40 sm:h-48 bg-gray-200">
                  <div className="absolute top-3 sm:top-4 left-3 sm:left-4 bg-[#FC696D] text-white text-xs font-medium px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full">
                    30 Mar 2025
                  </div>
                </div>
                <div className="p-4 sm:p-6">
                  <h3 className="text-base sm:text-lg md:text-xl font-bold text-gray-900 mb-1.5 sm:mb-2">
                    Perayaan Paskah 2025
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 mb-3 sm:mb-4 line-clamp-2">
                    Perayaan Paskah bersama seluruh anggota KMK St. Thomas
                    Aquinas ITERA.
                  </p>
                  <div className="flex items-center text-xs sm:text-sm text-gray-500 mb-3 sm:mb-4">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-4 w-4 sm:h-5 sm:w-5 mr-1 text-[#795900]"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                    <span className="text-xs">
                      Aula Gereja Santo Yoseph Bandar Lampung
                    </span>
                  </div>
                  <Link
                    href="/event/detail-event"
                    className="inline-flex items-center px-3 py-1.5 sm:px-4 sm:py-2 bg-[#795900] text-[#FFDF9E] rounded-lg text-xs sm:text-sm font-medium transition-colors hover:bg-[#57503e]"
                  >
                    Detail Acara
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-3 w-3 sm:h-4 sm:w-4 ml-1 sm:ml-2"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M14 5l7 7m0 0l-7 7m7-7H3"
                      />
                    </svg>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* FAQ Section */}
      <section className="py-10 sm:py-16 bg-yellow-50">
        <div className="container mx-auto px-4 sm:px-6 md:px-10">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-[#261A00] mb-4 sm:mb-6">
              Pertanyaan yang Sering Diajukan
            </h2>
            <div className="h-1 w-16 sm:w-24 bg-[#FC696D] mx-auto mb-4 sm:mb-8"></div>
            <p className="text-sm sm:text-base md:text-lg text-gray-700 max-w-2xl mx-auto px-2">
              Temukan jawaban atas pertanyaan umum seputar KMK St. Thomas
              Aquinas ITERA.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 max-w-4xl mx-auto">
            {[
              {
                q: "Bagaimana cara bergabung dengan KMK St. Thomas Aquinas ITERA?",
                a: "Anda dapat bergabung dengan menghubungi pengurus KMK melalui kontak yang tersedia atau datang langsung pada kegiatan rutin kami.",
              },
              {
                q: "Apa saja kegiatan rutin KMK St. Thomas Aquinas?",
                a: "Kegiatan rutin kami meliputi pertemuan mingguan, pendalaman iman, perayaan Ekaristi, kegiatan sosial, dan berbagai kegiatan pengembangan diri.",
              },
              {
                q: "Dimana lokasi sekretariat KMK St. Thomas Aquinas?",
                a: "Sekretariat KMK St. Thomas Aquinas berlokasi di area kampus ITERA, tepatnya di Gedung Student Center lantai 2.",
              },
              {
                q: "Apakah ada biaya keanggotaan untuk bergabung?",
                a: "Tidak ada biaya keanggotaan wajib. Namun, kami memiliki iuran sukarela untuk mendukung berbagai kegiatan komunitas.",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white p-4 sm:p-6 rounded-xl shadow-md hover:scale-[1.02] transition-transform duration-300"
              >
                <h3 className="text-sm sm:text-base md:text-lg font-bold text-[#261A00] mb-2 sm:mb-3 flex items-start">
                  <span className="flex-shrink-0 w-5 h-5 sm:w-6 sm:h-6 bg-[#FFDF9E] rounded-full flex items-center justify-center mr-2 sm:mr-3 text-[#795900] text-xs sm:text-sm">
                    Q
                  </span>
                  {item.q}
                </h3>
                <p className="text-xs sm:text-sm md:text-base text-gray-700 pl-7 sm:pl-9">
                  {item.a}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 sm:mt-8 text-center">
            <Link
              href="/faq"
              className="inline-flex items-center px-4 py-2 sm:px-6 sm:py-3 bg-[#FCEDC6] text-[#795900] rounded-lg text-xs sm:text-sm font-medium transition-colors hover:bg-[#d9ba6d]"
            >
              Lihat Semua FAQ
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-3 w-3 sm:h-4 sm:w-4 ml-1 sm:ml-2"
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
      </section>
    </div>
  );
}
