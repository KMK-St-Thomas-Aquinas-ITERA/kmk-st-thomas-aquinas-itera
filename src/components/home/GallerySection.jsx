"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import GalleryItem from "./GalleryItem";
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
  const [isIntersecting, setIsIntersecting] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsIntersecting(true);
          observer.unobserve(entry.target);
        }
      },
      {
        rootMargin: "100px",
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const GalleryContent = () => {
    const { events, loading } = useEvents();

    if (loading) return <SkeletonLoader />;

    return (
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
    );
  };

  return (
    <section ref={sectionRef} className="py-10 sm:py-16 bg-white">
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

        <div className="min-h-[400px]">
          {isIntersecting ? <GalleryContent /> : <SkeletonLoader />}
        </div>
        <div className="mt-6 sm:mt-8 text-center">
          <Link
            href="/event"
            className="inline-flex items-center px-4 py-2 sm:px-6 sm:py-3 bg-[#FCEDC6] text-[#795900] rounded-lg text-xs sm:text-sm font-medium transition-colors hover:bg-[#d9ba6d]"
          >
            Lihat Galeri Lengkap
          </Link>
        </div>
      </div>
    </section>
  );
}
