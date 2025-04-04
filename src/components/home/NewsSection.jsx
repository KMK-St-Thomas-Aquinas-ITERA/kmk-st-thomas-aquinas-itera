"use client";

import React, { useState, useCallback, memo, useMemo, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";

// Komponen NewsCard yang dimemoized
const NewsCard = memo(({ news }) => {
  return (
    <div className="flex flex-col md:flex-row overflow-hidden bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-500 border border-gray-100 hover:-translate-y-1">
      <Link href={news.slug} className="md:w-1/3 contents md:block">
        <div className="relative md:w-full h-48 sm:h-56 md:h-auto overflow-hidden group cursor-pointer">
          <div className="absolute inset-0 bg-gradient-to-t from-[#261A00]/60 to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          <Image
            className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110"
            src={news.image}
            width={300}
            height={200}
            alt={news.title}
            sizes="(max-width: 768px) 100vw, 300px"
            loading="lazy"
          />
          <div className="absolute top-4 left-4 z-20">
            <span className="inline-flex items-center text-xs font-medium bg-white/80 backdrop-blur-sm text-gray-800 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full">
              {news.date}
            </span>
          </div>
        </div>
      </Link>
      <div className="flex flex-col p-4 sm:p-6 md:w-2/3 justify-between">
        <div>
          <Link href={news.slug}>
            <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 mb-2 sm:mb-3 hover:text-[#FC696D] transition-colors cursor-pointer">
              {news.title}
            </h3>
          </Link>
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
  );
});

NewsCard.displayName = "NewsCard";

// Pagination Component yang dimemoized
const Pagination = memo(({ currentPage, totalPages, onPageChange }) => {
  // Memoize pageNumbers untuk menghindari kalkulasi berulang
  const pageNumbers = useMemo(() => 
    [...Array(totalPages).keys()].map((num) => num + 1),
    [totalPages]
  );

  // Fungsi helper untuk menangani navigasi dengan panah
  const handleArrowClick = useCallback((newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      onPageChange(newPage);
    }
  }, [totalPages, onPageChange]);

  return (
    <div className="flex justify-center items-center space-x-2 mt-8">
      <button
        onClick={() => handleArrowClick(currentPage - 1)}
        disabled={currentPage === 1}
        className={`px-3 py-1 rounded-md flex items-center ${
          currentPage === 1
            ? "bg-gray-200 text-gray-500 cursor-not-allowed"
            : "bg-[#FCEDC6] text-[#795900] hover:bg-[#d9ba6d]"
        }`}
        aria-label="Halaman sebelumnya"
      >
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
            d="M15 19l-7-7 7-7"
          />
        </svg>
      </button>

      {pageNumbers.map((number) => (
        <button
          key={number}
          onClick={() => onPageChange(number)}
          className={`px-3 py-1 rounded-md transition-colors ${
            currentPage === number
              ? "bg-[#795900] text-white"
              : "bg-[#FCEDC6] text-[#795900] hover:bg-[#d9ba6d]"
          }`}
          aria-label={`Halaman ${number}`}
          aria-current={currentPage === number ? "page" : undefined}
        >
          {number}
        </button>
      ))}

      <button
        onClick={() => handleArrowClick(currentPage + 1)}
        disabled={currentPage === totalPages}
        className={`px-3 py-1 rounded-md flex items-center ${
          currentPage === totalPages
            ? "bg-gray-200 text-gray-500 cursor-not-allowed"
            : "bg-[#FCEDC6] text-[#795900] hover:bg-[#d9ba6d]"
        }`}
        aria-label="Halaman berikutnya"
      >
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
            d="M9 5l7 7-7 7"
          />
        </svg>
      </button>
    </div>
  );
});

Pagination.displayName = "Pagination";

const NewsSection = ({
  title = "Berita Terkini",
  news = [],
  children, // Untuk sidebar content
  showSidebarOnMobile = true, // Kontrol tampilan sidebar pada mobile
  defaultItemsPerPage = { mobile: 2, desktop: 5 }, // Default items per page berdasarkan viewport
}) => {
  // Reference untuk section top
  const newsSectionRef = useRef(null);
  
  // State variables
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(
    typeof window !== 'undefined' && window.innerWidth < 768 
      ? defaultItemsPerPage.mobile 
      : defaultItemsPerPage.desktop
  );

  // Gunakan useState untuk penyimpanan data berita aktual yang difilter
  const [filteredNews] = useState(news);
  
  // Effect untuk memeriksa ukuran layar dan menyesuaikan itemsPerPage
  useEffect(() => {
    const handleResize = () => {
      const isMobile = window.innerWidth < 768;
      const newItemsPerPage = isMobile ? defaultItemsPerPage.mobile : defaultItemsPerPage.desktop;
      
      if (newItemsPerPage !== itemsPerPage) {
        setItemsPerPage(newItemsPerPage);
        setCurrentPage(1); // Reset ke halaman 1 saat ukuran itemsPerPage berubah
      }
    };

    // Initial setup
    handleResize();

    // Add resize listener
    window.addEventListener('resize', handleResize);
    
    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [defaultItemsPerPage, itemsPerPage]);

  // Memoize totalPages berdasarkan itemsPerPage saat ini
  const totalPages = useMemo(() => {
    return Math.ceil(filteredNews.length / itemsPerPage);
  }, [filteredNews, itemsPerPage]);

  // Compute current news items
  const currentNews = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = Math.min(startIndex + itemsPerPage, filteredNews.length);
    return filteredNews.slice(startIndex, endIndex);
  }, [filteredNews, currentPage, itemsPerPage]);

  // Handle page change with explicit state update
  const handlePageChange = useCallback((pageNumber) => {
    if (pageNumber !== currentPage) {
      setCurrentPage(pageNumber);
      
      // Delay scroll untuk memastikan DOM sudah diperbarui
      setTimeout(() => {
        if (newsSectionRef.current) {
          const yOffset = -25;
          const y = newsSectionRef.current.getBoundingClientRect().top + 
                    window.pageYOffset + yOffset;
          
          window.scrollTo({
            top: y,
            behavior: 'smooth'
          });
        }
      }, 100);
    }
  }, [currentPage]);

  // Empty state component
  const EmptyState = useMemo(() => (
    <div className="text-center py-10 bg-gray-50 rounded-lg border border-gray-200">
      <svg 
        xmlns="http://www.w3.org/2000/svg" 
        className="h-16 w-16 mx-auto text-gray-400 mb-4" 
        fill="none" 
        viewBox="0 0 24 24" 
        stroke="currentColor"
      >
        <path 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          strokeWidth={1.5} 
          d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1M19 20a2 2 0 002-2V8a2 2 0 00-2-2h-5M19 20h-5a2 2 0 01-2-2v-5a2 2 0 012-2h5a2 2 0 012 2v5a2 2 0 01-2 2z" 
        />
      </svg>
      <p className="text-gray-500 mb-2">Belum ada berita untuk kategori ini</p>
      <p className="text-gray-400 text-sm">Mohon periksa kembali nanti</p>
    </div>
  ), []);

  return (
    <section id="news-section" ref={newsSectionRef} className="py-12 sm:py-16 bg-white">
      <div className="container mx-auto px-4 sm:px-6 md:px-10">
        <div className="flex flex-col md:flex-row gap-8 md:gap-10">
          <div className="w-full md:w-2/3">
            <div className="flex justify-between items-center mb-6 sm:mb-8">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#261A00] flex items-center">
                <span className="h-6 sm:h-8 w-1.5 sm:w-2 bg-[#FC696D] mr-2 sm:mr-3 rounded"></span>
                {title}
              </h2>
            </div>

            <div className="space-y-6 sm:space-y-8">
              {currentNews.length > 0 ? (
                currentNews.map((news) => (
                  <NewsCard key={news.id} news={news} />
                ))
              ) : (
                EmptyState
              )}
            </div>

            {/* Pagination Component */}
            {filteredNews.length > itemsPerPage && (
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
              />
            )}
          </div>

          {/* Sidebar Content */}
          {children && (
            <aside
              className={`w-full md:w-1/3 ${
                !showSidebarOnMobile ? "hidden md:block" : ""
              }`}
            >
              {children}
            </aside>
          )}
        </div>
      </div>
    </section>
  );
};

export default NewsSection;