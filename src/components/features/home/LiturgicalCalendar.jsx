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

      setSelectedDay(selectedDate.getDate());

      // Use cache or optimize here if possible, but for now strict fetch
      const docRef = doc(db, "kalender", capitalizedNamaBulan, "hari", hari);
      const docSnap = await getDoc(docRef);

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
    // Loading state will clear after fetch finishes in useEffect
    
    // Smooth scroll if needed for mobile
    if (window.innerWidth < 768 && kalenderRef.current) {
         // Logic for scrolling could go here if the widget becomes very tall
    }
  };

  const currentTheme = getTheme(liturgiData?.warna);

  const renderCalendarGrid = () => {
    const daysInMonth = new Date(
      date.getFullYear(),
      date.getMonth() + 1,
      0
    ).getDate();
    const firstDay = new Date(
        date.getFullYear(), 
        date.getMonth(), 
        1
    ).getDay(); // 0 = Sunday
    
    // Adjust for Monday start if needed. Keeping Sunday start as 0.
    
    const daysOfWeek = ["M", "S", "S", "R", "K", "J", "S"];
    const grid = [];

    // Empty slots
    for (let i = 0; i < firstDay; i++) {
        grid.push(<div key={`empty-${i}`} className="h-8 w-8" />);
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
                className={`h-8 w-8 rounded-full flex items-center justify-center text-xs font-medium transition-all duration-300 relative
                    ${isSelected 
                        ? "bg-[#d9ba6d] text-white shadow-lg scale-110 z-10" 
                        : isToday 
                            ? "bg-[#fcedc6] text-[#795900] ring-1 ring-[#d9ba6d] ring-offset-1" 
                            : "hover:bg-gray-100 text-gray-600 hover:scale-110"
                    }`}
            >
                {i}
            </button>
        );
    }

    return (
        <div className="w-full">
            <div className="grid grid-cols-7 gap-1 mb-2">
                {daysOfWeek.map((d, idx) => (
                    <div key={idx} className={`text-center text-[10px] uppercase font-bold tracking-wider ${idx === 0 ? 'text-red-500' : 'text-gray-400'}`}>
                        {d}
                    </div>
                ))}
            </div>
            <div className="grid grid-cols-7 gap-1 place-items-center">
                {grid}
            </div>
        </div>
    );
  };

  return (
    <div
      ref={kalenderRef}
      className="bg-white rounded-2xl shadow-xl overflow-hidden font-sans border border-gray-100 relative group flex flex-col h-full"
    >
      {/* Decorative top bar */}
      <div className={`h-1.5 w-full bg-gradient-to-r ${currentTheme.gradient}`}></div>

      {/* Top Section: Details (Swapped) */}
      <div className="p-5 flex-1 bg-white relative flex flex-col">
          <div className="relative z-10 flex-1 flex flex-col">
              <div className="flex items-center justify-between mb-2">
                 <h2 className="text-gray-400 font-bold uppercase tracking-widest text-[10px] flex items-center gap-1.5">
                      <FaInfoCircle className={currentTheme.icon} />
                      Info Liturgi
                 </h2>
                 <div className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider shadow-sm ${currentTheme.pill}`}>
                     {liturgiData?.warna?.replace("Warna Liturgi ", "") || "Warna"}
                 </div>
              </div>

              <div className="mb-5 border-b border-gray-100 pb-3">
                  <h1 className="text-xl font-serif font-bold text-gray-800 mb-0.5 capitalize">
                      {format(date, "EEEE, d MMMM yyyy", { locale: id })}
                  </h1>
              </div>

              {loading ? (
                  <div className="flex-1 flex items-center justify-center min-h-[120px]">
                      <FaSpinner className="animate-spin text-2xl text-[#d9ba6d]" />
                  </div>
              ) : (
                  <div className="space-y-6 flex-1">
                      {/* Celebration Card - Redesigned */}
                      <div className="relative overflow-hidden rounded-xl p-4 border border-gray-100 shadow-sm">
                          {/* Background highlight */}
                          <div className={`absolute top-0 right-0 w-24 h-24 -mr-8 -mt-8 rounded-full opacity-10 blur-xl ${currentTheme.pill.replace('text-white', 'bg-current')}`}></div>
                          <div className={`absolute bottom-0 left-0 w-16 h-16 -ml-6 -mb-6 rounded-full opacity-10 blur-xl ${currentTheme.pill.replace('text-white', 'bg-current')}`}></div>
                          
                          {/* Left accent bar */}
                          <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${currentTheme.pill}`}></div>

                          <div className="relative z-10 pl-2">
                              <div className="flex items-center gap-2 mb-2">
                                  <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-widest ${currentTheme.pill}`}>
                                      Perayaan
                                  </span>
                              </div>
                              <p className="text-gray-800 text-lg sm:text-xl font-serif font-bold leading-tight tracking-wide">
                                  {liturgiData?.perayaan || "Minggu Biasa"}
                              </p>
                          </div>
                          
                          {/* Decorative Icon */}
                          <FaChurch className={`absolute right-2 bottom-2 text-5xl opacity-5 transform -rotate-12 ${currentTheme.icon}`} />
                      </div>

                      {/* Readings Section */}
                      <div className="space-y-3 pl-1">
                          <div className="flex items-center gap-2 mb-1">
                              <FaBible className={`text-sm ${currentTheme.icon}`} />
                              <h3 className="font-bold text-gray-600 text-[10px] uppercase tracking-widest">Bacaan Injil</h3>
                          </div>
                          
                          {liturgiData?.bacaan ? (
                              <ul className="space-y-3 relative">
                                  {/* Dotted Line */}
                                  <div className="absolute left-[3px] top-1 bottom-1 w-[1px] bg-gray-200"></div>
                                  
                                  {liturgiData.bacaan.map((bacaan, idx) => (
                                      <li key={idx} className="flex gap-3 text-sm relative">
                                          <span className={`w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0 relative z-10 ring-2 ring-white ${currentTheme.pill.split(' ')[0]}`}></span>
                                          <span className="text-gray-600 leading-relaxed font-medium text-xs sm:text-sm">
                                              {bacaan}
                                          </span>
                                      </li>
                                  ))}
                              </ul>
                          ) : (
                              <p className="text-xs text-gray-400 italic">Data tidak tersedia.</p>
                          )}
                      </div>
                  </div>
              )}
          </div>
      </div>

      {/* Bottom Section: Month & Calendar (Swapped) */}
      <div className="bg-gray-50/50 p-5 border-t border-gray-100 backdrop-blur-sm relative overflow-hidden flex flex-col justify-between">
           {/* Background texture/icon */}
          <div className="absolute top-0 right-0 -mr-6 -mt-6 opacity-5 pointer-events-none">
              <FaChurch className="text-8xl text-gray-800" />
          </div>

          <div className="flex items-center justify-between mb-4 relative z-10">
              <button 
                  onClick={() => changeMonth(-1)}
                  className="p-1.5 hover:bg-white hover:shadow-md rounded-full text-gray-600 transition-all border border-transparent hover:border-gray-100"
                  aria-label="Bulan sebelumnya"
              >
                  <FaChevronLeft size={10} />
              </button>
              <div className="text-center">
                  <span className="block font-bold text-gray-800 text-sm uppercase tracking-wider">
                      {format(date, "MMMM", { locale: id })}
                  </span>
                  <span className="block text-[10px] text-gray-500 font-medium tracking-wide">
                      {format(date, "yyyy", { locale: id })}
                  </span>
              </div>
              <button 
                  onClick={() => changeMonth(1)}
                  className="p-1.5 hover:bg-white hover:shadow-md rounded-full text-gray-600 transition-all border border-transparent hover:border-gray-100"
                  aria-label="Bulan berikutnya"
              >
                  <FaChevronRight size={10} />
              </button>
          </div>

          {renderCalendarGrid()}

          <div className="mt-5 pt-3 border-t border-gray-200/50 text-center relative z-10">
               <div className="inline-flex items-center gap-1.5 opacity-60 hover:opacity-100 transition-opacity">
                  <FaQuoteLeft className="text-[8px] text-[#d9ba6d]" />
                  <p className="text-[9px] text-gray-500 font-serif italic">
                      Sumber: imankatolik.or.id
                  </p>
               </div>
          </div>
      </div>
    </div>
  );
}

export default KalenderLiturgi;
