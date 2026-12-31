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
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useArticles } from "@/hooks/useArticles";
import { sortArticlesNewestFirst } from "@/lib/utils/seoHelpers";

const getExcerpt = (htmlContent) => {
  if (!htmlContent) return "Tidak ada deskripsi.";
  const plain = htmlContent
    .replace(/<[^>]*>?/gm, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (plain.length <= 200) return plain;
  return plain.slice(0, 200).replace(/\s+\S*$/, "") + "...";
};

const NewsCard = ({ news, stretch = false }) => {
  const href = news.slug ? `/berita/${news.slug}/` : "#";

  return (
    <article
      className={`group bg-[#FFFEFB] rounded-xl border border-[#261A00]/10 hover:border-[#261A00]/22 shadow-[0_1px_3px_rgba(38,26,0,0.04)] transition-colors duration-150 overflow-hidden flex flex-col sm:flex-row ${
        stretch ? "md:flex-1" : ""
      }`}
    >
      <Link
        href={href}
        className="relative sm:w-56 lg:w-64 flex-shrink-0 aspect-[16/10] sm:aspect-auto sm:min-h-[210px] bg-[#F2ECE0] overflow-hidden block"
      >
        {news.imageUrl ? (
          <Image
            className="object-cover"
            src={news.imageUrl}
            fill
            alt={news.title}
            sizes="(max-width: 640px) 100vw, 256px"
          />
        ) : (
          <div className="flex items-center justify-center h-full text-xs text-[#7A6C5D]">
            Gambar tidak tersedia
          </div>
        )}
      </Link>

      <div className="flex flex-col justify-between p-5 sm:p-6 flex-1 min-w-0">
        <div>
          {news.date && (
            <time className="block text-xs font-medium text-[#795900] tabular-nums mb-2">
              {news.date}
            </time>
          )}
          <Link href={href} className="block">
            <h3 className="font-playfair text-lg sm:text-xl font-medium text-[#261A00] group-hover:text-[#8B2E2F] transition-colors duration-150 leading-snug mb-2.5 text-balance">
              {news.title}
            </h3>
          </Link>
          <p className="text-sm text-[#4A3F32] leading-relaxed mb-4 line-clamp-3 text-pretty">
            {getExcerpt(news.content)}
          </p>
        </div>

        <Link
          href={href}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#8B2E2F] hover:text-[#681F20] transition-colors duration-150 self-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B2E2F] focus-visible:ring-offset-2 rounded"
        >
          <span>Baca Selengkapnya</span>
          <ArrowRight
            className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
            strokeWidth={1.5}
            aria-hidden="true"
          />
        </Link>
      </div>
    </article>
  );
};

const SkeletonCard = () => (
  <div className="flex flex-col sm:flex-row overflow-hidden bg-[#FFFEFB] rounded-xl border border-[#261A00]/10">
    <div className="sm:w-56 lg:w-64 aspect-[16/10] sm:aspect-auto sm:min-h-[210px] bg-[#F2ECE0] animate-pulse" />
    <div className="p-5 sm:p-6 flex-1 space-y-3">
      <div className="h-3 w-24 bg-[#EFE8D8] rounded animate-pulse" />
      <div className="h-5 w-4/5 bg-[#EFE8D8] rounded animate-pulse" />
      <div className="h-4 w-full bg-[#F5EFE2] rounded animate-pulse" />
      <div className="h-4 w-5/6 bg-[#F5EFE2] rounded animate-pulse" />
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
    <nav
      aria-label="Navigasi halaman berita"
      className="flex justify-center mt-auto pt-7"
    >
      <div className="inline-flex items-center gap-1 p-1.5 rounded-full bg-[#F5EFE2] border border-[#261A00]/10">
        <button
          type="button"
          onClick={() => handleArrowClick(currentPage - 1)}
          disabled={currentPage === 1}
          className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-150 ${
            currentPage === 1
              ? "text-[#261A00]/25 cursor-not-allowed"
              : "text-[#4A3F32] hover:bg-[#261A00]/8 hover:text-[#261A00] cursor-pointer"
          }`}
          aria-label="Halaman sebelumnya"
        >
          <ChevronLeft className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
        </button>

        <span aria-hidden="true" className="w-px h-4 bg-[#261A00]/12 mx-0.5" />

        <div className="relative flex items-center gap-1">
          <span
            aria-hidden="true"
            className="absolute top-0 left-0 w-8 h-8 rounded-full bg-[#8B2E2F] transition-transform duration-300 ease-out pointer-events-none"
            style={{
              transform: `translateX(${(currentPage - 1) * 36}px)`,
            }}
          />

          {pageNumbers.map((number) => (
            <button
              key={number}
              type="button"
              onClick={() => onPageChange(number)}
              className={`relative z-10 w-8 h-8 rounded-full text-sm font-medium tabular-nums transition-colors duration-200 cursor-pointer ${
                currentPage === number
                  ? "text-[#FFF8EB]"
                  : "text-[#4A3F32] hover:bg-[#261A00]/6"
              }`}
              aria-label={`Halaman ${number}`}
              aria-current={currentPage === number ? "page" : undefined}
            >
              {number}
            </button>
          ))}
        </div>

        <span aria-hidden="true" className="w-px h-4 bg-[#261A00]/12 mx-0.5" />

        <button
          type="button"
          onClick={() => handleArrowClick(currentPage + 1)}
          disabled={currentPage === totalPages}
          className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-150 ${
            currentPage === totalPages
              ? "text-[#261A00]/25 cursor-not-allowed"
              : "text-[#4A3F32] hover:bg-[#261A00]/8 hover:text-[#261A00] cursor-pointer"
          }`}
          aria-label="Halaman berikutnya"
        >
          <ChevronRight className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
        </button>
      </div>
    </nav>
  );
});

Pagination.displayName = "Pagination";

export default function NewsSection({
  children,
  initialArticles = [],
  showSidebarOnMobile = true,
  defaultItemsPerPage = { mobile: 2, desktop: 3 },
}) {
  const { articles, loading: hookLoading } = useArticles();
  const activeArticles = useMemo(
    () =>
      sortArticlesNewestFirst(
        articles.length > 0 ? articles : initialArticles
      ),
    [articles, initialArticles]
  );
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
        <div className="flex flex-col md:flex-row md:items-stretch gap-10 md:gap-12 lg:gap-16">
          <div className="w-full md:w-2/3 flex flex-col">
            <div className="flex items-baseline justify-between gap-4 border-b border-[#261A00]/12 pb-4 mb-7 sm:mb-8">
              <h2 className="font-playfair text-2xl sm:text-3xl font-medium text-[#261A00]">
                Berita &amp; Artikel
              </h2>
              <Link
                href="/berita/"
                className="inline-flex items-center gap-1 text-xs sm:text-sm font-medium text-[#8B2E2F] hover:text-[#681F20] transition-colors duration-150 whitespace-nowrap"
              >
                <span>Lihat Semua</span>
                <ArrowRight
                  className="w-4 h-4"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </Link>
            </div>

            <div className="flex-1 flex flex-col gap-5 sm:gap-6">
              {loading ? (
                [...Array(3)].map((_, i) => <SkeletonCard key={i} />)
              ) : currentNews.length > 0 ? (
                currentNews.map((news) => (
                  <NewsCard
                    key={news.id}
                    news={news}
                    stretch={currentNews.length >= 3}
                  />
                ))
              ) : (
                <p className="text-center text-[#7A6C5D] py-10 text-sm">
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
              className={`w-full md:w-1/3 flex flex-col ${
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
