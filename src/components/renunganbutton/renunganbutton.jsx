"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";

export default function RenunganButton() {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const pathname = usePathname();
  const openPopup = () => setIsPopupOpen(true);
  const closePopup = () => setIsPopupOpen(false);

   if (pathname === "/admin" || pathname === "/login") {
    return null;
  }

  return (
    <>
      <button
        onClick={openPopup}
        className="fixed bottom-6 left-6 px-4 py-3 bg-[#A55730] text-white font-medium rounded-lg shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-105 hover:bg-[#C57649] z-50 cursor-pointer flex items-center gap-2"
      >
        Butuh Semangat? Klik Yuk!
      </button>

      {isPopupOpen && (
        <div className="fixed inset-0 flex items-center justify-center z-[999] p-4 backdrop-blur-sm bg-opacity-20">
          <div className="bg-gradient-to-br from-[#FDEBD0] to-[#FAD7A0] rounded-2xl shadow-2xl max-w-md w-full mx-4 p-8 relative transform transition-all duration-300 scale-100 border-4 border-white/50">
            <button
              onClick={closePopup}
              className="absolute top-3 right-3 p-2 text-[#8B4513] hover:text-[#A0522D] hover:bg-white/50 rounded-full transition-colors duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#A55730] focus:ring-offset-2"
              aria-label="Close popup"
            >
              <X size={24} />
            </button>

            <div className="text-center">
              <div className="mb-6">
                <div className="w-20 h-20 bg-white/70 rounded-full flex items-center justify-center mx-auto mb-4 shadow-inner">
                  <span className="text-4xl" role="img" aria-label="sparkles">
                    🕊️
                  </span>
                </div>
                <h2 className="text-3xl font-bold text-[#6F4E37] mb-2 font-serif">
                  Sukacita Harus Diwartakan
                </h2>
              </div>

              <div className="text-lg text-[#8B4513] leading-relaxed italic font-serif">
                "Bersukacitalah bersama-sama dengan aku, sebab dombaku yang
                hilang itu telah kutemukan." (Lukas 15:6b)
              </div>

              <div className="mt-8">
                <button
                  onClick={closePopup}
                  className="px-8 py-3 bg-[#A55730] text-white rounded-lg font-semibold transition-all duration-300 hover:bg-[#C57649] hover:shadow-lg transform hover:scale-105 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#A55730] focus:ring-offset-2"
                >
                  Tutup
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
