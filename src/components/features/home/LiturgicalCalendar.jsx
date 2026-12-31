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
  FaSpinner,
} from "react-icons/fa";

const LITURGICAL_THEMES = {
  default: {
    bar: "bg-[#C8A24A]",
    dot: "bg-[#C8A24A]",
    pill: "bg-[#FAF4E4] text-[#795900] border border-[#C8A24A]/35",
    accent: "text-[#795900]",
    icon: "text-[#B38F38]",
    softBg: "bg-[#FAF6EA]",
    softBorder: "border-[#C8A24A]/25",
    leftBorder: "border-l-[#C8A24A]",
    dayActive: "bg-[#C8A24A] text-white",
    dayToday: "bg-[#FCEDC6] text-[#795900] ring-1 ring-[#C8A24A]",
  },
  putih: {
    bar: "bg-[#C8A24A]",
    dot: "bg-[#C8A24A]",
    pill: "bg-[#FAF4E4] text-[#795900] border border-[#C8A24A]/40",
    accent: "text-[#795900]",
    icon: "text-[#B38F38]",
    softBg: "bg-[#FAF6EA]",
    softBorder: "border-[#C8A24A]/25",
    leftBorder: "border-l-[#C8A24A]",
    dayActive: "bg-[#C8A24A] text-white",
    dayToday: "bg-[#FCEDC6] text-[#795900] ring-1 ring-[#C8A24A]",
  },
  hijau: {
    bar: "bg-[#1E6B4B]",
    dot: "bg-[#1E6B4B]",
    pill: "bg-[#EDF6F1] text-[#17543B] border border-[#1E6B4B]/30",
    accent: "text-[#17543B]",
    icon: "text-[#1E6B4B]",
    softBg: "bg-[#F2F8F5]",
    softBorder: "border-[#1E6B4B]/20",
    leftBorder: "border-l-[#1E6B4B]",
    dayActive: "bg-[#1E6B4B] text-white",
    dayToday: "bg-[#E2F2EA] text-[#17543B] ring-1 ring-[#1E6B4B]",
  },
  merah: {
    bar: "bg-[#8B2E2F]",
    dot: "bg-[#8B2E2F]",
    pill: "bg-[#FAF0F0] text-[#7A2324] border border-[#8B2E2F]/30",
    accent: "text-[#7A2324]",
    icon: "text-[#8B2E2F]",
    softBg: "bg-[#FBF3F3]",
    softBorder: "border-[#8B2E2F]/20",
    leftBorder: "border-l-[#8B2E2F]",
    dayActive: "bg-[#8B2E2F] text-white",
    dayToday: "bg-[#F6E2E2] text-[#7A2324] ring-1 ring-[#8B2E2F]",
  },
  ungu: {
    bar: "bg-[#5B3A7A]",
    dot: "bg-[#5B3A7A]",
    pill: "bg-[#F4EFF9] text-[#4C2F68] border border-[#5B3A7A]/30",
    accent: "text-[#4C2F68]",
    icon: "text-[#5B3A7A]",
    softBg: "bg-[#F7F3FB]",
    softBorder: "border-[#5B3A7A]/20",
    leftBorder: "border-l-[#5B3A7A]",
    dayActive: "bg-[#5B3A7A] text-white",
    dayToday: "bg-[#EBE1F5] text-[#4C2F68] ring-1 ring-[#5B3A7A]",
  },
  muda: {
    bar: "bg-[#B85A77]",
    dot: "bg-[#B85A77]",
    pill: "bg-[#FCF1F5] text-[#8F3F58] border border-[#B85A77]/30",
    accent: "text-[#8F3F58]",
    icon: "text-[#B85A77]",
    softBg: "bg-[#FDF5F8]",
    softBorder: "border-[#B85A77]/20",
    leftBorder: "border-l-[#B85A77]",
    dayActive: "bg-[#B85A77] text-white",
    dayToday: "bg-[#F8E2EA] text-[#8F3F58] ring-1 ring-[#B85A77]",
  },
  hitam: {
    bar: "bg-[#2D2A26]",
    dot: "bg-[#2D2A26]",
    pill: "bg-[#F0EFEA] text-[#2D2A26] border border-[#2D2A26]/25",
    accent: "text-[#2D2A26]",
    icon: "text-[#4A453E]",
    softBg: "bg-[#F5F4F0]",
    softBorder: "border-[#2D2A26]/15",
    leftBorder: "border-l-[#2D2A26]",
    dayActive: "bg-[#2D2A26] text-white",
    dayToday: "bg-[#E6E4DE] text-[#2D2A26] ring-1 ring-[#2D2A26]",
  },
};

