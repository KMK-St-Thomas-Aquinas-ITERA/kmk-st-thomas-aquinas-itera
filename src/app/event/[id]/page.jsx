"use client";

import React, { useState, useEffect, useRef } from "react";
import { useParams } from "next/navigation";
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
  const { event, loading } = useEventById(params.id);
  const { events: allEvents } = useEvents();
  const [modalOpen, setModalOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const headerRef = useRef(null);
  const contentRef = useRef(null);

  const relatedEvents = allEvents
    .filter(
      (item) => item.category === event?.category && item.id !== event?.id
    )
    .slice(0, 3);

  useEffect(() => {
    if (event) {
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
    <div className="min-h-screen bg-yellow-50">
      <div
        ref={headerRef}
        className="relative bg-gradient-to-br from-[#8B2E2F] to-[#AD7E2D] text-white py-12 sm:py-16 md:py-20 overflow-hidden"
        style={{ opacity: 0, transform: "translateY(-30px)" }}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-start gap-6 sm:gap-8">
            <div className="w-full lg:w-1/3">
              <div className="relative h-48 sm:h-64 md:h-80 rounded-xl overflow-hidden shadow-2xl mx-auto max-w-sm lg:max-w-none">
                <Image
                  src={event.imageUrl}
                  alt={event.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute top-4 left-4 bg-[#FC696D] text-white px-3 py-1 rounded-full text-sm font-medium">
                  {event.category}
                </div>
              </div>
            </div>
            <div className="w-full lg:w-2/3">
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4">
                {event.title}
              </h1>
              <div className="h-1 w-16 sm:w-24 bg-yellow-300 mb-4 sm:mb-6"></div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-4 sm:mb-6">
                <div className="flex items-center gap-3 text-yellow-100">
                  <Calendar size={18} className="sm:w-5 sm:h-5 flex-shrink-0" />
                  <p>{event.date}</p>
                </div>
                <div className="flex items-center gap-3 text-yellow-100">
                  <MapPin size={18} className="sm:w-5 sm:h-5 flex-shrink-0" />
                  <p>{event.location}</p>
                </div>
                <div className="flex items-center gap-3 text-yellow-100">
                  <Users size={18} className="sm:w-5 sm:h-5 flex-shrink-0" />
                  <p>{event.participants}+ Peserta</p>
                </div>
              </div>
              <p className="text-base sm:text-lg text-yellow-100 leading-relaxed max-w-2xl">
                {event.description}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div
        ref={contentRef}
        className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12"
        style={{ opacity: 0, transform: "translateY(50px)" }}
      >
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 sm:mb-8">
          Galeri Foto
        </h2>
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
