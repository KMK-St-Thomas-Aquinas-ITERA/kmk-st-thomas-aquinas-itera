"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { apiUrl } from "@/lib/api";

export default function RenunganButton() {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [renunganData, setRenunganData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isButtonHidden, setIsButtonHidden] = useState(false);

  const pathname = usePathname();
  const openPopup = () => setIsPopupOpen(true);
  const closePopup = () => setIsPopupOpen(false);
  const hideButton = () => setIsButtonHidden(true);

  const fetchRenungan = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(apiUrl("/api/getRenungan"));
      const result = await response.json();

      if (response.ok && result.success) {
        setRenunganData(result.data);
      } else {
        setError(result.message || "Gagal mengambil renungan.");
        setRenunganData(null);
      }
    } catch (err) {
      console.error("Error fetching renungan:", err);
      setError("Tidak dapat terhubung ke server untuk mengambil renungan.");
      setRenunganData(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRenungan();
    const timer = setTimeout(() => setIsVisible(true), 100);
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
      document.body.style.overflow = "unset";
    };
  }, [isPopupOpen]);

  if (pathname !== "/" || isButtonHidden) {
    return null;
  }

  return (
    <>
      <div className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 lg:bottom-8 lg:left-8 z-50">
        <button
          onClick={openPopup}
          className={`
            relative
            px-2 py-2 
            sm:px-3 sm:py-3 
            lg:px-4 lg:py-3
            bg-[#f8e8b0]
            text-[#5D4037] font-light 
            rounded-lg sm:rounded-xl 
            shadow-lg sm:shadow-2xl 
            transition-all duration-300 ease-out
            hover:shadow-2xl hover:shadow-[#D4AF37]/30
            hover:scale-105 hover:bg-[#f5df8e] 
            active:scale-95
            cursor-pointer 
            max-w-[160px] sm:max-w-[180px] lg:max-w-[200px]
            text-left leading-relaxed 
            border border-[#D4AF37]/30 backdrop-blur-sm
            ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-full opacity-0"
            }
            focus:outline-none focus:ring-4 focus:ring-[#D4AF37]/30 focus:ring-offset-2
          `}
          title={
            loading
              ? "Memuat renungan..."
              : renunganData
              ? "Klik untuk membaca renungan inspiratif hari ini"
              : "Tidak ada renungan hari ini."
          }
          style={{
            fontFamily: "'Crimson Text', 'Georgia', 'Times New Roman', serif",
            textShadow: "0 1px 2px rgba(0,0,0,0.2)",
          }}
          aria-label="Buka renungan harian"
        >
          <div className="flex items-center gap-1 sm:gap-2">
            <div className="text-sm sm:text-base lg:text-lg opacity-80 flex-shrink-0 text-[#8B4513]">
              ✝
            </div>
            <div className="flex-1 min-w-0 font-playfair">
              {loading ? (
                <span className="italic font-playfair opacity-90 text-xs sm:text-xs lg:text-sm">
                  Memuat Renungan...
                </span>
              ) : renunganData ? (
                <span className="leading-relaxed text-xs sm:text-sm lg:text-base block font-playfair font-medium">
                  Renungan Hari Ini
                </span>
              ) : (
                <span className="italic opacity-80 text-xs sm:text-xs lg:text-sm">
                  Renungan akan hadir...
                </span>
              )}
            </div>
          </div>

          {/* Floating indicator */}
          {!loading && renunganData && (
            <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-[#8B4513] rounded-full border border-[#F5DEB3] shadow-lg"></div>
          )}

          {/* Tombol close untuk menyembunyikan renungan button */}
          <div
            onClick={(e) => {
              e.stopPropagation();
              hideButton();
            }}
            className="absolute -top-1 -right-1 w-5 h-5 bg-[#F5DEB3] hover:bg-[#DEB887] text-[#8B4513] rounded-full flex items-center justify-center text-xs transition-all duration-200 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:ring-offset-1 z-10 cursor-pointer border border-[#D4AF37]/30"
            title="Sembunyikan tombol renungan"
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                e.stopPropagation();
                hideButton();
              }
            }}
            style={{
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
            }}
          >
            <X size={12} />
          </div>
        </button>
      </div>

      {isPopupOpen && (
        <div
          className="fixed inset-0 z-[999]"
          onClick={(e) => e.target === e.currentTarget && closePopup()}
        >
          {/* Container untuk animasi transformasi */}
          <div
            className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 lg:bottom-8 lg:left-8 z-50"
            style={{
              transformOrigin: "bottom left",
            }}
          >
            <div
              className={`
                relative
                bg-gradient-to-br from-[#FFF8DC] via-[#FDEBD0] to-[#F5E6D3] 
                shadow-2xl 
                transform transition-all duration-700 ease-out
                ${
                  isPopupOpen
                    ? "w-[45vw] sm:w-[30vw] lg:w-[20vw] max-w-[280px] h-auto scale-100 opacity-100"
                    : "w-[160px] sm:w-[180px] lg:w-[200px] h-[60px] scale-95 opacity-0"
                }
                overflow-hidden
                before:absolute before:inset-0 before:bg-gradient-to-br 
                before:from-[#F5DEB3]/20 before:via-transparent before:to-[#DEB887]/20
                before:rounded-none before:pointer-events-none
                after:absolute after:inset-0 after:bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMS41IiBmaWxsPSIjOEI0NTEzIiBmaWxsLW9wYWNpdHk9IjAuMDUiLz4KPC9zdmc+')] after:opacity-60 after:pointer-events-none
              `}
              style={{
                fontFamily:
                  "'Crimson Text', 'Georgia', 'Times New Roman', serif",
                boxShadow:
                  "0 25px 50px -12px rgba(0, 0, 0, 0.4), 0 0 0 1px rgba(212, 175, 55, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.4)",
                borderRadius: "8px 8px 15px 15px",
                background: `
                  linear-gradient(135deg, #FFF8DC 0%, #FDEBD0 50%, #F5E6D3 100%),
                  repeating-linear-gradient(
                    90deg,
                    transparent,
                    transparent 2px,
                    rgba(139, 69, 19, 0.02) 2px,
                    rgba(139, 69, 19, 0.02) 4px
                  ),
                  repeating-linear-gradient(
                    0deg,
                    transparent,
                    transparent 20px,
                    rgba(139, 69, 19, 0.03) 20px,
                    rgba(139, 69, 19, 0.03) 22px
                  )
                `,
                clipPath: "polygon(0 0, 100% 0, 98% 100%, 2% 100%)",
                padding: isPopupOpen
                  ? "0.75rem 1rem 1rem 1rem"
                  : "0.5rem 0.75rem",
              }}
            >
              {/* Ornamen kertas gulungan - hanya tampil saat modal terbuka */}
              {isPopupOpen && (
                <>
                  {/* String/tali gulungan */}
                  <div className="absolute left-1/2 -top-2 w-1 h-4 bg-gradient-to-b from-[#8B4513] to-[#A0522D] rounded-full transform -translate-x-1/2 shadow-sm"></div>
                  <div className="absolute left-1/2 -bottom-2 w-1 h-4 bg-gradient-to-b from-[#A0522D] to-[#8B4513] rounded-full transform -translate-x-1/2 shadow-sm"></div>

                  {/* Ornamen pinggir kiri */}
                  <div
                    className="absolute left-0 top-8 bottom-8 w-3 bg-gradient-to-b from-[#D2B48C] via-[#F5DEB3] to-[#D2B48C] opacity-40"
                    style={{
                      background: `
                        repeating-linear-gradient(
                          to bottom,
                          rgba(210, 180, 140, 0.6) 0px,
                          rgba(245, 222, 179, 0.8) 8px,
                          rgba(222, 184, 135, 0.6) 16px,
                          rgba(245, 222, 179, 0.8) 24px
                        )
                      `,
                      borderRight: "1px solid rgba(212, 175, 55, 0.2)",
                      clipPath: "polygon(0 0, 90% 0, 100% 100%, 10% 100%)",
                    }}
                  ></div>

                  {/* Ornamen pinggir kanan */}
                  <div
                    className="absolute right-0 top-8 bottom-8 w-3 bg-gradient-to-b from-[#D2B48C] via-[#F5DEB3] to-[#D2B48C] opacity-40"
                    style={{
                      background: `
                        repeating-linear-gradient(
                          to bottom,
                          rgba(210, 180, 140, 0.6) 0px,
                          rgba(245, 222, 179, 0.8) 8px,
                          rgba(222, 184, 135, 0.6) 16px,
                          rgba(245, 222, 179, 0.8) 24px
                        )
                      `,
                      borderLeft: "1px solid rgba(212, 175, 55, 0.2)",
                      clipPath: "polygon(10% 0, 100% 0, 90% 100%, 0% 100%)",
                    }}
                  ></div>

                  {/* Border ornamen dengan pola vintage */}
                  <div className="absolute inset-x-4 top-2 bottom-2 pointer-events-none">
                    {/* Corner ornaments */}
                    <div className="absolute top-0 left-0 w-8 h-8 opacity-20">
                      <div className="absolute inset-0 border-l-2 border-t-2 border-[#D4AF37] rounded-tl-lg"></div>
                      <div className="absolute top-1 left-1 w-2 h-2 bg-[#D4AF37] rounded-full opacity-60"></div>
                    </div>
                    <div className="absolute top-0 right-0 w-8 h-8 opacity-20">
                      <div className="absolute inset-0 border-r-2 border-t-2 border-[#D4AF37] rounded-tr-lg"></div>
                      <div className="absolute top-1 right-1 w-2 h-2 bg-[#D4AF37] rounded-full opacity-60"></div>
                    </div>
                    <div className="absolute bottom-0 left-0 w-8 h-8 opacity-20">
                      <div className="absolute inset-0 border-l-2 border-b-2 border-[#D4AF37] rounded-bl-lg"></div>
                      <div className="absolute bottom-1 left-1 w-2 h-2 bg-[#D4AF37] rounded-full opacity-60"></div>
                    </div>
                    <div className="absolute bottom-0 right-0 w-8 h-8 opacity-20">
                      <div className="absolute inset-0 border-r-2 border-b-2 border-[#D4AF37] rounded-br-lg"></div>
                      <div className="absolute bottom-1 right-1 w-2 h-2 bg-[#D4AF37] rounded-full opacity-60"></div>
                    </div>

                    {/* Side decorative elements */}
                    <div className="absolute left-0 top-1/4 w-1 h-8 bg-gradient-to-b from-transparent via-[#D4AF37] to-transparent opacity-30"></div>
                    <div className="absolute left-0 top-3/4 w-1 h-8 bg-gradient-to-b from-transparent via-[#D4AF37] to-transparent opacity-30"></div>
                    <div className="absolute right-0 top-1/4 w-1 h-8 bg-gradient-to-b from-transparent via-[#D4AF37] to-transparent opacity-30"></div>
                    <div className="absolute right-0 top-3/4 w-1 h-8 bg-gradient-to-b from-transparent via-[#D4AF37] to-transparent opacity-30"></div>
                  </div>
                </>
              )}

              {/* Tombol close - hanya tampil saat modal terbuka */}
              {isPopupOpen && (
                <button
                  onClick={closePopup}
                  className="absolute top-1 right-1 sm:top-2 sm:right-2 p-1 sm:p-1.5 text-[#8B4513] hover:text-[#A0522D] hover:bg-white/40 rounded-full transition-all duration-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:ring-offset-2 group z-20 backdrop-blur-sm"
                  aria-label="Tutup dialog renungan"
                  style={{
                    background: "rgba(255, 248, 220, 0.8)",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                  }}
                >
                  <X
                    size={14}
                    className="sm:w-4 sm:h-4 group-hover:rotate-90 transition-transform duration-300"
                  />
                </button>
              )}

              {/* Konten modal */}
              {isPopupOpen ? (
                <div
                  className="relative z-10 text-center h-full pt-2 px-1"
                  style={{
                    background:
                      "linear-gradient(to bottom, rgba(255,248,220,0.1), transparent, rgba(245,222,179,0.1))",
                  }}
                >
                  <div className="mb-2 sm:mb-3 relative">
                    {/* Ornamen dekoratif atas */}
                    <div className="flex justify-center mb-2">
                      <div className="w-16 h-0.5 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent opacity-60"></div>
                    </div>

                    {/* Tampilkan judul renungan */}
                    <h2
                      className="text-[11px] sm:text-sm lg:text-base font-normal text-[#5D4037] mb-1 sm:mb-2 leading-tight px-1 relative"
                      style={{
                        fontFamily:
                          "'Playfair Display', 'Crimson Text', 'Georgia', serif",
                        textShadow: "0 2px 4px rgba(0,0,0,0.1)",
                      }}
                    >
                      {loading
                        ? "Memuat Renungan..."
                        : renunganData?.judul || "Renungan Hari Ini"}
                    </h2>

                    {/* Ornamen dekoratif bawah */}
                    <div className="flex justify-center">
                      <div className="w-12 h-0.5 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent opacity-40"></div>
                    </div>
                  </div>

                  {/* Tampilkan ayat pembuka di modal */}
                  <div
                    className="text-[10px] sm:text-xs lg:text-sm text-[#6D4C41] leading-relaxed italic mb-2 sm:mb-3 px-1 sm:px-2 relative"
                    style={{
                      fontFamily: "'Crimson Text', 'Georgia', serif",
                      lineHeight: "1.4",
                      background:
                        "linear-gradient(to right, rgba(212,175,55,0.05), rgba(212,175,55,0.1), rgba(212,175,55,0.05))",
                      borderLeft: "2px solid rgba(212,175,55,0.3)",
                      borderRight: "2px solid rgba(212,175,55,0.3)",
                      padding: "0.5rem",
                      margin: "0 0.25rem",
                    }}
                  >
                    <span className="text-sm sm:text-base lg:text-lg text-[#D4AF37] mr-0.5 sm:mr-1 drop-shadow-sm">
                      "
                    </span>
                    <span className="inline-block">
                      {loading
                        ? "Memuat Ayat Pembuka..."
                        : renunganData?.ayatPembuka || "Tidak ada Ayat Pembuka"}
                    </span>
                    <span className="text-sm sm:text-base lg:text-lg text-[#D4AF37] ml-0.5 sm:ml-1 drop-shadow-sm">
                      "
                    </span>
                  </div>

                  {/* Footer dengan informasi sumber */}
                  <div
                    className="flex flex-col sm:flex-row items-center justify-end pt-1 sm:pt-2 border-t border-[#D4AF37]/30 gap-1 relative"
                    style={{
                      background:
                        "linear-gradient(to right, rgba(212,175,55,0.05), transparent, rgba(212,175,55,0.05))",
                    }}
                  >
                    {/* Ornamen dekoratif footer */}
                    <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-6 h-0.5 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent"></div>

                    <div className="flex items-center gap-1 text-[#8B4513]/70">
                      <span className="text-xs drop-shadow-sm">✨</span>
                      <span
                        className="text-[8px] lg:text-xs sm:text-xs md:text-xs italic"
                        style={{
                          fontFamily: "'Crimson Text', 'Georgia', serif",
                        }}
                      >
                        Sumber: renunganpkarmcse.com
                      </span>
                    </div>
                  </div>
                </div>
              ) : (
                /* Konten tombol kecil */
                <div className="flex items-center gap-1 sm:gap-2">
                  <div className="text-sm sm:text-base lg:text-lg opacity-90 flex-shrink-0">
                    ✝
                  </div>
                  <div className="flex-1 min-w-0">
                    {loading ? (
                      <span className="italic opacity-90 text-xs sm:text-xs lg:text-sm">
                        Memuat Renungan...
                      </span>
                    ) : renunganData ? (
                      <span className="leading-relaxed text-xs sm:text-sm lg:text-base block font-medium">
                        Renungan Hari Ini
                      </span>
                    ) : (
                      <span className="italic opacity-80 text-xs sm:text-xs lg:text-sm">
                        Renungan akan hadir...
                      </span>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