function getTheme(colorName) {
  if (!colorName) return LITURGICAL_THEMES.default;
  const lower = colorName.toLowerCase();
  if (lower.includes("ungu")) return LITURGICAL_THEMES.ungu;
  if (lower.includes("muda") || lower.includes("pink"))
    return LITURGICAL_THEMES.muda;
  if (lower.includes("merah")) return LITURGICAL_THEMES.merah;
  if (lower.includes("hijau")) return LITURGICAL_THEMES.hijau;
  if (lower.includes("putih") || lower.includes("kuning"))
    return LITURGICAL_THEMES.putih;
  if (lower.includes("hitam")) return LITURGICAL_THEMES.hitam;
  return LITURGICAL_THEMES.default;
}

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

  const handleDayClick = (dayNum) => {
    if (!dayNum) return;
    const newDate = new Date(date.getFullYear(), date.getMonth(), dayNum);
    setLoading(true);
    setDate(newDate);
  };

  const currentTheme = getTheme(liturgiData?.warna);
  const warnaLabel =
    liturgiData?.warna?.replace(/Warna Liturgi\s*/i, "").trim() || "Liturgi";

  const renderCalendarGrid = () => {
    const daysInMonth = new Date(
      date.getFullYear(),
      date.getMonth() + 1,
      0
    ).getDate();
    const firstDay = new Date(date.getFullYear(), date.getMonth(), 1).getDay();
    const daysOfWeek = ["M", "S", "S", "R", "K", "J", "S"];
    const grid = [];

    for (let i = 0; i < firstDay; i++) {
      grid.push(<div key={`empty-${i}`} className="h-7 w-7" />);
    }

    for (let i = 1; i <= daysInMonth; i++) {
      const isSelected = i === selectedDay;
      const isToday =
        i === new Date().getDate() &&
        date.getMonth() === new Date().getMonth() &&
        date.getFullYear() === new Date().getFullYear();

      grid.push(
        <button
          key={i}
          type="button"
          onClick={() => handleDayClick(i)}
          className={`h-7 w-7 rounded-full cursor-pointer flex items-center justify-center text-xs font-medium tabular-nums transition-colors duration-150 relative ${
            isSelected
              ? `${currentTheme.dayActive} z-10`
              : isToday
              ? currentTheme.dayToday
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
      className="bg-[#FFFEFB] rounded-xl shadow-[0_1px_4px_rgba(38,26,0,0.06)] overflow-hidden font-sans border border-[#261A00]/10 relative flex flex-col"
    >
      {/* Dynamic liturgical color hairline */}
      <span
        aria-hidden="true"
        className={`block h-[3px] w-full transition-colors duration-300 ${currentTheme.bar}`}
      />

      <div className="p-4 flex-1 relative flex flex-col">
        <div className="relative z-10 flex-1 flex flex-col">
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <h2 className="text-[#7A6C5D] font-medium text-xs">Info Liturgi</h2>
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-medium transition-colors duration-200 ${currentTheme.pill}`}
            >
              <span
                aria-hidden="true"
                className={`w-1.5 h-1.5 rounded-full ${currentTheme.dot}`}
              />
              {warnaLabel}
            </span>
          </div>

          <div className="mb-3 border-b border-[#261A00]/10 pb-2.5">
            <h3 className="font-playfair text-lg font-medium text-[#261A00] capitalize">
              {format(date, "EEEE, d MMMM yyyy", { locale: id })}
            </h3>
          </div>

          {loading ? (
            <div className="flex-1 flex items-center justify-center min-h-[100px]">
              <FaSpinner
                className={`animate-spin text-xl ${currentTheme.icon}`}
              />
            </div>
          ) : (
            <div className="space-y-3.5 flex-1">
              <div
                className={`rounded-lg p-3 border border-l-[3px] transition-colors duration-200 ${currentTheme.softBg} ${currentTheme.softBorder} ${currentTheme.leftBorder}`}
              >
                <span
                  className={`block text-[11px] font-medium mb-1 ${currentTheme.accent}`}
                >
                  Perayaan
                </span>
                <p className="font-playfair text-[#261A00] text-[15px] sm:text-base font-medium leading-snug">
                  {liturgiData?.perayaan || "Minggu Biasa"}
                </p>
              </div>

              <div className="space-y-2 pl-0.5">
                <div className="flex items-center gap-1.5">
                  <FaBible className={`text-xs ${currentTheme.icon}`} />
                  <h3 className="font-medium text-[#7A6C5D] text-xs">
                    Bacaan Injil
                  </h3>
                </div>

                {liturgiData?.bacaan ? (
                  <ul className="space-y-1.5 relative">
                    <div className="absolute left-[3px] top-1.5 bottom-1.5 w-[1px] bg-[#261A00]/12" />

                    {liturgiData.bacaan.map((bacaan, idx) => (
                      <li
                        key={idx}
                        className="flex gap-2.5 text-xs sm:text-[13px] relative"
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0 relative z-10 ring-2 ring-[#FFFEFB] ${currentTheme.dot}`}
                        />
                        <span className="text-[#3F3526] leading-snug">
                          {bacaan}
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-xs text-[#7A6C5D]">Data tidak tersedia.</p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="bg-[#FAF6EC]/60 p-4 border-t border-[#261A00]/10 relative flex flex-col justify-between">
        <div className="flex items-center justify-between mb-2.5 relative z-10">
          <button
            type="button"
            onClick={() => changeMonth(-1)}
            className="p-1.5 hover:bg-white cursor-pointer rounded-full text-[#4A3F32] transition-colors"
            aria-label="Bulan sebelumnya"
          >
            <FaChevronLeft size={10} />
          </button>
          <span className="font-medium text-[#261A00] text-sm capitalize">
            {format(date, "MMMM yyyy", { locale: id })}
          </span>
          <button
            type="button"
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
