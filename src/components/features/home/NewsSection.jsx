"use client";

import React, {
  useState,
  useCallback,
  memo,
  useMemo,
  useEffect,
  useRef,
} from "react";
import Image from "next/image";
import Link from "next/link";
import { useArticles } from "@/hooks/useArticles";

const NewsCard = ({ news }) => (
  <div className="flex flex-col md:flex-row overflow-hidden bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-500 border border-gray-100 hover:-translate-y-1">
    <Link
      href={news.slug ? `/berita/${news.slug}` : "#"}
      className="md:w-1/3 contents md:block"
    >
      <div className="relative md:w-full h-48 sm:h-56 md:h-auto overflow-hidden group cursor-pointer">
        <div className="absolute inset-0 bg-gradient-to-t from-[#261A00]/60 to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        {news.imageUrl ? (
          <Image
            className="object-cover w-full h-full transition-transform duration-700"
            src={news.imageUrl}
            width={300}
            height={200}
            alt={news.title}
            sizes="(max-width: 768px) 100vw, 300px"
          />
        ) : (
          <div className="flex items-center justify-center h-full text-gray-400">
            Gambar tidak tersedia
          </div>
        )}
        <div className="absolute top-4 left-4 z-20">
          <span className="inline-flex items-center text-xs font-medium bg-white/80 backdrop-blur-sm text-gray-800 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full">
            {news.date}
          </span>
        </div>
      </div>
    </Link>
    <div className="flex flex-col p-5 sm:p-7 md:p-8 md:w-2/3 justify-between">
      <div>
        <Link href={news.slug ? `/berita/${news.slug}` : "#"}>
          <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-[#261A00] mb-3 sm:mb-4 hover:text-[#FC696D] transition-colors cursor-pointer">
            {news.title}
          </h3>
        </Link>
        <p className="text-xs sm:text-sm md:text-base text-gray-600 mb-5 sm:mb-7 line-clamp-3">
          {news.content
            ? news.content.replace(/<[^>]*>?/gm, "").substring(0, 300) + "..."
            : "Tidak ada deskripsi."}
        </p>
      </div>
      <Link
        href={news.slug ? `/berita/${news.slug}` : "#"}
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

const SkeletonCard = () => (
  <div className="flex flex-col md:flex-row overflow-hidden bg-white rounded-xl shadow-sm border border-gray-100">
    <div className="md:w-1/3 h-48 md:h-auto bg-gray-200 animate-pulse"></div>
    <div className="p-5 sm:p-7 md:p-8 md:w-2/3">
      <div className="h-4 w-1/4 bg-gray-200 rounded-full animate-pulse mb-4"></div>
      <div className="h-6 w-full bg-gray-200 rounded-full animate-pulse mb-3"></div>
      <div className="h-6 w-3/4 bg-gray-200 rounded-full animate-pulse mb-5"></div>
      <div className="h-4 w-full bg-gray-200 rounded-full animate-pulse mb-2"></div>
      <div className="h-4 w-full bg-gray-200 rounded-full animate-pulse mb-2"></div>
      <div className="h-4 w-1/2 bg-gray-200 rounded-full animate-pulse"></div>
    </div>
  </div>
);

const Pagination = memo(({ currentPage, totalPages, onPageChange }) => {
  const pageNumbers = useMemo(
    () => [...Array(totalPages).keys()].map((num) => num + 1),
    [totalPages]
  );

  const handleArrowClick = useCallback(
    (newPage) => {
      if (newPage >= 1 && newPage <= totalPages) {
        onPageChange(newPage);
      }
    },
    [totalPages, onPageChange]
  );

  return (
    <div className="flex justify-center items-center space-x-2 mt-8">
      <button
        onClick={() => handleArrowClick(currentPage - 1)}
        disabled={currentPage === 1}
        className={`px-3 py-1 rounded-md flex items-center ${
          currentPage === 1
            ? "bg-gray-200 text-gray-500 cursor-not-allowed"
            : "bg-[#FCEDC6] text-[#795900] hover:bg-[#d9ba6d] cursor-pointer"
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
          className={`px-3 py-1 rounded-md transition-colors cursor-pointer ${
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
            : "bg-[#FCEDC6] text-[#795900] hover:bg-[#d9ba6d] cursor-pointer"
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

export default function NewsSection({
  children,
  initialArticles = [],
  showSidebarOnMobile = true,
  defaultItemsPerPage = { mobile: 2, desktop: 3 },
}) {
  const { articles, loading: hookLoading } = useArticles();
  const activeArticles = articles.length > 0 ? articles : initialArticles;
  const loading = activeArticles.length === 0 && hookLoading;
  const newsSectionRef = useRef(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(
    typeof window !== "undefined" && window.innerWidth < 768
      ? defaultItemsPerPage.mobile
      : defaultItemsPerPage.desktop
  );

  const filteredNews = activeArticles;

  useEffect(() => {
    const handleResize = () => {
      const isMobile = window.innerWidth < 768;
      const newItemsPerPage = isMobile
        ? defaultItemsPerPage.mobile
        : defaultItemsPerPage.desktop;

      if (newItemsPerPage !== itemsPerPage) {
        setItemsPerPage(newItemsPerPage);
        setCurrentPage(1);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, [defaultItemsPerPage, itemsPerPage]);

  const totalPages = useMemo(() => {
    return Math.ceil(filteredNews.length / itemsPerPage);
  }, [filteredNews, itemsPerPage]);

  const currentNews = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = Math.min(startIndex + itemsPerPage, filteredNews.length);
    return filteredNews.slice(startIndex, endIndex);
  }, [filteredNews, currentPage, itemsPerPage]);

  const handlePageChange = useCallback(
    (pageNumber) => {
      if (pageNumber !== currentPage) {
        setCurrentPage(pageNumber);

        setTimeout(() => {
          if (newsSectionRef.current) {
            const yOffset = -25;
            const y =
              newsSectionRef.current.getBoundingClientRect().top +
              window.pageYOffset +
              yOffset;

            window.scrollTo({
              top: y,
              behavior: "smooth",
            });
          }
        }, 100);
      }
    },
    [currentPage]
  );

  return (
    <section
      id="news-section"
      ref={newsSectionRef}
      className="py-12 sm:py-16 md:py-20 bg-white"
    >
      <div className="container mx-auto px-4 sm:px-6 md:px-10">
        <div className="flex flex-col md:flex-row gap-10 md:gap-12 lg:gap-16">
          <div className="w-full md:w-2/3">
            <div className="flex justify-between items-center mb-8 sm:mb-10 gap-4">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#261A00] flex items-center">
                <span className="h-6 sm:h-8 w-1.5 sm:w-2 bg-[#FC696D] mr-2 sm:mr-3 rounded"></span>
                Berita dan Artikel
              </h2>
              <Link
                href="/berita"
                className="text-xs sm:text-sm font-semibold text-[#795900] hover:text-[#FC696D] transition-colors whitespace-nowrap"
              >
                Lihat Semua Berita →
              </Link>
            </div>

            <div className="space-y-6 sm:space-y-8">
              {loading ? (
                [...Array(3)].map((_, i) => <SkeletonCard key={i} />)
              ) : currentNews.length > 0 ? (
                currentNews.map((news) => (
                  <NewsCard key={news.id} news={news} />
                ))
              ) : (
                <p className="text-center text-gray-500 py-10">
                  Belum ada berita untuk ditampilkan.
                </p>
              )}
            </div>
            {!loading && filteredNews.length > itemsPerPage && (
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
              />
            )}
          </div>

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
}
