"use client";

import React, { useState, useEffect, useRef } from "react";
import { db } from "@/config/firebase";
import { doc, getDoc } from "firebase/firestore";
import { format } from "date-fns";
import { id } from "date-fns/locale";
import {
  FaChevronLeft,
  FaChevronRight,
  FaBible,
  FaChurch,
  FaQuoteLeft,
  FaInfoCircle,
  FaSpinner,
} from "react-icons/fa";

function KalenderLiturgi() {
  const [date, setDate] = useState(new Date());
  const [liturgiData, setLiturgiData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedDay, setSelectedDay] = useState(new Date().getDate());
  const kalenderRef = useRef(null);

  const fetchLiturgiData = async (selectedDate) => {
    try {
      setLoading(true);

      const namaBulan = format(selectedDate, "MMMM", { locale: id });
      const capitalizedNamaBulan =
        namaBulan.charAt(0).toUpperCase() + namaBulan.slice(1);
      const hari = selectedDate.getDate().toString();
      const docRef = doc(db, "kalender", capitalizedNamaBulan, "hari", hari);
      const docSnap = await getDoc(docRef);
      setSelectedDay(selectedDate.getDate());

      if (docSnap.exists()) {
        setLiturgiData(docSnap.data());
      } else {
        setLiturgiData(null);
      }
    } catch (error) {
      console.error("Error fetching liturgi data:", error);
      setLiturgiData(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLiturgiData(date);
  }, [date]);

  const changeMonth = (offset) => {
    setDate(new Date(date.getFullYear(), date.getMonth() + offset, 1));
  };

  const getTheme = (colorName) => {
    const baseTheme = {
      gradient: "from-[#1a1a1a] to-[#2d2d2d]",
      accent: "text-[#d9ba6d]",
      bg: "bg-white",
      border: "border-[#d9ba6d]/30",
      pill: "bg-[#d9ba6d] text-white",
      text: "text-gray-800",
      icon: "text-[#d9ba6d]",
    };

    if (!colorName) return baseTheme;

    const lowerColor = colorName.toLowerCase();

    if (lowerColor.includes("ungu")) {
      return {
        ...baseTheme,
        gradient: "from-purple-900 to-indigo-950",
        pill: "bg-purple-700 text-white",
        accent: "text-purple-600",
        icon: "text-purple-500",
      };
    }
    if (lowerColor.includes("merah") && !lowerColor.includes("muda")) {
      return {
        ...baseTheme,
        gradient: "from-red-900 to-rose-950",
        pill: "bg-red-700 text-white",
        accent: "text-red-700",
        icon: "text-red-600",
      };
    }
    if (lowerColor.includes("hijau")) {
      return {
        ...baseTheme,
        gradient: "from-emerald-900 to-teal-950",
        pill: "bg-emerald-700 text-white",
        accent: "text-emerald-700",
        icon: "text-emerald-600",
      };
    }
    if (lowerColor.includes("putih") || lowerColor.includes("kuning")) {
      return {
        ...baseTheme,
        gradient: "from-[#d9ba6d] to-[#b38f38]", // Gold gradient
        pill: "bg-gray-100 text-gray-800 border border-gray-200",
        accent: "text-[#b38f38]",
        icon: "text-[#d9ba6d]",
      };
    }
    if (lowerColor.includes("hitam")) {
      return {
        ...baseTheme,
        gradient: "from-gray-800 to-black",
        pill: "bg-gray-800 text-white",
        accent: "text-gray-700",
        icon: "text-gray-600",
      };
    }
    // Merah muda / Rose
    if (lowerColor.includes("muda") || lowerColor.includes("pink")) {
      return {
        ...baseTheme,
        gradient: "from-pink-800 to-rose-900",
        pill: "bg-pink-600 text-white",
        accent: "text-pink-600",
        icon: "text-pink-500",
      };
    }

    return baseTheme;
  };

  const handleDayClick = (dayNum) => {
    if (!dayNum) return;
    const newDate = new Date(date.getFullYear(), date.getMonth(), dayNum);
    setLoading(true);
    setDate(newDate);
  };

  const currentTheme = getTheme(liturgiData?.warna);

  const renderCalendarGrid = () => {
    const daysInMonth = new Date(
      date.getFullYear(),
      date.getMonth() + 1,
      0
    ).getDate();
    const firstDay = new Date(date.getFullYear(), date.getMonth(), 1).getDay();
    const daysOfWeek = ["M", "S", "S", "R", "K", "J", "S"];
    const grid = [];

    // Empty slots
    for (let i = 0; i < firstDay; i++) {
      grid.push(<div key={`empty-${i}`} className="h-7 w-7" />);
    }

    // Days
    for (let i = 1; i <= daysInMonth; i++) {
      const isSelected = i === selectedDay;
      const isToday =
        i === new Date().getDate() &&
        date.getMonth() === new Date().getMonth() &&
        date.getFullYear() === new Date().getFullYear();

      grid.push(
        <button
          key={i}
          onClick={() => handleDayClick(i)}
          className={`h-7 w-7 rounded-full cursor-pointer flex items-center justify-center text-xs font-medium tabular-nums transition-colors duration-150 relative
                    ${
                      isSelected
                        ? "bg-[#8B2E2F] text-[#FFF8EB] z-10"
                        : isToday
                        ? "bg-[#fcedc6] text-[#795900] ring-1 ring-[#d9ba6d]"
                        : "hover:bg-[#261A00]/8 text-[#3F3526]"
                    }`}
        >
          {i}
        </button>
      );
    }

    return (
      <div className="w-full">
        <div className="grid grid-cols-7 gap-0.5 mb-2">
          {daysOfWeek.map((d, idx) => (
            <div
              key={idx}
              className={`text-center text-[10px] font-semibold pb-1.5 border-b ${
                idx === 0
                  ? "text-[#8B2E2F] border-[#8B2E2F]/15"
                  : "text-[#7A6C5D] border-[#261A00]/10"
              }`}
            >
              {d}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-0.5 place-items-center">{grid}</div>
      </div>
    );
  };

  return (
    <div
      ref={kalenderRef}
      className="bg-[#FFFEFB] rounded-xl shadow-[0_1px_3px_rgba(38,26,0,0.05)] overflow-hidden font-sans border border-[#261A00]/10 relative flex flex-col"
    >
      <div className="p-4 flex-1 relative flex flex-col">
        <div className="relative z-10 flex-1 flex flex-col">
          <div className="flex items-center justify-between mb-1.5">
            <h2 className="text-[#7A6C5D] font-medium text-xs flex items-center gap-1.5">
              <FaInfoCircle className={currentTheme.icon} />
              Info Liturgi
            </h2>
            <div
              className={`px-2 py-0.5 rounded text-[10px] font-semibold ${currentTheme.pill}`}
            >
              {liturgiData?.warna?.replace("Warna Liturgi ", "") || "Warna"}
            </div>
          </div>

          <div className="mb-3 border-b border-[#261A00]/10 pb-2.5">
            <h3 className="font-playfair text-lg font-medium text-[#261A00] capitalize">
              {format(date, "EEEE, d MMMM yyyy", { locale: id })}
            </h3>
          </div>

          {loading ? (
            <div className="flex-1 flex items-center justify-center min-h-[100px]">
              <FaSpinner className="animate-spin text-xl text-[#d9ba6d]" />
            </div>
          ) : (
            <div className="space-y-3.5 flex-1">
              <div className="rounded-lg p-3 bg-[#FAF6EC]/80 border border-[#261A00]/8">
                <span className="block text-[11px] font-medium text-[#795900] mb-1">
                  Perayaan
                </span>
                <p className="font-playfair text-[#261A00] text-[15px] sm:text-base font-medium leading-snug">
                  {liturgiData?.perayaan || "Minggu Biasa"}
                </p>
              </div>

              {/* Readings Section */}
              <div className="space-y-2 pl-0.5">
                <div className="flex items-center gap-1.5">
                  <FaBible className={`text-xs ${currentTheme.icon}`} />
                  <h3 className="font-medium text-[#7A6C5D] text-xs">
                    Bacaan Injil
                  </h3>
                </div>

                {liturgiData?.bacaan ? (
                  <ul className="space-y-1.5 relative">
                    <div className="absolute left-[3px] top-1.5 bottom-1.5 w-[1px] bg-[#261A00]/12"></div>

                    {liturgiData.bacaan.map((bacaan, idx) => (
                      <li key={idx} className="flex gap-2.5 text-xs sm:text-[13px] relative">
                        <span
                          className={`w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0 relative z-10 ring-2 ring-[#FFFEFB] ${
                            currentTheme.pill.split(" ")[0]
                          }`}
                        ></span>
                        <span className="text-[#3F3526] leading-snug">
                          {bacaan}
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-xs text-[#7A6C5D]">
                    Data tidak tersedia.
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="bg-[#FAF6EC]/60 p-4 border-t border-[#261A00]/10 relative flex flex-col justify-between">
        <div className="flex items-center justify-between mb-2.5 relative z-10">
          <button
            onClick={() => changeMonth(-1)}
            className="p-1.5 hover:bg-white cursor-pointer rounded-full text-[#4A3F32] transition-colors"
            aria-label="Bulan sebelumnya"
          >
            <FaChevronLeft size={10} />
          </button>
          <div className="text-center">
            <span className="font-medium text-[#261A00] text-sm">
              {format(date, "MMMM yyyy", { locale: id })}
            </span>
          </div>
          <button
            onClick={() => changeMonth(1)}
            className="p-1.5 hover:bg-white cursor-pointer rounded-full text-[#4A3F32] transition-colors"
            aria-label="Bulan berikutnya"
          >
            <FaChevronRight size={10} />
          </button>
        </div>

        {renderCalendarGrid()}

        <div className="mt-3 pt-2 border-t border-[#261A00]/8 text-center">
          <p className="text-[11px] text-[#7A6C5D]">
            Sumber: imankatolik.or.id
          </p>
        </div>
      </div>
    </div>
  );
}

export default KalenderLiturgi;
