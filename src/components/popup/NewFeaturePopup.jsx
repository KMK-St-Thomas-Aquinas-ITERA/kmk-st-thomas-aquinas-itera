"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import anime from "animejs/lib/anime.es.js";

export default function FeatureNotificationPopup() {
  // State untuk mengelola visibilitas overlay dan blur
  const [isOpen, setIsOpen] = useState(true);
  const [showOverlay, setShowOverlay] = useState(true);
  
  const popupRef = useRef(null);
  const iconRef = useRef(null);
  const contentRef = useRef(null);
  const buttonRef = useRef(null);
  const closeButtonRef = useRef(null);
  const overlayRef = useRef(null);

  useEffect(() => {
    // Langsung tampilkan popup dan animasi
    setTimeout(() => {
      // Jalankan animasi popup
      if (popupRef.current) {
        anime({
          targets: popupRef.current,
          translateY: [20, 0],
          opacity: [0, 1],
          easing: 'easeOutExpo',
          duration: 800,
        });
      }

      // Animasi untuk icon
      if (iconRef.current) {
        anime({
          targets: iconRef.current,
          scale: [0.5, 1],
          opacity: [0, 1],
          easing: 'easeOutExpo',
          duration: 800,
          delay: 200
        });
      }

      // Animasi untuk konten
      if (contentRef.current) {
        anime({
          targets: contentRef.current,
          translateX: [-20, 0],
          opacity: [0, 1],
          easing: 'easeOutExpo',
          duration: 800,
          delay: 300
        });
      }

      // Animasi untuk tombol
      if (buttonRef.current) {
        anime({
          targets: buttonRef.current,
          translateY: [10, 0],
          opacity: [0, 1],
          easing: 'easeOutExpo',
          duration: 800,
          delay: 400
        });
      }

      // Animasi untuk tombol tutup
      if (closeButtonRef.current) {
        anime({
          targets: closeButtonRef.current,
          scale: [0.8, 1],
          opacity: [0, 1],
          easing: 'easeOutExpo',
          duration: 800,
          delay: 500
        });
      }
    }, 500);
  }, []);

  const closePopup = () => {
    // Hilangkan overlay terlebih dahulu (ini akan menghilangkan blur)
    setShowOverlay(false);
    
    // Animasi menutup popup
    anime({
      targets: popupRef.current,
      translateY: [0, 20],
      opacity: [1, 0],
      easing: 'easeOutExpo',
      duration: 500,
      complete: () => {
        setIsOpen(false);
        // Simpan flag bahwa user sudah melihat notifikasi
        localStorage.setItem("hasSeenNewFeatureNotification", "true");
      }
    });
  };

  // Handler khusus untuk tombol Lihat Sekarang
  const handleViewNowClick = (e) => {
    // Hapus overlay (blur) sebelum navigasi
    setShowOverlay(false);
    
    // Tidak perlu menunda navigasi, karena kita ingin segera pindah ke halaman lagu-misa
    // Overlay sudah dihapus dengan setShowOverlay(false)
  };

  // Jika popup tidak terbuka lagi, jangan render apapun
  if (!isOpen) return null;

  return (
    <>
      {/* Overlay semi-transparan untuk membuat background blur - dikontrol dengan state showOverlay */}
      {showOverlay && (
        <div 
          ref={overlayRef}
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 transition-opacity duration-300"
          onClick={closePopup}
        />
      )}

      {/* Popup - Posisi tengah layar */}
      <div 
        ref={popupRef}
        className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 max-w-md w-11/12 bg-gradient-to-r from-[#8B2E2F] to-[#AD7E2D] text-white rounded-xl shadow-2xl p-5 z-50 flex items-center"
        style={{ opacity: 0 }}
      >
        {/* Icon */}
        <div 
          ref={iconRef}
          className="flex-shrink-0 mr-4 bg-white/20 rounded-full p-3 backdrop-blur-sm"
          style={{ opacity: 0, transform: 'scale(0.5)' }}
        >
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            className="h-10 w-10 text-[#E6C656]"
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

        {/* Content */}
        <div 
          ref={contentRef}
          className="flex-grow"
          style={{ opacity: 0, transform: 'translateX(-20px)' }}
        >
          <h3 className="font-bold text-xl mb-1">Fitur Baru: Lagu Misa dan Kalender Liturgi</h3>
          <p className="text-white/90 text-base mb-3">Note: <br></br>Isi lagu misa masih menggunakan data dummy</p>
          <p className="text-white/90 text-base">Kami telah menambahkan fitur baru yang memungkinkan Anda untuk mengakses lagu-lagu misa dan kalender liturgi dengan lebih mudah.</p>
          <Link 
            href="/lagu-misa" 
            ref={buttonRef}
            className="mt-2 inline-flex items-center gap-2 px-5 py-2.5 bg-[#E2B732] text-[#7A1818] rounded-lg text-base font-medium hover:bg-[#F0CA45] transition-all duration-300"
            style={{ opacity: 0, transform: 'translateY(10px)' }}
            onClick={(e) => {
              handleViewNowClick(e);
              closePopup();
            }}
          >
            <span>Lihat Sekarang</span>
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              className="h-5 w-5" 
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
          </Link>
        </div>

        {/* Close Button */}
        <button
          ref={closeButtonRef}
          className="absolute -top-3 -right-3 bg-[#8B2E2F] rounded-full p-1.5 shadow-lg hover:bg-[#6b2324] transition-colors duration-300"
          onClick={closePopup}
          style={{ opacity: 0, transform: 'scale(0.8)' }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>
    </>
  );
}