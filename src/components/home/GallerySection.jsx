"use client";

import Link from "next/link";
import GalleryItem from "./GalleryItem";
import { galleryData } from "@/lib/galleryData";
import { useEvents } from "@/hooks/useEvents";

const SkeletonLoader = () => (
  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 sm:gap-3 md:gap-4">
    {[...Array(8)].map((_, i) => (
      <div
        key={i}
        className="relative aspect-square bg-gray-200 rounded-lg animate-pulse"
      ></div>
    ))}
  </div>
);

export default function GallerySection() {
  const { events, loading } = useEvents();
  return (
    <section className="py-10 sm:py-16 bg-white">
      <div className="container mx-auto px-4 sm:px-6 md:px-10">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-[#261A00] mb-4 sm:mb-6">
            Galeri Kegiatan
          </h2>
          <div className="h-1 w-16 sm:w-24 bg-[#795900] mx-auto mb-4 sm:mb-8"></div>
          <p className="text-sm sm:text-base md:text-lg text-gray-700 max-w-2xl mx-auto px-2">
            Kenangan indah dari berbagai kegiatan KMK St. Thomas Aquinas ITERA.
          </p>
        </div>

        {loading ? (
          <SkeletonLoader />
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 sm:gap-3 md:gap-4">
            {events.slice(0, 8).map((event) => (
              <GalleryItem
                key={event.id}
                item={{
                  id: event.id,
                  title: event.title,
                  image: event.imageUrl,
                  category: event.category,
                  date: event.date,
                }}
              />
            ))}
          </div>
        )}

        <div className="mt-6 sm:mt-8 text-center">
          <Link
            href="/event"
            className="inline-flex items-center px-4 py-2 sm:px-6 sm:py-3 bg-[#FCEDC6] text-[#795900] rounded-lg text-xs sm:text-sm font-medium transition-colors hover:bg-[#d9ba6d]"
          >
            Lihat Galeri Lengkap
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
  );
}
