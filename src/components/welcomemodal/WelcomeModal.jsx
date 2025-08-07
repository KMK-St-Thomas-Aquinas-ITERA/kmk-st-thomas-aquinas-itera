"use client";

import { useState, useEffect } from "react";
import { X } from "lucide-react";
import Image from "next/image";

export default function WelcomeModal() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsModalOpen(true);
      setTimeout(() => setIsAnimating(true), 100);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  const closeModal = () => {
    setIsAnimating(false);
    setTimeout(() => {
      setIsModalOpen(false);
    }, 300);
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && isModalOpen) {
        closeModal();
      }
    };

    if (isModalOpen) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [isModalOpen]);

  if (!isModalOpen) {
    return null;
  }

  return (
    <div
      className={`fixed inset-0 z-[9999] backdrop-blur-sm flex items-center justify-center p-4 transition-all duration-500 ${
        isAnimating ? "bg-black/50 opacity-100" : "bg-black/0 opacity-0"
      }`}
      onClick={(e) => e.target === e.currentTarget && closeModal()}
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-title"
      aria-describedby="welcome-description"
    >
      <div
        className={`
          relative
          bg-gradient-to-br from-[#FFF8DC] via-[#FDEBD0] to-[#F5E6D3] 
          shadow-2xl 
          transform transition-all duration-700 ease-out
          w-[85vw] sm:w-[60vw] md:w-[50vw] lg:w-[40vw] xl:w-[30vw] 
          max-w-[400px] min-h-[250px] h-auto
          ${
            isAnimating
              ? "scale-100 opacity-100 translate-y-0"
              : "scale-90 opacity-0 translate-y-8"
          }
          overflow-hidden
          before:absolute before:inset-0 before:bg-gradient-to-br 
          before:from-[#F5DEB3]/20 before:via-transparent before:to-[#DEB887]/20
          before:rounded-none before:pointer-events-none
          after:absolute after:inset-0 after:bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMS41IiBmaWxsPSIjOEI0NTEzIiBmaWxsLW9wYWNpdHk9IjAuMDUiLz4KPC9zdmc+')] after:opacity-60 after:pointer-events-none
        `}
        style={{
          fontFamily: "'Crimson Text', 'Georgia', 'Times New Roman', serif",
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
          padding: "1rem 1.5rem 1.5rem 1.5rem",
        }}
      >
        <>
          <div className="absolute left-1/2 -top-2 w-1 h-4 bg-gradient-to-b from-[#8B4513] to-[#A0522D] rounded-full transform -translate-x-1/2 shadow-sm"></div>
          <div className="absolute left-1/2 -bottom-2 w-1 h-4 bg-gradient-to-b from-[#A0522D] to-[#8B4513] rounded-full transform -translate-x-1/2 shadow-sm"></div>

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

          <div className="absolute inset-x-4 top-2 bottom-2 pointer-events-none">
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

            <div className="absolute left-0 top-1/4 w-1 h-8 bg-gradient-to-b from-transparent via-[#D4AF37] to-transparent opacity-30"></div>
            <div className="absolute left-0 top-3/4 w-1 h-8 bg-gradient-to-b from-transparent via-[#D4AF37] to-transparent opacity-30"></div>
            <div className="absolute right-0 top-1/4 w-1 h-8 bg-gradient-to-b from-transparent via-[#D4AF37] to-transparent opacity-30"></div>
            <div className="absolute right-0 top-3/4 w-1 h-8 bg-gradient-to-b from-transparent via-[#D4AF37] to-transparent opacity-30"></div>
          </div>
        </>

        <button
          onClick={closeModal}
          className="absolute top-3 right-3 p-2 text-[#8B4513] hover:text-[#A0522D] hover:bg-white/40 rounded-full transition-all duration-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:ring-offset-2 group z-20 backdrop-blur-sm"
          aria-label="Tutup modal selamat datang"
          style={{
            background: "rgba(255, 248, 220, 0.8)",
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
          }}
        >
          <X
            size={20}
            className="group-hover:rotate-90 transition-transform duration-300"
          />
        </button>

        <div
          className="relative z-10 text-center h-full pt-2 px-1"
          style={{
            background:
              "linear-gradient(to bottom, rgba(255,248,220,0.1), transparent, rgba(245,222,179,0.1))",
          }}
        >
          <div className="mb-4 relative">
            <div className="flex justify-center mb-3">
              <div className="w-20 h-0.5 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent opacity-60"></div>
            </div>

            <div className="mb-3 flex justify-center">
              <Image
                src="/logokmk.png"
                alt="Logo KMK St. Thomas Aquinas"
                width={60}
                height={60}
                className="w-12 h-12 sm:w-14 sm:h-14 object-contain drop-shadow-lg"
                style={{
                  filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.1))",
                }}
                priority
              />
            </div>

            <h1
              id="welcome-title"
              className="text-lg sm:text-xl lg:text-2xl font-bold text-[#5D4037] mb-2 leading-tight relative"
              style={{
                fontFamily:
                  "'Playfair Display', 'Crimson Text', 'Georgia', serif",
                textShadow: "0 2px 4px rgba(0,0,0,0.1)",
              }}
            >
              Selamat Datang di Website
              <br />
              <span className="text-[#8B4513]">KMK St. Thomas Aquinas</span>
            </h1>

            <div className="flex justify-center">
              <div className="w-12 h-0.5 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent opacity-40"></div>
            </div>
          </div>

          <div
            id="welcome-description"
            className="text-xs sm:text-sm lg:text-base text-[#6D4C41] leading-relaxed mb-4 px-1 sm:px-2 relative space-y-3"
            style={{
              fontFamily: "'Crimson Text', 'Georgia', serif",
              lineHeight: "1.6",
            }}
          >
            <div
              className="italic p-3 relative"
              style={{
                background:
                  "linear-gradient(to right, rgba(212,175,55,0.05), rgba(212,175,55,0.1), rgba(212,175,55,0.05))",
                borderLeft: "3px solid rgba(212,175,55,0.3)",
                borderRight: "3px solid rgba(212,175,55,0.3)",
                borderRadius: "4px",
              }}
            >
              <span className="text-sm sm:text-base text-[#D4AF37] mr-1 drop-shadow-sm">
                "
              </span>
              Puji syukur kepada Tuhan Yang Maha Esa, website resmi KMK St.
              Thomas Aquinas ITERA telah diluncurkan untuk melayani kebutuhan
              informasi dan komunikasi Mahasiswa Katolik di ITERA
              <span className="text-sm sm:text-base text-[#D4AF37] ml-1 drop-shadow-sm">
                "
              </span>
            </div>

            <div className="text-center">
              <p className="font-medium text-[#5D4037]">
                Semoga website ini dapat menjadi sarana untuk memperkuat
                persaudaraan dan memperdalam iman kita bersama.
              </p>
            </div>
          </div>

          <div
            className="flex items-end justify-end pt-3 border-t border-[#D4AF37]/30 relative w-full"
            style={{
              background:
                "linear-gradient(to right, rgba(212,175,55,0.05), transparent, rgba(212,175,55,0.05))",
            }}
          >
            <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-6 h-0.5 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent"></div>

            <div className="text-right text-[#8B4513]/70 ml-auto">
              <span
                className="text-xs italic leading-tight block"
                style={{
                  fontFamily: "'Crimson Text', 'Georgia', serif",
                }}
              >
                Divisi Implementasi Teknologi <br />
                Departemen Media Komunikasi Visual <br />
                KMK St. Thomas Aquinas ITERA
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
