"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { apiUrl } from "@/lib/api";

const LatinCrossIcon = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M12 3v18" />
    <path d="M6.5 8.5h11" />
  </svg>
);

export default function RenunganButton() {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [renunganData, setRenunganData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isVisible, setIsVisible] = useState(false);
  const [isButtonHidden, setIsButtonHidden] = useState(false);

  const pathname = usePathname();
  const openPopup = () => setIsPopupOpen(true);
  const closePopup = () => setIsPopupOpen(false);
  const hideButton = () => {
    setIsPopupOpen(false);
    setIsButtonHidden(true);
  };

  useEffect(() => {
    const fetchRenungan = async () => {
      setLoading(true);
      try {
        const response = await fetch(apiUrl("/api/getRenungan"));
        const result = await response.json();
        if (response.ok && result.success) {
          setRenunganData(result.data);
        } else {
          setRenunganData(null);
        }
      } catch (err) {
        console.error("Error fetching renungan:", err);
        setRenunganData(null);
      } finally {
        setLoading(false);
      }
    };

    fetchRenungan();
    const timer = setTimeout(() => setIsVisible(true), 120);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && isPopupOpen) {
        closePopup();
      }
    };

    if (isPopupOpen) {
      document.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isPopupOpen]);

  if (pathname !== "/" || isButtonHidden) {
    return null;
  }

  return (
    <>
      {/* Backdrop click-outside handler when popup is open */}
      <div
        onClick={closePopup}
        aria-hidden="true"
        className={`fixed inset-0 z-40 bg-[#140E05]/20 backdrop-blur-[1px] transition-opacity duration-250 ${
          isPopupOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Shared bottom-left anchor so button smoothly unfolds into the card */}
      <div className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-50">
        {/* Collapsed Trigger Button */}
        <div
          className={`origin-bottom-left transition-[opacity,transform] duration-250 ease-out ${
            isVisible && !isPopupOpen
              ? "opacity-100 scale-100 translate-y-0 pointer-events-auto"
              : "opacity-0 scale-95 translate-y-2 pointer-events-none"
          }`}
        >
          <div className="bg-white rounded-xl border border-[#E6D6B0] shadow-[0_8px_24px_rgba(38,26,0,0.16)] hover:shadow-[0_12px_28px_rgba(38,26,0,0.22)] hover:border-[#AD7E2D]/70 transition-[box-shadow,border-color] duration-200 overflow-hidden">
            <div
              aria-hidden="true"
              className="h-[3px] w-full bg-gradient-to-r from-[#D4AF37] via-[#AD7E2D] to-[#8B2E2F]"
            />
            <div className="inline-flex items-center">
              <button
                type="button"
                onClick={openPopup}
                className="inline-flex items-center gap-2.5 pl-3.5 pr-2.5 py-2.5 text-left cursor-pointer hover:bg-[#FAF4E4]/50 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#8B2E2F]"
                title={
                  loading
                    ? "Memuat renungan..."
                    : renunganData
                    ? "Klik untuk membaca renungan hari ini"
                    : "Renungan harian akan segera hadir"
                }
                aria-label="Buka renungan harian"
                aria-expanded={isPopupOpen}
              >
                <LatinCrossIcon className="w-4 h-4 text-[#8B2E2F] flex-shrink-0" />
                <span className="font-playfair text-xs sm:text-sm font-semibold text-[#261A00] whitespace-nowrap">
                  {loading
                    ? "Memuat renungan..."
                    : renunganData
                    ? "Renungan Hari Ini"
                    : "Renungan akan hadir"}
                </span>
              </button>

              <button
                type="button"
                onClick={hideButton}
                className="p-2 mr-1 rounded-lg text-[#8C7A5E] hover:text-[#8B2E2F] hover:bg-[#FAF3E0] transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B2E2F]"
                title="Sembunyikan tombol renungan"
                aria-label="Sembunyikan tombol renungan"
              >
                <X className="w-3.5 h-3.5" strokeWidth={1.8} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Expanded Popup Card — unfolds smoothly from the exact same anchor */}
        <div
          role="dialog"
          aria-modal="false"
          aria-labelledby="renungan-popup-title"
          className={`absolute bottom-0 left-0 w-[calc(100vw-2rem)] max-w-[340px] origin-bottom-left transition-[opacity,transform] duration-300 ease-out ${
            isPopupOpen
              ? "opacity-100 scale-100 translate-y-0 pointer-events-auto"
              : "opacity-0 scale-90 translate-y-2 pointer-events-none"
          }`}
        >
          <div className="bg-white rounded-2xl border border-[#E6D6B0] shadow-[0_20px_50px_rgba(26,18,6,0.28)] overflow-hidden">
            {/* Matching gold-to-maroon liturgical top bar */}
            <div
              aria-hidden="true"
              className="h-1 w-full bg-gradient-to-r from-[#D4AF37] via-[#AD7E2D] to-[#8B2E2F]"
            />

            {/* Header */}
            <div className="px-5 pt-4 pb-3 flex items-center justify-between gap-3 border-b border-[#E6D6B0]/60 bg-gradient-to-b from-[#FFFDF7] to-white">
              <div className="inline-flex items-center gap-2">
                <LatinCrossIcon className="w-4 h-4 text-[#8B2E2F] flex-shrink-0" />
                <span className="text-xs font-semibold text-[#8B2E2F] tracking-wide">
                  Renungan Hari Ini
                </span>
              </div>
              <button
                type="button"
                onClick={closePopup}
                className="p-1.5 rounded-lg text-[#8C7A5E] hover:text-[#8B2E2F] hover:bg-[#FAF3E0] transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B2E2F]"
                aria-label="Tutup dialog renungan"
              >
                <X className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
              </button>
            </div>

            {/* Body */}
            <div className="p-5 bg-gradient-to-b from-white to-[#FFFDF7]">
              <h2
                id="renungan-popup-title"
                className="font-playfair text-lg sm:text-xl font-semibold text-[#261A00] leading-snug mb-3.5 text-balance"
              >
                {loading
                  ? "Memuat Renungan..."
                  : renunganData?.judul || "Renungan Hari Ini"}
              </h2>

              <blockquote className="rounded-xl bg-[#FAF4E4]/80 border border-[#E6D6B0]/70 border-l-[3px] border-l-[#D4AF37] px-4 py-3 text-sm text-[#3F3526] leading-relaxed italic text-pretty">
                &ldquo;
                {loading
                  ? "Memuat ayat pembuka..."
                  : renunganData?.ayatPembuka ||
                    "Renungan harian sedang dipersiapkan."}
                &rdquo;
              </blockquote>
            </div>

            {/* Footer */}
            <div className="px-5 py-2.5 bg-gradient-to-r from-[#FAF3E0]/85 to-[#FDF8EB] border-t border-[#E6D6B0]/70 flex items-center justify-between text-[11px] text-[#8C7A5E]">
              <span>Sumber: renunganpkarmcse.com</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
