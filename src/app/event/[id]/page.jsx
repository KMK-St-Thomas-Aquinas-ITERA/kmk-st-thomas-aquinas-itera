"use client";

import React, { useState, useEffect, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  Calendar,
  MapPin,
  Users,
  Camera,
  X,
  ChevronLeft,
  ChevronRight,
  ArrowLeft,
  Clock,
} from "lucide-react";
import anime from "animejs/lib/anime.es.js";
import { useEventById, useEvents } from "@/hooks/useEvents";

const ImageModal = ({
  isOpen,
  onClose,
  images,
  currentIndex,
  setCurrentIndex,
}) => {
  const modalRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    if (isOpen && modalRef.current) {
      anime({
        targets: modalRef.current,
        opacity: [0, 1],
        easing: "easeOutExpo",
        duration: 300,
      });

      anime({
        targets: imageRef.current,
        scale: [0.8, 1],
        opacity: [0, 1],
        easing: "easeOutExpo",
        duration: 400,
        delay: 100,
      });
    }
  }, [isOpen, currentIndex]);

  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleKeyDown = (e) => {
    if (e.key === "ArrowLeft") prevImage();
    if (e.key === "ArrowRight") nextImage();
    if (e.key === "Escape") onClose();
  };

  useEffect(() => {
    if (isOpen) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      ref={modalRef}
      className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-2 sm:p-4"
      style={{ opacity: 0 }}
      onClick={onClose}
    >
      <div
        className="relative max-w-4xl max-h-full w-full"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute -top-8 sm:-top-12 right-0 text-white hover:text-gray-300 z-10"
        >
          <X size={24} className="sm:w-8 sm:h-8" />
        </button>

        <div
          ref={imageRef}
          className="relative"
          style={{ opacity: 0, transform: "scale(0.8)" }}
        >
          <Image
            src={images[currentIndex]}
            alt={`Gambar ${currentIndex + 1}`}
            width={800}
            height={600}
            className="max-w-full max-h-[70vh] sm:max-h-[80vh] object-contain rounded-lg mx-auto"
          />

          {images.length > 1 && (
            <>
              <button
                onClick={prevImage}
                className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-1 sm:p-2 rounded-full transition-colors"
              >
                <ChevronLeft size={20} className="sm:w-6 sm:h-6" />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-1 sm:p-2 rounded-full transition-colors"
              >
                <ChevronRight size={20} className="sm:w-6 sm:h-6" />
              </button>
            </>
          )}
        </div>

        <div className="text-center text-white mt-2 sm:mt-4">
          <p className="text-xs sm:text-sm opacity-75">
            {currentIndex + 1} dari {images.length} gambar
          </p>
        </div>
      </div>
    </div>
  );
};

const GalleryImage = ({ src, alt, index, onClick }) => {
  const imageRef = useRef(null);

  useEffect(() => {
    if (imageRef.current) {
      anime({
        targets: imageRef.current,
        scale: [0.8, 1],
        opacity: [0, 1],
        easing: "easeOutExpo",
        duration: 600,
        delay: index * 50,
      });
    }
  }, [index]);

  return (
    <div
      ref={imageRef}
      className="relative group cursor-pointer overflow-hidden rounded-lg aspect-square bg-gray-100"
      style={{ opacity: 0, transform: "scale(0.8)" }}
      onClick={onClick}
    >
      <Image
        src={src}
        alt={alt}
        fill
        className="object-cover group-hover:scale-110 transition-transform duration-500"
      />
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
        <Camera
          className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          size={32}
        />
      </div>
    </div>
  );
};

export default function EventDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { event, loading } = useEventById(params.id);
  const { events: allEvents } = useEvents();
  const [modalOpen, setModalOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const headerRef = useRef(null);
  const contentRef = useRef(null);

  const handleBack = () => {
    if (window.history.length > 1) {
      router.back();
    } else {
      router.push("/event");
    }
  };

  const relatedEvents = allEvents
    .filter(
      (item) => item.category === event?.category && item.id !== event?.id
    )
    .slice(0, 3);

  useEffect(() => {
    if (event) {
      window.scrollTo({ top: 0, behavior: "smooth" });

      anime({
        targets: headerRef.current,
        translateY: [-30, 0],
        opacity: [0, 1],
        easing: "easeOutExpo",
        duration: 800,
      });

      anime({
        targets: contentRef.current,
        translateY: [50, 0],
        opacity: [0, 1],
        easing: "easeOutExpo",
        duration: 800,
        delay: 200,
      });
    }
  }, [event]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-yellow-50">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 relative">
            <div className="absolute inset-0 rounded-full border-4 border-t-[#FC696D] border-r-yellow-500 border-b-[#FC696D] border-l-yellow-500 animate-spin"></div>
          </div>
          <p className="text-gray-700 font-medium">Memuat detail event...</p>
        </div>
      </div>
    );
  }

  if (!event) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-yellow-50 p-4 text-center">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">
          Event Tidak Ditemukan
        </h1>
        <p className="text-gray-600 mb-6">
          Maaf, event yang Anda cari tidak tersedia.
        </p>
        <Link
          href="/event"
          className="px-4 py-2 bg-red-700 text-white rounded-lg hover:bg-red-800 transition-colors"
        >
          Kembali ke Halaman Event
        </Link>
      </div>
    );
  }

  const galleryImages =
    event.galleryImageUrls && event.galleryImageUrls.length > 0
      ? event.galleryImageUrls
      : [event.imageUrl];

  const openModal = (index) => {
    setCurrentImageIndex(index);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen mt-4 lg:mt-2 md:mt-2 bg-yellow-50">
      <div
        ref={headerRef}
        className="relative bg-gradient-to-br from-amber-50 via-yellow-50 to-orange-50 text-gray-800 overflow-hidden"
        style={{ opacity: 0, transform: "translateY(-30px)" }}
      >
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-8 right-8 w-32 h-32 border-2 border-amber-300/30 rounded-full"></div>
          <div className="absolute bottom-12 left-8 w-24 h-24 border-2 border-yellow-300/25 rounded-full"></div>
          <div className="absolute top-1/3 left-1/4 w-16 h-16 border border-orange-300/30 rounded-lg rotate-45"></div>
          <div className="absolute bottom-1/4 right-1/3 w-20 h-20 border border-amber-300/20 rounded-lg rotate-12"></div>
        </div>

        {/* Navigation Bar */}
        <div className="relative z-20 border-b border-amber-200/50 bg-amber-100/30 backdrop-blur-sm">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              {/* Back Button */}
              <button
                onClick={handleBack}
                className="group flex items-center gap-3 text-gray-700 hover:text-gray-900 transition-all duration-300 hover:-translate-x-1"
              >
                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-amber-100/80 transition-all duration-300 group-hover:scale-102 group-hover:shadow-lg">
                  <ArrowLeft
                    size={18}
                    className="group-hover:-translate-x-0.5 cursor-pointer transition-transform duration-300 text-amber-700"
                  />
                </div>
                <div className="hidden sm:block">
                  <span className="text-sm font-medium block">
                    Semua Event
                  </span>
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Main Header Content */}
        <div className="relative z-10 py-6 sm:py-8 md:py-10">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
              {/* Image Section */}
              <div className="lg:col-span-5">
                <div className="relative group">
                  <div className="relative h-48 sm:h-56 md:h-64 rounded-xl overflow-hidden shadow-xl transform transition-transform duration-500 group-hover:scale-[1.02]">
                    <Image
                      src={event.imageUrl}
                      alt={event.title}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"></div>

                    {/* Category Badge */}
                    <div className="absolute top-3 left-3 bg-[#FC696D] text-white px-3 py-1.5 rounded-full text-xs font-semibold shadow-lg backdrop-blur-sm">
                      {event.category}
                    </div>
                  </div>
                </div>
              </div>

              {/* Content Section */}
              <div className="lg:col-span-7 mt-8 lg:mt-0">
                <div className="space-y-4">
                  {/* Title and Badge */}
                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="h-1 w-16 bg-amber-400 rounded-full"></div>
                      <span className="text-amber-700 text-sm font-medium">
                        Event Detail
                      </span>
                    </div>
                    <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 leading-tight text-gray-900">
                      {event.title}
                    </h1>
                  </div>

                  {/* Event Info Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="flex items-center gap-3 bg-white/60 backdrop-blur-sm rounded-lg p-3 border border-amber-200/50 shadow-sm">
                      <div className="flex items-center justify-center w-10 h-10 bg-amber-100 rounded-full">
                        <Calendar size={18} className="text-amber-700" />
                      </div>
                      <div>
                        <p className="text-amber-700 text-xs font-medium">
                          Tanggal
                        </p>
                        <p className="text-gray-800 font-semibold text-sm">
                          {event.date}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 bg-white/60 backdrop-blur-sm rounded-lg p-3 border border-amber-200/50 shadow-sm">
                      <div className="flex items-center justify-center w-10 h-10 bg-amber-100 rounded-full">
                        <MapPin size={18} className="text-amber-700" />
                      </div>
                      <div>
                        <p className="text-amber-700 text-xs font-medium">
                          Lokasi
                        </p>
                        <p className="text-gray-800 font-semibold text-sm">
                          {event.location}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 bg-white/60 backdrop-blur-sm rounded-lg p-3 border border-amber-200/50 shadow-sm">
                      <div className="flex items-center justify-center w-10 h-10 bg-amber-100 rounded-full">
                        <Users size={18} className="text-amber-700" />
                      </div>
                      <div>
                        <p className="text-amber-700 text-xs font-medium">
                          Peserta
                        </p>
                        <p className="text-gray-800 font-semibold text-sm">
                          {event.participants || "50"}+ Orang
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <div className="bg-white/40 backdrop-blur-sm rounded-lg p-4 border border-amber-200/30 shadow-sm">
                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                      Tentang Kegiatan
                    </h3>
                    <p className="text-gray-700 leading-relaxed text-sm">
                      {event.description}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg
            className="w-full h-3 sm:h-4 md:h-6"
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
          >
            <path
              d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
              className="fill-yellow-50"
            ></path>
          </svg>
        </div>
      </div>

      {/* Separator Section */}
      <div className="relative py-8 bg-gradient-to-r from-amber-100 via-yellow-50 to-orange-100">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center">
            <div className="flex items-center gap-4">
              <div className="h-px w-16 bg-gradient-to-r from-transparent to-amber-300"></div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-amber-400 rounded-full"></div>
                <div className="w-3 h-3 bg-amber-500 rounded-full"></div>
                <div className="w-2 h-2 bg-amber-400 rounded-full"></div>
              </div>
              <div className="h-px w-16 bg-gradient-to-l from-transparent to-amber-300"></div>
            </div>
          </div>
        </div>

        {/* Decorative waves */}
        <div className="absolute top-0 left-0 right-0">
          <svg
            className="w-full h-4"
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
          >
            <path
              d="M985.66,92.83C906.67,72,823.78,31,743.84,14.19c-82.26-17.34-168.06-16.33-250.45.39-57.84,11.73-114,31.07-172,41.86A600.21,600.21,0,0,1,0,27.35V120H1200V95.8C1132.19,118.92,1055.71,111.31,985.66,92.83Z"
              className="fill-amber-50 opacity-60"
            ></path>
          </svg>
        </div>

        <div className="absolute bottom-0 left-0 right-0">
          <svg
            className="w-full h-4"
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
          >
            <path
              d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
              className="fill-yellow-50"
            ></path>
          </svg>
        </div>
      </div>

      <div
        ref={contentRef}
        className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16"
        style={{ opacity: 0, transform: "translateY(50px)" }}
      >
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-1 w-16 bg-[#FC696D] rounded-full"></div>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
              Galeri Foto
            </h2>
          </div>
          <p className="text-gray-600 mb-8">
            Dokumentasi kegiatan {event.title} yang telah berlangsung
          </p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-4 ...">
          {galleryImages.map((image, index) => (
            <GalleryImage
              key={index}
              src={image}
              alt={`${event.title} foto ${index + 1}`}
              index={index}
              onClick={() => openModal(index)}
            />
          ))}
        </div>

        {event.gdriveUrl && (
          <div className="text-center mt-8 pt-8 border-t border-gray-200">
            <a
              href={event.gdriveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-6 py-3 bg-white text-[#4285F4] rounded-lg font-semibold transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-1 border border-gray-200"
            >
              <Image
                src="/gdrive-logo.png"
                width={24}
                height={24}
                alt="Google Drive Logo"
              />
              <span>Lihat Dokumentasi Lengkap di Google Drive</span>
            </a>
          </div>
        )}

        {relatedEvents.length > 0 && (
          <div className="border-t border-gray-200 pt-6 sm:pt-8">
            <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-6">
              Kegiatan Terkait
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {relatedEvents.map((relatedEvent) => (
                <Link
                  key={relatedEvent.id}
                  href={`/event/${relatedEvent.id}`}
                  className="group bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow duration-300"
                >
                  <div className="relative h-36 sm:h-48">
                    <Image
                      src={relatedEvent.imageUrl}
                      alt={relatedEvent.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-3 sm:p-4">
                    <h4 className="font-semibold text-gray-900 mb-2 group-hover:text-[#FC696D] transition-colors text-sm sm:text-base line-clamp-2">
                      {relatedEvent.title}
                    </h4>
                    <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-600">
                      <Calendar
                        size={12}
                        className="sm:w-3.5 sm:h-3.5 flex-shrink-0"
                      />
                      <span>{relatedEvent.date}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      <ImageModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        images={galleryImages}
        currentIndex={currentImageIndex}
        setCurrentIndex={setCurrentImageIndex}
      />
    </div>
  );
}
